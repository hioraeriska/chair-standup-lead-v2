// Fifth snooze at 7:15 — Dana replies, the chair becomes standup lead.
// Deterministic: one exact line to entry.txt, no network, no randomness.
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line =
  "7:15. Fifth snooze. I texted Dana you're 'running late'; she replied 'again?' and promoted your chair to standup lead.";

function emit(): void {
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? (existsSync('/output') ? '/output' : '.');
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'entry.txt'), `${line}\n`, 'utf-8');
  process.stdout.write(`${line}\n`);
}

emit();
