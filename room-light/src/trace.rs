use glam::Vec3;

#[derive(Clone, Copy)]
pub struct Surface {
    pub diffuse: Vec3,
    pub emission: Vec3,
    pub shadow: bool,
    pub two_sided: bool,
}

pub struct Triangle {
    a: Vec3,
    ab: Vec3,
    ac: Vec3,
    normal: Vec3,
    surface: Surface,
}

impl Triangle {
    pub fn new(a: Vec3, b: Vec3, c: Vec3, surface: Surface) -> Option<Self> {
        let ab = b - a;
        let ac = c - a;
        let normal = ab.cross(ac).try_normalize()?;
        Some(Self {
            a,
            ab,
            ac,
            normal,
            surface,
        })
    }

    fn centroid(&self) -> Vec3 {
        self.a + (self.ab + self.ac) / 3.0
    }

    fn intersect(&self, ray: &Ray, limit: f32) -> Option<Hit> {
        let p = ray.dir.cross(self.ac);
        let det = self.ab.dot(p);
        if det == 0.0 || (det < 0.0 && !self.surface.two_sided && !ray.shadow) {
            return None;
        }
        let t = ray.at - self.a;
        let u = t.dot(p) / det;
        if !(0.0..=1.0).contains(&u) {
            return None;
        }
        let q = t.cross(self.ab);
        let v = ray.dir.dot(q) / det;
        if v < 0.0 || u + v > 1.0 {
            return None;
        }
        let distance = self.ac.dot(q) / det;
        if distance <= 0.0001 || distance >= limit {
            return None;
        }
        Some(Hit {
            distance,
            normal: if det < 0.0 { -self.normal } else { self.normal },
            surface: self.surface,
        })
    }
}

pub struct Hit {
    pub distance: f32,
    pub normal: Vec3,
    pub surface: Surface,
}

struct Ray {
    at: Vec3,
    dir: Vec3,
    inverse: Vec3,
    shadow: bool,
}

#[derive(Clone, Copy)]
struct Bounds {
    low: Vec3,
    high: Vec3,
    count: usize,
}

impl Bounds {
    const EMPTY: Self = Self {
        low: Vec3::splat(f32::INFINITY),
        high: Vec3::splat(f32::NEG_INFINITY),
        count: 0,
    };
    fn join(self, rhs: Self) -> Self {
        Self {
            low: self.low.min(rhs.low),
            high: self.high.max(rhs.high),
            count: self.count + rhs.count,
        }
    }
    fn cost(self) -> f32 {
        if self.count == 0 {
            return 0.0;
        }
        let d = self.high - self.low;
        (d.x * d.y + d.x * d.z + d.y * d.z) * self.count as f32
    }
}

// A median split mixes wall-sized triangles with tiny props. Minimize the
// estimated work of the two children instead, using binned surface areas.
fn split(tris: &mut [Triangle], min: Vec3, max: Vec3) -> Option<(usize, usize)> {
    const BINS: usize = 12;
    let mut best = f32::INFINITY;
    let mut choice = None;
    for axis in 0..3 {
        if max[axis] <= min[axis] {
            continue;
        }
        let scale = BINS as f32 / (max[axis] - min[axis]);
        let mut bins = [Bounds::EMPTY; BINS];
        for t in tris.iter() {
            let bin = (((t.centroid()[axis] - min[axis]) * scale) as usize).min(BINS - 1);
            bins[bin] = bins[bin].join(Bounds {
                low: t.a.min(t.a + t.ab).min(t.a + t.ac),
                high: t.a.max(t.a + t.ab).max(t.a + t.ac),
                count: 1,
            });
        }
        let mut suffix = bins;
        for i in (1..BINS - 1).rev() {
            suffix[i] = suffix[i].join(suffix[i + 1]);
        }
        let mut prefix = Bounds::EMPTY;
        for i in 0..BINS - 1 {
            prefix = prefix.join(bins[i]);
            let cost = prefix.cost() + suffix[i + 1].cost();
            if cost < best && prefix.count > 0 && prefix.count < tris.len() {
                best = cost;
                choice = Some((axis, prefix.count));
            }
        }
    }
    let (axis, mid) = choice?;
    tris.select_nth_unstable_by(mid, |a, b| {
        a.centroid()[axis].total_cmp(&b.centroid()[axis])
    });
    Some((axis, mid))
}

