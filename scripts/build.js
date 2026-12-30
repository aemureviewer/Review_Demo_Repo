import { cpSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { greeting } from '../src/greeting.js';

const out = 'dist';
const label = process.env.BUILD_LABEL || 'local build';

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
cpSync('site', out, { recursive: true });
writeFileSync(`${out}/build.js`, `document.getElementById('build').textContent = ${JSON.stringify(label)};\n`);
writeFileSync(`${out}/about.txt`, `${greeting('reviewer')}\nBuilt as: ${label}\n`);

console.log(`Built the site into ${out}/ as "${label}".`);
