import type { LayoutThing } from "../gmcp/Room";

/** The key of a part's Inspect button among a thing's controls. */
export const inspectKey = (id: string, lifetime: string, role: string) => JSON.stringify([id, lifetime, role]);
/** The key of a drawer's Open/Close button among a thing's controls. */
export const fittingKey = (lifetime: string) => JSON.stringify([lifetime]);

/** The same targets, labels and commands for the Room tab and keyboard exploration. */
export function roomControls(thing: LayoutThing) {
  const { id, lifetime, form_parts: forms = [] } = thing;
  const roles = new Map(forms.flatMap(({ role, label, fitting }) =>
    role && label && !fitting ? [[role, label] as const] : []));
  const parts = lifetime && /^#\d+$/.test(id) ? Array.from(roles, ([role, label]) => ({
    key: inspectKey(id, lifetime, role),
    name: [...roles].some(([other, text]) => other !== role && text === label) ? `${label} (${role})` : label,
    command: `look ${role} on ${id}`,
  })) : [];
  const drawers = new Map(forms.flatMap(({ fitting }) => fitting ? [[fitting.lifetime, fitting] as const] : []));
  const fittings = Array.from(drawers.values(), fitting => ({
    ...fitting,
    key: fittingKey(fitting.lifetime),
    label: `${fitting.opened ? "Close" : "Open"} ${fitting.name}`,
    contents: fitting.opened ? fitting.contents : [],
  }));
  return { parts, fittings };
}
