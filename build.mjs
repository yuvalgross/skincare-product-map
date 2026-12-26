import { cpSync, copyFileSync, rmSync } from 'node:fs';

rmSync('dist', { recursive: true, force: true });
cpSync('site', 'dist', { recursive: true });
copyFileSync('node_modules/@fontsource-variable/raleway/files/raleway-latin-wght-normal.woff2', 'dist/raleway.woff2');
