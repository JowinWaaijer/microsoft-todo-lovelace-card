import resolve from '@rollup/plugin-node-resolve';
import replace from '@rollup/plugin-replace';
import terser from '@rollup/plugin-terser';
import esbuild from 'rollup-plugin-esbuild';
import { readFileSync } from 'fs';

const pkg = JSON.parse(readFileSync('./package.json', 'utf-8'));
const isProd = process.env.NODE_ENV === 'production';

export default {
  input: 'src/microsoft-todo-cards.ts',
  output: {
    file: 'dist/microsoft-todo-cards.js',
    format: 'es',
    sourcemap: !isProd,
    inlineDynamicImports: true,
  },
  plugins: [
    replace({
      preventAssignment: true,
      values: {
        'process.env.NODE_ENV': JSON.stringify(process.env.NODE_ENV || 'development'),
        '__VERSION__': JSON.stringify(pkg.version),
      },
    }),
    resolve({
      browser: true,
    }),
    esbuild({
      target: 'es2020',
      minify: isProd,
    }),
    isProd && terser({
      format: {
        comments: false,
      },
    }),
  ].filter(Boolean),
};
