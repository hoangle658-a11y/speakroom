import { copyFile, cp, mkdir, readFile } from 'node:fs/promises';
import { isAbsolute, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const project = fileURLToPath(new URL('../', import.meta.url));
const output = process.argv[2];
if (!output || !isAbsolute(output)) throw new Error('Pass an empty absolute staging path.');

const manifest = join(project, '.openai/hosting.json');
const hosting = JSON.parse(await readFile(manifest, 'utf8'));
if (!hosting.project_id || hosting.static) throw new Error('This build requires a Worker hosting manifest.');

const serverDirectory = join(output, 'dist/server');
const clientDirectory = join(output, 'dist/client');
const manifestDirectories = [join(output, '.openai'), join(output, 'dist/.openai')];
await mkdir(join(output, 'dist'), { recursive: false });
await Promise.all([serverDirectory, ...manifestDirectories].map(directory => mkdir(directory)));
await Promise.all([
  cp(join(project, 'dist'), clientDirectory, { recursive: true }),
  copyFile(join(project, 'server/gemini-learning.mjs'), join(serverDirectory, 'index.js')),
  ...manifestDirectories.map(directory => copyFile(manifest, join(directory, 'hosting.json'))),
]);
