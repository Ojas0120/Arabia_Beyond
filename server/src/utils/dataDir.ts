import fs from 'fs';
import os from 'os';
import path from 'path';

const SEED_DATA_DIR = path.join(__dirname, '..', 'data');
const VERCEL_TMP_DIR = path.join(os.tmpdir(), 'arabia-beyond-data');

/**
 * Returns a writable data directory:
 * - Locally / Azure / persistent servers: server/dist/data (or server/src/data)
 * - Vercel Serverless: /tmp/arabia-beyond-data (because the deployment bundle is read-only)
 */
export function getDataDir(): string {
  const dir = process.env.VERCEL ? VERCEL_TMP_DIR : SEED_DATA_DIR;
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  return dir;
}

/**
 * Returns the path for a writable data file.
 * On Vercel, seeds /tmp from the bundled read-only data directory on first access.
 */
export function getDataFilePath(filename: string): string {
  const targetDir = getDataDir();
  const targetPath = path.join(targetDir, filename);

  if (process.env.VERCEL && !fs.existsSync(targetPath)) {
    const seedPath = path.join(SEED_DATA_DIR, filename);
    if (fs.existsSync(seedPath)) {
      try {
        fs.copyFileSync(seedPath, targetPath);
      } catch {
        // non-fatal; caller handles missing seed
      }
    }
  }
  return targetPath;
}
