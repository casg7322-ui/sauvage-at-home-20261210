import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `Sauvage at Home: inspired-by EDT, 30g at 15% (not Dior's). Weigh 0.01g.
Concentrate 4.50g: TOP Calabrian bergamot FCF 1.80g/40%; HEART lavender 0.90g/20%, Sichuan pepper 0.27g/6%, star anise 0.09g/2%; BASE ambroxan 1.17g/26%, vanillin 0.27g/6%. Bergamot bright, peppered lavender, trace anise, dry ambroxan trail, vanillin rounds.
Mix: dissolve ambroxan+vanillin in 10g perfumer's alcohol (96%), warm bath 35-40C till clear. Cool; add lavender/pepper/anise, swirl 1 min; bergamot last. Top to 30g (25.50g alcohol; 4.50/30=15%). Amber bottle.
Macerate 21d cool/dark: shake daily wk1, alternate wk2; blotter-test d7/14/21. Cloudy: chill 24h, filter, rest 48h. Too sharp: rest +7d. Too sweet: halve anise next batch. Weak trail: +0.10g ambroxan next batch.
Safety: patch-test spray inside elbow 24h; stop if red/itchy. Flammable: ventilate, no flames; gloves/eyes; never ingest; off eyes/broken skin. FCF avoids phototoxicity; obey IFRA/SDS. Label/date; store sealed cool/dark, from children/heat.`;

function validate(text: string): void {
  if (text.length < 1 || text.length > 1000) throw new Error(`gate length ${text.length}`);
  if (!text.trim()) throw new Error("gate blank");
  const required = ["bergamot", "Sichuan pepper", "lavender", "star anise", "ambroxan", "vanillin", "4.50/30=15%", "Macerate 21d", "patch-test", "Flammable", "ventilate", "store sealed"];
  for (const needle of required) {
    if (!text.includes(needle)) throw new Error(`missing ${needle}`);
  }
  const grams = [1.80, 0.90, 0.27, 0.09, 1.17, 0.27];
  const total = grams.reduce((a, b) => a + b, 0);
  if (Math.abs(total - 4.50) > 1e-9) throw new Error("concentrate sum");
  const percents = [40, 20, 6, 2, 26, 6];
  if (percents.reduce((a, b) => a + b, 0) !== 100) throw new Error("percent sum");
}

validate(entry);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
