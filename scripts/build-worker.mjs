import { build } from 'esbuild'

await build({
  entryPoints: ['worker/index.js'],
  bundle: true,
  format: 'esm',
  platform: 'neutral',
  target: ['es2022'],
  mainFields: ['browser', 'module', 'main'],
  conditions: ['worker', 'browser', 'import', 'module', 'default'],
  outfile: 'worker.bundle.js',
  legalComments: 'none',
  logLevel: 'info',
})
