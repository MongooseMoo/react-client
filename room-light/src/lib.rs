//! Diffuse room lighting, in the pre-exposed linear RGB units used by the client.
mod reflection;
mod trace;
use glam::{Mat4, UVec3, Vec3};
use std::f32::consts::PI;
use trace::{Scene, Surface, Triangle};

const RAYS: usize = 128;
type Moments = [Vec3; 9];

// Real harmonics, in the same y,z,x order as Three's lightprobes_pars_fragment.
fn basis(n: Vec3) -> [f32; 9] {
    let Vec3 { x, y, z } = n;
    [
        0.282095,
        0.488603 * y,
        0.488603 * z,
        0.488603 * x,
        1.092548 * x * y,
        1.092548 * y * z,
        0.315392 * (3.0 * z * z - 1.0),
        1.092548 * x * z,
        0.546274 * (x * x - y * y),
    ]
}

fn irradiance(m: &Moments, weights: &[f32; 9]) -> Vec3 {
    m.iter()
        .zip(weights)
        .fold(Vec3::ZERO, |acc, (c, w)| acc + *c * *w)
        .max(Vec3::ZERO)
}

struct Light {
    kind: u32,
    rgb: Vec3,
    at: Vec3,
    direction: Vec3,
    cone: f32,
    penumbra: f32,
    shadow: bool,
}

impl Light {
    fn direct(&self, scene: &Scene, p: Vec3, n: Vec3) -> Vec3 {
        let mut gain = 1.0;
        let (dir, distance) = match self.kind {
            0 => return self.rgb,                     // ambient
            1 => return self.rgb * (0.5 + 0.5 * n.z), // z-up hemisphere, black ground
            2 => (self.direction, f32::INFINITY),     // directional
            _ => {
                let delta = self.at - p;
                let distance = delta.length();
                if distance <= 0.0001 {
                    return Vec3::ZERO;
                }
                let dir = delta / distance;
                gain = 1.0 / (distance * distance).max(0.01);
                if self.kind == 4 {
                    let c = -dir.dot(self.direction);
                    if c <= self.cone {
                        return Vec3::ZERO;
                    }
                    if c < self.penumbra {
                        let t = (c - self.cone) / (self.penumbra - self.cone);
                        gain *= t * t * (3.0 - 2.0 * t);
                    }
                }
                (dir, distance)
            }
        };
        gain *= n.dot(dir);
        if gain <= 0.0 || (self.shadow && scene.cast(p + n * 0.0002, dir, distance, true).is_some())
        {
            Vec3::ZERO
        } else {
            self.rgb * gain
        }
    }
}

struct Grid {
    size: Vec3,
    counts: UVec3,
}

struct Sample {
    direct: Vec3,
    brdf: Vec3,
    normal: [f32; 9],
    corners: [(usize, f32); 8],
}

impl Grid {
    // Match the shader's half-cell normal bias and trilinear filtering at the hit.
    fn corners(&self, point: Vec3, normal: Vec3) -> [(usize, f32); 8] {
        let cells = self.counts.as_vec3();
        let uv = point / self.size + Vec3::new(0.5, 0.5, 0.0);
        let cell = (uv * cells + 0.5 * (normal - Vec3::ONE)).clamp(Vec3::ZERO, cells - Vec3::ONE);
        let lo = cell.as_uvec3();
        let hi = (lo + UVec3::ONE).min(self.counts - UVec3::ONE);
        let t = cell - lo.as_vec3();
        std::array::from_fn(|i| {
            let mut idx = 0;
            let mut w = 1.0;
            for axis in (0..3).rev() {
                idx *= self.counts[axis];
                if i & (1 << axis) == 0 {
                    idx += lo[axis];
                    w *= 1.0 - t[axis];
                } else {
                    idx += hi[axis];
                    w *= t[axis];
                }
            }
            (idx as usize, w)
        })
    }
}

impl Sample {
    fn trace(grid: &Grid, scene: &Scene, lights: &[Light], probe: Vec3, dir: Vec3) -> Option<Self> {
        let hit = scene.cast(probe, dir, f32::INFINITY, false)?;
        let p = probe + dir * hit.distance;
        let n = hit.normal;
        let brdf = hit.surface.diffuse / PI;
        let direct = hit.surface.emission
            + brdf * lights.iter().map(|l| l.direct(scene, p, n)).sum::<Vec3>();
        // Convolve only when reading the previous pass. The GPU does its own
        // cosine convolution when reading the final radiance coefficients.
        let mut normal = basis(n);
        for (j, w) in normal.iter_mut().enumerate() {
            *w *= match j {
                0 => PI,
                1..=3 => 2.0 * PI / 3.0,
                _ => PI / 4.0,
            };
        }

        Some(Self {
            direct,
            brdf,
            normal,
            corners: grid.corners(p, n),
        })
    }

