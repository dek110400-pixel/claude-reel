/**
 * Prints "<frame> <name>" for the 11 CI control stills (one per scene).
 * Used by .github/workflows/render.yml. Timing comes from src/theme.ts.
 */
import { TIMELINE } from "../src/theme";

for (const s of TIMELINE) {
  console.log(`${s.from + s.still} ${s.id}`);
}
