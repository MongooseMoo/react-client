import preact from '@preact/preset-vite';
import MagicString from 'magic-string';
import { type BuildOptions, defineConfig, loadEnv, type Plugin } from 'vite';
import { CommitHashPlugin } from 'vite-plugin-commit-hash';
import { VitePWA } from 'vite-plugin-pwa';
import { lazyPackagesAtStartup, optionalChunks } from './src/build/optionalChunks';
import { webAppManifest } from './src/build/webAppManifest';

let deferredChunks = new Set<string>();

const productionOutput: NonNullable<BuildOptions['rollupOptions']>['output'] = {
  onlyExplicitManualChunks: true,
  manualChunks(id, { getModuleInfo }) {
    const path = id.replaceAll('\\', '/');
    if (path.endsWith('/node_modules/three/build/three.core.js')) return 'three-core';
    if (path.endsWith('/node_modules/three/build/three.module.js')) return 'three-webgl';
    if (path.endsWith('/node_modules/livekit-client/dist/livekit-client.esm.mjs')) return 'livekit';

    // Keep the bundler helpers with their vendor consumers to avoid imports back into the entry.
    const isBundlerHelper = path === '\0commonjsHelpers.js' || path === '\0vite/preload-helper.js';
    if (!isBundlerHelper && !path.includes('/node_modules/')) return;

    // Follow static importers only. Optional worklets and features keep their existing lazy boundaries.
    const staticImporters = new Set([id]);
    for (const importer of staticImporters) {
      const info = getModuleInfo(importer);
      if (info?.isEntry) return 'startup-vendor';
      info?.importers.forEach((parent) => { staticImporters.add(parent); });
    }
  },
};

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_');
  const upstreamCommitHash = CommitHashPlugin();
  const commitHash: Plugin = upstreamCommitHash;
  const prependCommitComment = upstreamCommitHash.transform;
  commitHash.configResolved = ({ command, build }) => {
    if (command === 'build' && build.minify === 'esbuild' && build.cssMinify && !build.sourcemap) {
      // Keep the commit comment and diagnostic locations without mapping every character.
      commitHash.transform = (code, id) => {
        const comment = prependCommitComment('', id);
        if (!comment) return null;
        const source = new MagicString(code).prepend(comment.code);
        return { code: source.toString(), map: source.generateMap({ source: id, hires: 'boundary' }) };
      };
    }
  };
  return {
    plugins: [
      preact(),
      commitHash,
      {
        name: 'optional-feature-precache',
        apply: 'build',
        generateBundle(_options, bundle) {
          const leaks = lazyPackagesAtStartup(bundle);
          if (leaks.length > 0) this.error(`Startup chunks must not carry lazy packages:\n${leaks.join('\n')}`);
          deferredChunks = optionalChunks(bundle);
        },
      },
      VitePWA({
        strategies: 'injectManifest',
        srcDir: 'src',
        filename: 'sw.ts',
        registerType: 'prompt',
        devOptions: {
          enabled: true,
          type: 'module',
        },
        injectManifest: {
          globPatterns: ['**/*.{js,css,html,ico,png,svg}'],
          // The SoundFont worklet is a `?url` asset, so optionalChunks cannot drop it.
          globIgnores: [
            '**/buttplug_wasm-*.js',
            '**/wasm/**',
            '**/wasm-worker.js',
            '**/roomLight.worker-*.js',
            '**/spessasynth_processor.min-*.js',
          ],
          manifestTransforms: [
            async (manifest) => ({
              manifest: manifest.filter((entry) => !deferredChunks.has(entry.url)),
              warnings: [],
            }),
          ],
        },
        manifest: webAppManifest,
      }),
    ],
    build: {
      manifest: true,
      rollupOptions: { output: productionOutput },
    },
    server: {
      proxy: {
        '/api': {
          target: env.VITE_MOO_HTTP || 'http://mongoose.moo.mud.org:7780',
          changeOrigin: true,
        },
        // Caddy, not the MOO, serves the photo upload folder under /dav/photos/.
        '/dav': {
          target: 'https://mongoose.world',
          changeOrigin: true,
        },
      },
    },
    test: {
      globals: true,
      environment: 'jsdom',
      setupFiles: './src/setupTests.ts', // Optional: if you have setup files
    },
  };
});
