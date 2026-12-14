/**
 * Per-project architecture sketches, shared between the Astro card
 * (ProjectSchematic.astro) and the React gallery island so the two never
 * drift apart. Each diagram mirrors that project's real pipeline.
 *
 * All diagrams are authored against a 0 0 400 180 viewBox.
 */

// filing -> section chunks -> {vector store, full-text index}
//   -> reciprocal rank fusion -> ranked passages -> cited answer
const filingQa = `
  <rect x="18" y="60" width="40" height="58" rx="6" stroke-width="1.5"/>
  <path d="M27 75h22M27 86h22M27 97h14" stroke-width="1.5" opacity=".7"/>
  <path class="schematic-dash" d="M62 89h20" stroke-width="1.5" stroke-dasharray="4 6"/>
  <rect x="86" y="66" width="34" height="12" rx="3" stroke-width="1.5"/>
  <rect x="86" y="83" width="34" height="12" rx="3" stroke-width="1.5" opacity=".8"/>
  <rect x="86" y="100" width="34" height="12" rx="3" stroke-width="1.5" opacity=".6"/>
  <path class="schematic-dash" d="M124 89c14 0 14-31 30-31M124 89c14 0 14 31 30 31" stroke-width="1.5" stroke-dasharray="4 6"/>
  <ellipse cx="176" cy="46" rx="18" ry="6" stroke-width="1.5"/>
  <path d="M158 46v22c0 3.3 8.1 6 18 6s18-2.7 18-6V46" stroke-width="1.5"/>
  <rect x="158" y="106" width="36" height="28" rx="4" stroke-width="1.5"/>
  <path d="M165 114h22M165 120h16M165 126h20" stroke-width="1.4" opacity=".7"/>
  <path class="schematic-dash" d="M198 58c16 0 16 31 30 31M198 120c16 0 16-31 30-31" stroke-width="1.5" stroke-dasharray="4 6"/>
  <circle cx="237" cy="89" r="9" stroke-width="1.5"/>
  <path d="M232.5 89h9M237 84.5v9" stroke-width="1.5"/>
  <path class="schematic-dash" d="M250 89h20" stroke-width="1.5" stroke-dasharray="4 6"/>
  <rect x="274" y="70" width="50" height="10" rx="3" stroke-width="1.5"/>
  <rect x="274" y="84" width="40" height="10" rx="3" stroke-width="1.5" opacity=".75"/>
  <rect x="274" y="98" width="30" height="10" rx="3" stroke-width="1.5" opacity=".5"/>
  <path class="schematic-dash" d="M330 89h22" stroke-width="1.5" stroke-dasharray="4 6"/>
  <circle cx="364" cy="89" r="7" fill="currentColor"/>
`;

// indicator clusters -> trend line with dashed forecast
const globalLens = `
  <circle cx="62" cy="58" r="26" stroke-width="1.2" stroke-dasharray="3 4" opacity=".55"/>
  <circle cx="54" cy="52" r="3" fill="currentColor"/>
  <circle cx="68" cy="48" r="3" fill="currentColor"/>
  <circle cx="60" cy="66" r="3" fill="currentColor"/>
  <circle cx="72" cy="62" r="3" fill="currentColor"/>
  <circle cx="118" cy="120" r="30" stroke-width="1.2" stroke-dasharray="3 4" opacity=".55"/>
  <circle cx="110" cy="112" r="3" fill="currentColor"/>
  <circle cx="126" cy="116" r="3" fill="currentColor"/>
  <circle cx="116" cy="130" r="3" fill="currentColor"/>
  <circle cx="130" cy="127" r="3" fill="currentColor"/>
  <path d="M190 142h178M190 142V38" stroke-width="1.5" opacity=".55"/>
  <path d="M198 126l26-10 26 6 26-22 26 8" stroke-width="2"/>
  <path class="schematic-dash" d="M302 108l28-20 28-24" stroke-width="2" stroke-dasharray="5 5"/>
  <circle cx="358" cy="64" r="5" fill="currentColor"/>
`;

// record funnel -> model -> risk gauge with reason codes
const loanMeter = `
  <rect x="26" y="50" width="68" height="10" rx="3" stroke-width="1.4"/>
  <rect x="32" y="68" width="56" height="10" rx="3" stroke-width="1.4" opacity=".8"/>
  <rect x="38" y="86" width="44" height="10" rx="3" stroke-width="1.4" opacity=".6"/>
  <rect x="44" y="104" width="32" height="10" rx="3" stroke-width="1.4" opacity=".45"/>
  <path class="schematic-dash" d="M100 82h30" stroke-width="1.5" stroke-dasharray="4 6"/>
  <rect x="134" y="56" width="62" height="52" rx="10" stroke-width="1.5"/>
  <path d="M148 82h12M166 72v20M176 82h8" stroke-width="1.5" opacity=".8"/>
  <path class="schematic-dash" d="M200 82h30" stroke-width="1.5" stroke-dasharray="4 6"/>
  <path d="M244 116a52 52 0 0 1 104 0" stroke-width="2"/>
  <path d="M296 116l32-26" stroke-width="2"/>
  <circle cx="296" cy="116" r="4" fill="currentColor"/>
  <path d="M252 98l7 5M296 64v9M340 98l-7 5" stroke-width="1.4" opacity=".6"/>
`;

// neutral fallback for any project added later
const generic = `
  <path class="schematic-dash" d="M40 90h70M150 90h70M290 90h70" stroke-width="1.5" stroke-dasharray="4 6"/>
  <rect x="110" y="70" width="40" height="40" rx="8" stroke-width="1.5"/>
  <rect x="220" y="70" width="40" height="40" rx="8" stroke-width="1.5"/>
  <circle cx="40" cy="90" r="6" fill="currentColor"/>
  <circle cx="360" cy="90" r="6" fill="currentColor"/>
`;

const diagrams: Record<string, string> = {
  'filing-qa': filingQa,
  'global-lens': globalLens,
  'loan-meter': loanMeter,
};

/** Returns the SVG inner markup for a project, falling back to a generic pipeline. */
export function getProjectDiagram(id: string): string {
  return diagrams[id] ?? generic;
}
