import * as THREE from "three";
import { type ActionMotion, FRAME_NAMES, type LayoutFormPart, type LayoutVector } from "../gmcp/Room";
import { framePart } from "./bodyFrames";
import { type MotionLayer, partAt } from "./motion";

/**
 * A living body drawn from the parts of its own form (a horse, a bird, a snake), moving. The game names each part it
 * turns by its role in the form and says where it hinges and what carries it (`$mw_body:form_motion`); this only turns
 * them, so a body of any shape moves without the client knowing what kind of creature it is.
 */

/** Whether `parts` are a form of the body's own, and not the human skeleton its figure is built on (`sentFrames`). */
export function ownForm(parts: readonly LayoutFormPart[] | undefined): parts is LayoutFormPart[] {
  return parts !== undefined && parts.length > 0 && FRAME_NAMES.filter((name) => framePart(parts, name)).length < FRAME_NAMES.length / 2;
}

type Row = ActionMotion["parts"][number];

export class FormFigure {
  private readonly rest = new Map<THREE.Mesh, THREE.Matrix4>();

  private constructor(private readonly parts: Map<string, THREE.Mesh[]>) {
    for (const meshes of parts.values()) for (const mesh of meshes) this.rest.set(mesh, mesh.matrix.clone());
  }

  /** The body in a person's group, ready to move; undefined for one not drawn from its own form. */
  static of(group: THREE.Object3D): FormFigure | undefined {
    if (!group.userData.ownForm) return undefined;
    const parts = new Map<string, THREE.Mesh[]>();
    for (const mesh of group.children) {
      const { role } = mesh.userData;
      if (mesh instanceof THREE.Mesh && role) parts.set(role, [...(parts.get(role) ?? []), mesh]);
    }
    return parts.size ? new FormFigure(parts) : undefined;
  }

  /** The body with the movements laid one over another. */
  pose(layers: readonly MotionLayer[]): void {
    const rows = new Map<string, Row>();
    const turns = new Map<string, LayoutVector>();
    for (const { motion, t, ease } of layers) {
      for (const row of motion.parts) {
        if (!row.at) continue;
        const from = turns.get(row.part) ?? [0, 0, 0];
        const goal = partAt(row.keys, motion.period, t, Boolean(motion.flow));
        turns.set(row.part, [0, 1, 2].map((i) => from[i] + (goal[i] - from[i]) * ease) as LayoutVector);
        rows.set(row.part, row);
      }
    }
    const turned = new Map<string, THREE.Matrix4>();
    // How far a part is from rest: its own turn about its hinge, then whatever carries it.
    const place = (role: string): THREE.Matrix4 => {
      const known = turned.get(role);
      if (known) return known;
      const row = rows.get(role);
      const mesh = this.parts.get(role)?.[0];
      const matrix = new THREE.Matrix4();
      turned.set(role, matrix);
      if (!row || !mesh) return matrix;
      const hinge = new THREE.Vector3(...(row.at as LayoutVector)).applyMatrix4(this.rest.get(mesh) as THREE.Matrix4);
      const axis = new THREE.Vector3(...(turns.get(role) as LayoutVector));
      const angle = axis.length();
      matrix.makeTranslation(hinge.x, hinge.y, hinge.z);
      if (angle > 1e-9) matrix.multiply(new THREE.Matrix4().makeRotationAxis(axis.divideScalar(angle), angle));
      matrix.multiply(new THREE.Matrix4().makeTranslation(-hinge.x, -hinge.y, -hinge.z));
      if (row.on) matrix.premultiply(place(row.on));
      return matrix;
    };
    const moved = new Set<THREE.Mesh>();
    for (const [role, row] of rows) {
      const matrix = place(role);
      for (const name of [role, ...(row.with ?? [])]) {
        for (const mesh of this.parts.get(name) ?? []) {
          mesh.matrix.multiplyMatrices(matrix, this.rest.get(mesh) as THREE.Matrix4);
          mesh.updateMatrixWorld(true);
          moved.add(mesh);
        }
      }
    }
    for (const [mesh, rest] of this.rest) {
      if (moved.has(mesh) || mesh.matrix.equals(rest)) continue;
      mesh.matrix.copy(rest);
      mesh.updateMatrixWorld(true);
    }
  }

  /** Puts every part back at rest. */
  release(): void {
    for (const [mesh, rest] of this.rest) {
      mesh.matrix.copy(rest);
      mesh.updateMatrixWorld(true);
    }
  }
}
