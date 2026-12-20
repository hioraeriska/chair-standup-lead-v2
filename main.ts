// Alarm clock text after the fifth snooze: Dana, the chair, standup lead.
import { mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

// Revision: exact candidate line, deterministic single-line output.
const ENTRY = "7:15. Fifth snooze. I texted Dana you're 'running late'; she replied 'again?' and promoted your chair to standup lead.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || (existsSync('/output') ? '/output' : '.');
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + '\n', 'utf-8');
console.log(ENTRY);
