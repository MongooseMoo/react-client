//! A prefiltered room cubemap in Three's PMREM mip order. No WebGL context or readback.
use super::{Grid, Light, Moments, Sample, Scene};
use glam::Vec3;

fn direction(face: usize, u: f32, v: f32) -> Vec3 {
    match face {
        0 => Vec3::new(1.0, -v, -u),
        1 => Vec3::new(-1.0, -v, u),
        2 => Vec3::new(u, 1.0, v),
        3 => Vec3::new(u, -1.0, -v),
        4 => Vec3::new(u, -v, 1.0),
        _ => Vec3::new(-u, -v, -1.0),
    }
    .normalize()
}

fn lookup(cube: &[Vec3], size: usize, d: Vec3) -> Vec3 {
    let Vec3 { x, y, z } = d;
    let abs = d.abs();
    let (face, u, v) = match abs.max_position() {
        0 if x > 0.0 => (0, -z, -y),
        0 => (1, z, -y),
        1 if y > 0.0 => (2, x, z),
        1 => (3, x, -z),
        _ if z > 0.0 => (4, x, -y),
        _ => (5, -x, -y),
    };
    let half = size as f32 * 0.5;
    let scale = half / abs.max_element();
    let pixel = |f: f32| ((half + scale * f) as usize).min(size - 1);
    cube[(face * size + pixel(v)) * size + pixel(u)]
}

// Sample the GGX half-vector distribution for V=N. Rotate this same local
// pattern to every output texel, weighting the reflected directions by N.L.
fn kernel(roughness: f32) -> Vec<Vec3> {
    let alpha2 = roughness.powi(4);
    let count = if roughness > 0.4 { 128 } else { 24 };
    (0..count)
        .filter_map(|i| {
            let t = (i as f32 + 0.5) / count as f32;
            let z = 2.0 * (1.0 - t) / (1.0 + (alpha2 - 1.0) * t) - 1.0;
            if z <= 0.0 {
                return None;
            }
            let r = (1.0 - z * z).sqrt();
            let (sin, cos) = (i as f32 * 2.3999631).sin_cos();
            Some(Vec3::new(r * cos, r * sin, z))
        })
        .collect()
}

pub(super) fn render(
    grid: &Grid,
    scene: &Scene,
    lights: &[Light],
    moments: &[Moments],
    size: usize,
    out: &mut Vec<f32>,
) {
    let origin = Vec3::Z * (grid.size.z * 0.5).min(1.2);
    let mut base = Vec::with_capacity(6 * size * size);
    let max_lod = size.ilog2() - 3; // Three's last level has 8x8 texels per face.
    let sky = lights
        .iter()
        .filter(|l| l.kind == 1)
        .map(|l| l.rgb)
        .sum::<Vec3>()
        / std::f32::consts::PI;
    for lod in 0..=max_lod {
        let width = size >> lod;
        let coord = |i: usize| 2.0 * (i as f32 + 0.5) / width as f32 - 1.0;
        let roughness = 1.0 - (1.0 - lod as f32 / max_lod as f32).sqrt();
        let samples = kernel(roughness);
        let weight: f32 = samples.iter().map(|s| s.z).sum();
        for face in 0..6 {
            for row in 0..width {
                for col in 0..width {
                    let n = direction(face, coord(col), coord(row));
                    let color = if lod == 0 {
                        // Three flips X when sampling a file/data cube instead of a render target.
                        let ray = Vec3::new(-n.x, n.y, n.z);
                        let c = match Sample::trace(grid, scene, lights, origin, ray) {
                            Some(hit) => hit.radiance(moments),
                            None if ray.z > 0.0 => sky,
                            None => Vec3::ZERO,
                        };
                        base.push(c);
                        c
                    } else {
                        let (a, b) = n.any_orthonormal_pair();
                        samples
                            .iter()
                            .map(|s| lookup(&base, size, a * s.x + b * s.y + n * s.z) * s.z)
                            .sum::<Vec3>()
                            / weight
                    };
                    out.extend(color.to_array());
                }
            }
        }
    }
}

#[test]
fn cube_coordinates_round_trip() {
    let cube: Vec<_> = (0..6 * 16 * 16).map(|i| Vec3::splat(i as f32)).collect();
    for (i, &value) in cube.iter().enumerate() {
        let coord = |j: usize| (j as f32 + 0.5) / 8.0 - 1.0;
        assert_eq!(
            lookup(
                &cube,
                16,
                direction(i / 256, coord(i % 16), coord(i / 16 % 16))
            ),
            value
        );
    }
}
