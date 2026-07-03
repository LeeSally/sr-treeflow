import typescript from '@rollup/plugin-typescript'
import clear from 'rollup-plugin-clear'
import commonjs from '@rollup/plugin-commonjs'
import terser from '@rollup/plugin-terser'

const config = {
  input: './src/index.ts',
  output: [
    {
      dir: 'dist',
      entryFileNames: '[name].js',
      format: 'es',
      chunkFileNames: '[name].[hash].js',
    },
    {
      dir: 'dist',
      entryFileNames: '[name].cjs',
      format: 'cjs',
      chunkFileNames: 'cjs/[name].[hash].cjs',
    },
  ],
  plugins: [
    clear({
      targets: ['dist'],
      watch: true,
    }),
    typescript({
      tsconfig: "tsconfig.json",
      declaration: true,
      sourceMap: true
    }),
    commonjs(),
    // terser({ maxWorkers: 4 }),
  ]
}


export default config
