import fs from 'node:fs';
import path from 'node:path';

// Saved login sessions only live for one run, so every account logs in and has its cart cleared fresh
export default async function globalSetup() {
  fs.rmSync(path.join(process.cwd(), 'playwright/.auth'), { recursive: true, force: true });
}