    fn radiance(&self, previous: &[Moments]) -> Vec3 {
        let mut e = Vec3::ZERO;
        for &(index, weight) in &self.corners {
            if weight > 0.0 {
                e += irradiance(&previous[index], &self.normal) * weight;
            }
        }
        self.direct + self.brdf * e
    }
}

fn solve(
    grid: &Grid,
    probes: &[Vec3],
    scene: &Scene,
    lights: &[Light],
    passes: usize,
) -> Vec<Moments> {
    // Fibonacci sphere, equal solid angle. Trace once and reuse visibility, direct lighting
    // and interpolation weights across all diffuse transfers.
    let directions: Vec<_> = (0..RAYS)
        .map(|i| {
            let z = 1.0 - 2.0 * (i as f32 + 0.5) / RAYS as f32;
            let r = (1.0 - z * z).sqrt();
            let (sin, cos) = (i as f32 * 2.3999631).sin_cos();
            let dir = Vec3::new(r * cos, r * sin, z);
            (dir, basis(dir).map(|v| v * (4.0 * PI / RAYS as f32)))
        })
        .collect();
    let mut hits = Vec::with_capacity(probes.len() * RAYS);
    let mut previous = vec![[Vec3::ZERO; 9]; probes.len()];
    let mut next = previous.clone();
    for (i, &probe) in probes.iter().enumerate() {
        for (ray, (dir, _)) in directions.iter().enumerate() {
            if let Some(hit) = Sample::trace(grid, scene, lights, probe, *dir) {
                hits.push((i, ray, hit));
            }
        }
    }
    for pass in 0..passes {
        next.fill([Vec3::ZERO; 9]);
        for (i, ray, sample) in &hits {
            let l = if pass == 0 {
                sample.direct
            } else {
                sample.radiance(&previous)
            };
            for (moment, weight) in next[*i].iter_mut().zip(directions[*ray].1) {
                *moment += l * weight;
            }
        }
        std::mem::swap(&mut next, &mut previous);
    }
    previous
}

// The worker writes a float stream. Counts and indices are integral. Mesh positions stay
// indexed and local until here so the UI never has to walk individual triangles.
pub fn bake(data: &[f32]) -> Vec<f32> {
    let size = Vec3::from_slice(data);
    let counts = Vec3::from_slice(&data[3..]).as_uvec3();
    let passes = data[6] as usize;
    let light_count = data[7] as usize;
    let cube_size = data[8] as usize;
    let probe_end = 9 + 3 * (counts.x * counts.y * counts.z) as usize;
    let probes: Vec<_> = data[9..probe_end]
        .as_chunks::<3>()
        .0
        .iter()
        .map(|v| Vec3::from_array(*v))
        .collect();
    let mesh_start = probe_end + light_count * 13;
    let lights: Vec<_> = data[probe_end..mesh_start]
        .as_chunks::<13>()
        .0
        .iter()
        .map(|l| Light {
            kind: l[0] as u32,
            rgb: Vec3::from_slice(&l[1..]),
            at: Vec3::from_slice(&l[4..]),
            direction: Vec3::from_slice(&l[7..]),
            cone: l[10],
            penumbra: l[11],
            shadow: l[12] != 0.0,
        })
        .collect();
    let mut rest = &data[mesh_start..];
    let mut triangles = Vec::new();
    while !rest.is_empty() {
        let transform = Mat4::from_cols_slice(rest);
        let surface = Surface {
            diffuse: Vec3::from_slice(&rest[16..]),
            emission: Vec3::from_slice(&rest[19..]),
            shadow: rest[22] != 0.0,
            two_sided: rest[23] != 0.0,
        };
        let positions = rest[24] as usize;
        let indices = rest[25] as usize;
        rest = &rest[26..];
        let vertices: Vec<_> = rest[..positions]
            .as_chunks::<3>()
            .0
            .iter()
            .map(|v| transform.transform_point3(Vec3::from_slice(v)))
            .collect();
        rest = &rest[positions..];
        let reverse = transform.determinant() < 0.0;
        let mut add = |a, b, c| {
            let (b, c) = if reverse { (c, b) } else { (b, c) };
            if let Some(t) = Triangle::new(a, b, c, surface) {
                triangles.push(t);
            }
        };
        if indices == 0 {
            for v in vertices.as_chunks::<3>().0 {
                add(v[0], v[1], v[2]);
            }
        } else {
            for t in rest[..indices].as_chunks::<3>().0 {
                add(
                    vertices[t[0] as usize],
                    vertices[t[1] as usize],
                    vertices[t[2] as usize],
                );
            }
        }
        rest = &rest[indices..];
    }
    let grid = Grid { size, counts };
    let scene = Scene::new(triangles);
    let moments = solve(&grid, &probes, &scene, &lights, passes);
    let mut output: Vec<f32> = moments
        .iter()
        .flatten()
        .flat_map(|v| v.to_array())
        .collect();
    reflection::render(&grid, &scene, &lights, &moments, cube_size, &mut output);
    output
}

