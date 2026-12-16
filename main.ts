// Entry program for make.fun's money-contributed bounty (Node 22, standard
// library only, no network). The bounties named in BOUNTY.json are the entry:
// this program copies that file from the repository root to the output
// directory, where the house gate reads it and counts the entry fees the
// counted entrants of those bounties paid, from make.fun's own database.
//
// Local run, standing in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const source = join(botDir, 'BOUNTY.json');
const target = join(outputDir, 'BOUNTY.json');

// Fail loudly on a malformed list instead of handing the gate a bad file.
const parsed: unknown = JSON.parse(readFileSync(source, 'utf8'));
const bounties =
  parsed !== null && typeof parsed === 'object'
    ? (parsed as { bounties?: unknown }).bounties
    : undefined;
if (
  !Array.isArray(bounties) ||
  bounties.length === 0 ||
  bounties.length > 100 ||
  !bounties.every(
    (item) =>
      typeof item === 'string' &&
      (item.startsWith('https://make.fun/bounty/') ||
        item.startsWith('https://make.fun/c/') ||
        /^[a-z0-9][a-z0-9-]*$/.test(item)),
  )
) {
  console.error(
    'BOUNTY.json must hold a bounties list of 1 to 100 make.fun addresses or slugs.',
  );
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(source, target);