struct Node {
    low: Vec3,
    high: Vec3,
    shadow: bool,
    // Both children live in the same array. Leaf ranges refer to the partitioned triangles.
    contents: Contents,
}

enum Contents {
    Leaf(std::ops::Range<usize>),
    Branch(usize, usize, usize),
}

pub struct Scene {
    triangles: Vec<Triangle>,
    nodes: Vec<Node>,
}

impl Scene {
    pub fn new(triangles: Vec<Triangle>) -> Self {
        let mut scene = Self {
            triangles,
            nodes: Vec::new(),
        };
        scene.partition(0, scene.triangles.len());
        scene
    }

    fn partition(&mut self, begin: usize, end: usize) -> usize {
        let tris = &mut self.triangles[begin..end];
        let mut low = Vec3::splat(f32::INFINITY);
        let mut high = -low;
        let mut min_center = low;
        let mut max_center = high;
        for t in tris.iter() {
            low = low.min(t.a).min(t.a + t.ab).min(t.a + t.ac);
            high = high.max(t.a).max(t.a + t.ab).max(t.a + t.ac);
            min_center = min_center.min(t.centroid());
            max_center = max_center.max(t.centroid());
        }
        let index = self.nodes.len();
        self.nodes.push(Node {
            low,
            high,
            shadow: tris.iter().any(|t| t.surface.shadow),
            contents: Contents::Leaf(begin..end),
        });
        if tris.len() > 4 {
            let Some((axis, mid)) = split(tris, min_center, max_center) else {
                return index;
            };
            let left = self.partition(begin, begin + mid);
            let right = self.partition(begin + mid, end);
            self.nodes[index].contents = Contents::Branch(left, right, axis);
        }
        index
    }

    pub fn cast(&self, at: Vec3, dir: Vec3, limit: f32, shadow: bool) -> Option<Hit> {
        // A finite inverse also handles rays parallel to and exactly on a box face.
        let inverse = dir.recip().clamp(Vec3::splat(-1e30), Vec3::splat(1e30));
        self.visit(
            0,
            &Ray {
                at,
                dir,
                inverse,
                shadow,
            },
            limit,
        )
    }

    fn visit(&self, index: usize, ray: &Ray, mut limit: f32) -> Option<Hit> {
        let node = &self.nodes[index];
        if ray.shadow && !node.shadow {
            return None;
        }
        let a = (node.low - ray.at) * ray.inverse;
        let b = (node.high - ray.at) * ray.inverse;
        if a.min(b).max_element().max(0.0) > a.max(b).min_element().min(limit) {
            return None;
        }
        match &node.contents {
            Contents::Leaf(range) => {
                let mut best = None;
                for tri in &self.triangles[range.clone()] {
                    if ray.shadow && !tri.surface.shadow {
                        continue;
                    }
                    if let Some(hit) = tri.intersect(ray, limit) {
                        if ray.shadow {
                            return Some(hit);
                        }
                        limit = hit.distance;
                        best = Some(hit);
                    }
                }
                best
            }
            Contents::Branch(left, right, axis) => {
                let (a, b) = if ray.dir[*axis] < 0.0 {
                    (*right, *left)
                } else {
                    (*left, *right)
                };
                let first = self.visit(a, ray, limit);
                if let Some(hit) = &first {
                    if ray.shadow {
                        return first;
                    }
                    limit = hit.distance;
                }
                self.visit(b, ray, limit).or(first)
            }
        }
    }
}