// One instance per worker. Rust owns both buffers, released with the instance.
#[cfg(target_arch = "wasm32")]
mod wasm {
    use std::cell::RefCell;
    thread_local! { static BUFFER:RefCell<Vec<f32>>=const {RefCell::new(Vec::new())}; }

    #[no_mangle]
    pub extern "C" fn prepare(length: usize) -> *mut f32 {
        BUFFER.with_borrow_mut(|b| {
            b.resize(length, 0.0);
            b.as_mut_ptr()
        })
    }

    #[no_mangle]
    pub extern "C" fn compute() -> *const f32 {
        BUFFER.with_borrow_mut(|b| {
            *b = super::bake(b);
            b.as_ptr()
        })
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    fn surface() -> Surface {
        Surface {
            diffuse: Vec3::splat(0.5),
            emission: Vec3::ZERO,
            shadow: true,
            two_sided: true,
        }
    }

    #[test]
    fn closed_gray_cube_matches_geometric_series() {
        let mut walls = vec![];
        for n in [Vec3::X, Vec3::Y, Vec3::Z, -Vec3::X, -Vec3::Y, -Vec3::Z] {
            let a = Vec3::new(n.y, n.z, n.x);
            let b = n.cross(a);
            for d in [a, -a] {
                walls.push(
                    Triangle::new(n - a - b, n + a + b, n + d - n.cross(d), surface()).unwrap(),
                );
            }
        }
        let grid = Grid {
            size: Vec3::splat(2.0),
            counts: UVec3::ONE,
        };
        let light = Light {
            kind: 0,
            rgb: Vec3::new(2.0, 1.0, 0.0),
            at: Vec3::ZERO,
            direction: Vec3::ZERO,
            cone: 0.0,
            penumbra: 0.0,
            shadow: false,
        };
        let scene = Scene::new(walls);
        let result = solve(&grid, &[Vec3::ZERO], &scene, &[light], 6);
        let e = result[0][0] * 0.886227;
        assert!(
            e.abs_diff_eq(Vec3::new(1.96875, 0.984375, 0.0), 0.005),
            "{e}"
        );
        assert!(result[0][1..].iter().all(|c| c.length() < 0.02));
    }

    #[test]
    fn visibility_respects_shadow_flags_distance_and_axis_aligned_rays() {
        let plane = |z: f32, shadow: bool| {
            Triangle::new(
                Vec3::new(-1.0, -1.0, z),
                Vec3::new(1.0, -1.0, z),
                Vec3::new(0.0, 1.0, z),
                Surface {
                    shadow,
                    ..surface()
                },
            )
            .unwrap()
        };
        let scene = Scene::new(vec![plane(1.0, false), plane(2.0, true)]);
        assert_eq!(
            scene
                .cast(Vec3::ZERO, Vec3::Z, 5.0, false)
                .unwrap()
                .distance,
            1.0
        );
        assert!(scene.cast(Vec3::ZERO, Vec3::Z, 1.5, true).is_none());
        assert_eq!(
            scene.cast(Vec3::ZERO, Vec3::Z, 3.0, true).unwrap().distance,
            2.0
        );
        assert!(scene.cast(Vec3::ZERO, Vec3::X, 3.0, true).is_none());
    }
}
