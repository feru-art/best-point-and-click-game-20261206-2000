import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outputRoot = resolve(process.cwd(), process.env.MAKEFUN_OUTPUT_DIR || '/output');

function sortedEntries(dir: string): string[] {
  return readdirSync(dir).sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));
}

function copyTree(sourceDir: string, targetDir: string): void {
  mkdirSync(targetDir, { recursive: true });
  for (const name of sortedEntries(sourceDir)) {
    const sourcePath = join(sourceDir, name);
    const targetPath = join(targetDir, name);
    const info = statSync(sourcePath);
    if (info.isDirectory()) {
      copyTree(sourcePath, targetPath);
    } else if (info.isFile()) {
      copyFileSync(sourcePath, targetPath);
    }
  }
}

function resetOutputPart(name: string): void {
  const target = join(outputRoot, name);
  if (existsSync(target)) rmSync(target, { recursive: true, force: true });
}

mkdirSync(outputRoot, { recursive: true });
resetOutputPart('game');
resetOutputPart('screenshots');
resetOutputPart('dossier.json');

copyTree(join(repoRoot, 'game'), join(outputRoot, 'game'));
copyTree(join(repoRoot, 'screenshots'), join(outputRoot, 'screenshots'));

const dossier = buildDossier(outputRoot, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
});

writeFileSync(join(outputRoot, 'dossier.json'), dossier);

// Keep the hand-in deterministic: the bytes above come only from game/ and screenshots/.
// Reading the written dossier back catches a truncated local write before the parent checks it.
const written = readFileSync(join(outputRoot, 'dossier.json'));
if (written.length !== dossier.length) {
  throw new Error('dossier.json write length mismatch');
}
