// Entry for "One Line to Your Past Self Before That Trade": the revenge
// buy reframed as a subscription — the third time you pay for the same
// loss is not a comeback, it is a recurring charge. One line, 110
// characters, second person, addressed to the past self right before
// the third buy on the same coin.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY = `Past me, you've already lost on this coin twice — the third buy isn't revenge, it's a subscription. Cancel it.`;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), ENTRY, 'utf8');
