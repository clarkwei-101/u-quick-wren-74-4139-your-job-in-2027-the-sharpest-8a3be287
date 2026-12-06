import { mkdirSync, writeFileSync } from 'node:fs';

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? '/var/tmp';

if (mkdirSync(dir, { recursive: true }) === false) {
  mkdirSync('/var/tmp', { recursive: true });
}

function makeLine(name: string): string {
  if (name === 'writer') {
    return 'The AI does your job by writing the line you asked for, which means it writes the line that wins, so the reward is written by your job, which means your job writes the line.';
  }
  return 'The AI does your job by writing it, which means it writes the line that wins, so your job writes the line that wins the reward.';
}

writeFileSync(`${dir}/entry.txt`, makeLine('writer'), 'utf8');