# Room lighting

The browser loads `src/map/room_light.wasm` from a dedicated worker on the first 3D room. The checked-in release module lets the normal npm build run without a Rust toolchain. Vite gives both assets content hashes.

## Rebuilding from the repository root

These commands use PowerShell. The current artifact was built with Rust 1.98.1.

```powershell
rustup target add wasm32-unknown-unknown
cargo test --locked --manifest-path room-light/Cargo.toml
cargo build --release --locked --target wasm32-unknown-unknown --manifest-path room-light/Cargo.toml
Copy-Item room-light/target/wasm32-unknown-unknown/release/room_light.wasm src/map/room_light.wasm
```

## Data flow

The worker copies the arrays from `roomLightInput.ts` into the float buffer allocated by `prepare`. The header carries room dimensions, three probe counts, pass count, light count and cube size. Probe xyz triples come first, then 13 floats per light, then each mesh's transform, reflectance, emission, two flags, position and index lengths, and the two arrays. The renderer retains its original buffers. A worker owns one WASM instance and releases its memory on termination.

The native `bake` function takes this same stream. It builds a bounding volume hierarchy and reuses surface hits for successive diffuse transfers. The output contains 27 floats per probe in x-fastest order, then RGB reflection levels in decreasing size down to 8×8. The worker converts reflections to RGBA16F. Three r187 reads the seven padded volumes and the prefiltered cube through its existing shaders. Equations 3 and 10 in [Ramamoorthi and Hanrahan](https://cseweb.ucsd.edu/~ravir/papers/envmap/envmap.pdf) give the real spherical harmonics and projection integral. The shader applies the final cosine convolution.

The browser test in `tests/browser/room-bounce-level.spec.ts` checks the compiled artifact against a measured room. The worker approximates interreflection with flat triangle normals and uniform surface colours. Fine surface shading, transparent materials, moving people and weather remain in the interactive view.
