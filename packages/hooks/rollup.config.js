import typescript from '@rollup/plugin-typescript'
import clear from 'rollup-plugin-clear'
import terser from '@rollup/plugin-terser'
import commonjs from '@rollup/plugin-commonjs'
import { swc } from '@rollup/plugin-swc';

const config = {
  input: './src/index.ts',
  output: [
    {
      dir: 'dist',
      entryFileNames: '[name].js',
      format: 'es',
      chunkFileNames: '[name].[hash].js',
    },
  ],
  externals: [
    'react',
    'react-dom',
    'react/jsx-runtime'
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
    // terser({ maxWorkers: 4 }),
    commonjs(),
    swc({
      jsc: {
        parser: {
          syntax: 'typescript',
          tsx: true,
        },
        transform: {
          react: {
            runtime: 'automatic', // 自动引入 JSX 运行时，无需手动 import React
          },
        },
      },
    }),
  ]
}


export default config
