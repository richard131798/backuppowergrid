export interface ComparisonSpecRow {
  metric: string;
  aValue: string;
  bValue: string;
  winner: 'a' | 'b' | 'tie';
}

export interface StationComparison {
  slug: string;
  title: string; // <= 57 chars
  shortTitle: string;
  description: string;
  stationASlug: string;
  stationBSlug: string;
  winnerSlug: string;
  winnerHeadline: string;
  verdictSummary: string;
  presetLoadQuery: string;
  presetLabel: string;
  keyDifferences: string[];
  chooseAIf: string[];
  chooseBIf: string[];
  whoShouldSkipBoth: string;
  specRows: ComparisonSpecRow[];
}

export const COMPARISONS: StationComparison[] = [
  {
    slug: 'anker-solix-c1000-vs-ecoflow-delta-2',
    title: 'Anker SOLIX C1000 vs EcoFlow DELTA 2 — 1 kWh Verdict',
    shortTitle: 'Anker C1000 vs EcoFlow DELTA 2',
    description: 'Head-to-head electrical spec comparison of Anker SOLIX C1000 (1056Wh, 600W solar) vs EcoFlow DELTA 2 (1024Wh, 2700W surge).',
    stationASlug: 'anker-solix-c1000',
    stationBSlug: 'ecoflow-delta-2',
    winnerSlug: 'anker-solix-c1000',
    winnerHeadline: 'Anker SOLIX C1000 wins for faster solar, faster AC recharge, and quieter 20ms UPS',
    verdictSummary:
      'Both stations run an 1800W continuous LiFePO4 inverter in a ~28 lb chassis, but the Anker SOLIX C1000 pulls ahead with 600W solar input (vs 500W), 58-minute 0–100% UltraFast AC charging (vs 80 minutes), and faster 20ms UPS switchover (vs 30ms EPS). Choose the EcoFlow DELTA 2 only if you need 3040Wh expansion or 2700W surge.',
    presetLoadQuery: '?loads=cpap,fridge,starlink&hours=8',
    presetLabel: 'Load Fridge + CPAP + Starlink in Panel',
    keyDifferences: [
      'Solar recharge: Anker C1000 accepts 600W MPPT input vs 500W on DELTA 2, cutting off-grid recharge time by ~20%.',
      'UPS protection: 20ms on C1000 protects modern desktop PSUs better than DELTA 2 30ms EPS switchover.',
      'Expansion ceiling: DELTA 2 pairs with a 2048Wh extra battery for 3040Wh total, beating C1000 2112Wh max.',
      'Surge headroom: DELTA 2 handles 2700W surge vs 2400W on C1000, adding margin for older refrigerator compressors.',
    ],
    chooseAIf: [
      'You want 58-minute 0–100% wall recharge before an incoming storm.',
      'You plan to recharge with 400W–600W of foldable solar panels.',
      'You run a home office router/PC and prefer 20ms UPS switchover.',
    ],
    chooseBIf: [
      'You want to expand capacity all the way to 3040Wh with an extra battery later.',
      'You prioritize saving 1.4 lbs of carry weight (27.0 vs 28.4 lbs).',
      'You already own EcoFlow ecosystem batteries or the Wave/Glacier lineup.',
    ],
    whoShouldSkipBoth:
      'Skip both 1 kWh stations if you need 24-hour continuous refrigerator runtime without solar top-ups or want to run a 1500W space heater—step up to the 2048Wh Anker SOLIX F2000 or EcoFlow DELTA 2 Max.',
    specRows: [
      { metric: 'Battery Capacity', aValue: '1056 Wh LiFePO4', bValue: '1024 Wh LiFePO4', winner: 'a' },
      { metric: 'Continuous / Surge AC', aValue: '1800 W / 2400 W', bValue: '1800 W / 2700 W', winner: 'b' },
      { metric: 'Max Solar Input', aValue: '600 W (11–60V)', bValue: '500 W (11–60V)', winner: 'a' },
      { metric: '0–100% AC Recharge', aValue: '58 min', bValue: '80 min', winner: 'a' },
      { metric: 'UPS Switchover', aValue: '20 ms', bValue: '30 ms EPS', winner: 'a' },
      { metric: 'Max Expansion', aValue: '2112 Wh', bValue: '3040 Wh', winner: 'b' },
      { metric: 'Weight', aValue: '28.4 lbs', bValue: '27.0 lbs', winner: 'b' },
    ],
  },
  {
    slug: 'anker-solix-f2000-vs-jackery-2000-plus',
    title: 'Anker SOLIX F2000 vs Jackery 2000 Plus — 2 kWh Test',
    shortTitle: 'Anker F2000 vs Jackery 2000 Plus',
    description: 'Compare Anker SOLIX F2000 (2400W, GaN inverter) vs Jackery Explorer 2000 Plus (3000W cont, 6000W surge, 1400W solar).',
    stationASlug: 'anker-solix-f2000',
    stationBSlug: 'jackery-explorer-2000-plus',
    winnerSlug: 'jackery-explorer-2000-plus',
    winnerHeadline: 'Jackery 2000 Plus wins on raw inverter power; Anker F2000 wins on street value & USB-C ports',
    verdictSummary:
      'Both 2 kWh wheeled units include a native NEMA TT-30R 30A RV outlet, but the Jackery Explorer 2000 Plus packs a stronger 3000W continuous / 6000W surge inverter and 1400W solar input. The Anker SOLIX F2000 counters with lower street pricing, three 100W USB-C ports, and standard XT60 solar compatibility.',
    presetLoadQuery: '?loads=fridge,sump,rv-ac&hours=12',
    presetLabel: 'Test RV AC + Sump Pump Surge',
    keyDifferences: [
      'Inverter output: Jackery 2000 Plus delivers 3000W continuous / 6000W surge vs Anker F2000 2400W / 2800W.',
      'Solar ceiling: Jackery accepts 1400W solar (via DC8020 adapters) vs 1000W on F2000 (standard XT60).',
      'Expansion depth: Jackery scales to 12.2 kWh per unit (24 kWh dual) vs F2000 4096Wh single-pack max.',
      'Port selection: Anker F2000 ships three 100W USB-C ports and dual 12V car sockets vs two USB-C on Jackery.',
    ],
    chooseAIf: [
      'You want the lower cost per watt-hour for 24-hour refrigerator + sump pump backup.',
      'You already own third-party XT60 solar panels and want plug-and-play compatibility.',
      'You run multiple 100W USB-C laptops alongside your 120V appliances.',
    ],
    chooseBIf: [
      'You plan to start a 13.5k BTU RV air conditioner without installing a soft-start kit.',
      'You want 1400W solar input and multi-pack expansion up to 12 kWh.',
      'You want 4000-cycle LiFePO4 cells and 5.7 lbs less weight (61.5 vs 67.2 lbs).',
    ],
    whoShouldSkipBoth:
      'Skip both 120V-only stations if your home uses a 240V well pump or 30A split-phase transfer switch—look at the Anker SOLIX F3800 or Bluetti Apex 300 instead.',
    specRows: [
      { metric: 'Battery Capacity', aValue: '2048 Wh LiFePO4', bValue: '2042 Wh LiFePO4', winner: 'tie' },
      { metric: 'Continuous / Surge AC', aValue: '2400 W / 2800 W', bValue: '3000 W / 6000 W', winner: 'b' },
      { metric: 'Max Solar Input', aValue: '1000 W (XT60)', bValue: '1400 W (DC8020)', winner: 'b' },
      { metric: '30A RV TT-30 Port', aValue: 'Yes (2400W)', bValue: 'Yes (3000W)', winner: 'b' },
      { metric: '100W USB-C Ports', aValue: '3× 100W', bValue: '2× 100W', winner: 'a' },
      { metric: 'Max Expansion', aValue: '4096 Wh', bValue: '12252 Wh', winner: 'b' },
      { metric: 'Weight', aValue: '67.2 lbs', bValue: '61.5 lbs', winner: 'b' },
    ],
  },
  {
    slug: 'anker-solix-f3800-vs-ecoflow-delta-pro-3',
    title: 'Anker SOLIX F3800 vs EcoFlow DELTA Pro 3 — 240V Test',
    shortTitle: 'Anker F3800 vs EcoFlow DELTA Pro 3',
    description: '240V split-phase home backup comparison: Anker SOLIX F3800 (6000W cont, NEMA 14-50) vs EcoFlow DELTA Pro 3 (4096Wh, 10ms UPS).',
    stationASlug: 'anker-solix-f3800',
    stationBSlug: 'ecoflow-delta-pro-3',
    winnerSlug: 'anker-solix-f3800',
    winnerHeadline: 'Anker SOLIX F3800 wins for 6000W 240V transfer switches; DELTA Pro 3 wins for 10ms UPS & 150V solar',
    verdictSummary:
      'Both flagships output native 120V/240V split-phase power from a single wheeled tower. The Anker SOLIX F3800 dominates heavy 240V loads with 6000W continuous / 9000W surge output and a built-in NEMA 14-50 EV outlet. The EcoFlow DELTA Pro 3 counters with 10ms server-grade UPS, 150V high-voltage solar input, and 30 dB whisper cooling.',
    presetLoadQuery: '?loads=fridge,sump,heater,starlink&hours=24',
    presetLabel: 'Simulate Whole-Home 24h Outage',
    keyDifferences: [
      '240V Continuous Power: Anker F3800 delivers 6000W (50% more than DELTA Pro 3 4000W rating).',
      'Solar Voltage Window: DELTA Pro 3 supports 150V series rigid arrays (2600W); F3800 caps at 60V (2400W).',
      'UPS Speed: DELTA Pro 3 switches in 10ms vs 20ms on F3800, safeguarding NAS drives and workstations.',
      'Weight & Footprint: DELTA Pro 3 is 18.8 lbs lighter (113.5 vs 132.3 lbs) with 256Wh more base storage.',
    ],
    chooseAIf: [
      'You are feeding a 30A/50A transfer switch with 240V well pumps, dryers, or EV emergency top-ups.',
      'You want native NEMA 14-50 and L14-30 outlets right on the front panel.',
      'You plan to scale up to 26.88 kWh on a single inverter tower.',
    ],
    chooseBIf: [
      'You want to connect existing residential high-voltage (up to 150V) solar strings.',
      'You need 10ms UPS switchover and 30 dB quiet operation indoors.',
      'You want 4000-cycle LiFePO4 cells in a slightly lighter 113.5 lb tower.',
    ],
    whoShouldSkipBoth:
      'Skip both 110+ lb towers if you live in an upstairs apartment or only need to back up a refrigerator and internet router—a 2 kWh unit costs less than half and wastes far less standby tare power.',
    specRows: [
      { metric: 'Base Capacity', aValue: '3840 Wh LiFePO4', bValue: '4096 Wh LiFePO4', winner: 'b' },
      { metric: '240V Continuous / Surge', aValue: '6000 W / 9000 W', bValue: '4000 W / 8000 W', winner: 'a' },
      { metric: 'Solar Input & Voltage', aValue: '2400 W (60V max)', bValue: '2600 W (150V + 60V)', winner: 'b' },
      { metric: 'UPS Switchover', aValue: '20 ms', bValue: '10 ms', winner: 'b' },
      { metric: 'NEMA 14-50 EV Outlet', aValue: 'Built-In', bValue: 'Requires Hub/Adapter', winner: 'a' },
      { metric: 'Max Single-Unit Scale', aValue: '26,880 Wh', bValue: '12,288 Wh', winner: 'a' },
      { metric: 'Weight', aValue: '132.3 lbs', bValue: '113.5 lbs', winner: 'b' },
    ],
  },
  {
    slug: 'anker-solix-c1000-vs-jackery-1000-v2',
    title: 'Anker SOLIX C1000 vs Jackery 1000 v2 — Spec Verdict',
    shortTitle: 'Anker C1000 vs Jackery 1000 v2',
    description: 'Compare Anker SOLIX C1000 (1800W, 600W solar, expandable) against Jackery Explorer 1000 v2 (23.8 lbs, 3000W surge, 4000 cycles).',
    stationASlug: 'anker-solix-c1000',
    stationBSlug: 'jackery-explorer-1000-v2',
    winnerSlug: 'anker-solix-c1000',
    winnerHeadline: 'Anker SOLIX C1000 wins on 1800W continuous power, 600W solar & expandability; Jackery wins on weight',
    verdictSummary:
      'The Jackery Explorer 1000 v2 is 4.6 lbs lighter (23.8 vs 28.4 lbs) and rates 4000 cycles, making it ideal for frequent car-camping lifts. However, the Anker SOLIX C1000 wins for home outage versatility with 1800W continuous output (vs 1500W), 50% faster 600W solar charging (vs 400W), six AC outlets (vs three), and battery expansion.',
    presetLoadQuery: '?loads=cpap,fridge,starlink&hours=8',
    presetLabel: 'Compare 1 kWh Runtime in Panel',
    keyDifferences: [
      'Continuous Inverter: C1000 delivers 1800W vs 1500W on Jackery 1000 v2 (key for microwaves and kettles).',
      'AC Outlet Count: C1000 provides 6 AC ports vs only 3 AC ports on Jackery 1000 v2.',
      'Solar Input: C1000 accepts 600W via standard XT60i vs 400W via dual DC8020 on Jackery.',
      'Portability & Noise: Jackery 1000 v2 weighs 23.8 lbs and charges at 22 dB in quiet mode.',
    ],
    chooseAIf: [
      'You want 6 AC outlets, 1800W continuous output, and future 2112Wh expansion.',
      'You plan to charge off 400W–600W solar panels during multi-day outages.',
      'You want standard XT60 solar cabling without brand-specific adapters.',
    ],
    chooseBIf: [
      'You carry your 1 kWh station in and out of a trunk frequently (23.8 lbs).',
      'You want 3000W peak surge and 22 dB bedroom-quiet overnight charging.',
      'You never plan to buy an expansion battery.',
    ],
    whoShouldSkipBoth:
      'Skip both if you need to run a 1500W space heater for more than 35 minutes—1 kWh physics limits resistive heating regardless of brand.',
    specRows: [
      { metric: 'Battery Capacity', aValue: '1056 Wh LiFePO4', bValue: '1070 Wh LiFePO4', winner: 'b' },
      { metric: 'Continuous / Surge AC', aValue: '1800 W / 2400 W', bValue: '1500 W / 3000 W', winner: 'a' },
      { metric: 'AC Outlets', aValue: '6× 120V AC', bValue: '3× 120V AC', winner: 'a' },
      { metric: 'Max Solar Input', aValue: '600 W (XT60i)', bValue: '400 W (DC8020)', winner: 'a' },
      { metric: 'Battery Cycles', aValue: '3000 cycles', bValue: '4000 cycles', winner: 'b' },
      { metric: 'Expansion Support', aValue: 'Yes (2112 Wh)', bValue: 'No', winner: 'a' },
      { metric: 'Weight', aValue: '28.4 lbs', bValue: '23.8 lbs', winner: 'b' },
    ],
  },
  {
    slug: 'bluetti-ac180-vs-ecoflow-delta-2',
    title: 'Bluetti AC180 vs EcoFlow DELTA 2 — 1 kWh Comparison',
    shortTitle: 'Bluetti AC180 vs EcoFlow DELTA 2',
    description: 'Compare Bluetti AC180 (1152Wh, 20ms UPS, 3500 cycles) vs EcoFlow DELTA 2 (1024Wh, 27 lbs, 3040Wh expandable).',
    stationASlug: 'bluetti-ac180',
    stationBSlug: 'ecoflow-delta-2',
    winnerSlug: 'bluetti-ac180',
    winnerHeadline: 'Bluetti AC180 wins on standalone capacity & 20ms UPS; DELTA 2 wins on weight & expandability',
    verdictSummary:
      'Both stations share an 1800W continuous / 2700W surge inverter and 500W solar input. The Bluetti AC180 gives you 128Wh more built-in capacity (1152Wh vs 1024Wh), faster 20ms UPS switchover, and 3500-cycle cells. The EcoFlow DELTA 2 counters with 8.3 lbs less weight and expansion up to 3040Wh.',
    presetLoadQuery: '?loads=fridge,starlink&hours=12',
    presetLabel: 'Test 12h Fridge + Starlink Load',
    keyDifferences: [
      'Built-in Storage: AC180 carries 1152Wh (~12.5% more runtime out of the box than DELTA 2 1024Wh).',
      'Weight Gap: DELTA 2 is 27.0 lbs vs 35.3 lbs for AC180—a huge difference if carried by hand.',
      'UPS Transfer: AC180 switches in 20ms vs 30ms EPS on DELTA 2.',
      'Expansion: DELTA 2 expands to 3040Wh; AC180 is fixed at 1152Wh.',
    ],
    chooseAIf: [
      'You want maximum standalone runtime in a stationary closet/kitchen backup unit.',
      'You value 20ms UPS transfer and a built-in 15W top wireless phone charger.',
      'You prefer quieter cooling under moderate 500–800W loads.',
    ],
    chooseBIf: [
      'You carry the unit for camping or tailgating (8.3 lbs lighter).',
      'You want the option to triple capacity to 3040Wh later.',
      'You need six AC outlets and two 100W USB-C ports (AC180 has four AC, one USB-C).',
    ],
    whoShouldSkipBoth:
      'Skip both if you want 600W solar input and 58-minute 0–100% AC charging in a 28 lb package—the Anker SOLIX C1000 splits the difference cleanly.',
    specRows: [
      { metric: 'Battery Capacity', aValue: '1152 Wh LiFePO4', bValue: '1024 Wh LiFePO4', winner: 'a' },
      { metric: 'Continuous / Surge AC', aValue: '1800 W / 2700 W', bValue: '1800 W / 2700 W', winner: 'tie' },
      { metric: 'UPS Switchover', aValue: '20 ms', bValue: '30 ms EPS', winner: 'a' },
      { metric: 'Battery Cycles', aValue: '3500 cycles', bValue: '3000 cycles', winner: 'a' },
      { metric: 'Expansion Support', aValue: 'No', bValue: 'Yes (3040 Wh)', winner: 'b' },
      { metric: '100W USB-C Ports', aValue: '1× 100W', bValue: '2× 100W', winner: 'b' },
      { metric: 'Weight', aValue: '35.3 lbs', bValue: '27.0 lbs', winner: 'b' },
    ],
  },
  {
    slug: 'anker-solix-f2000-vs-bluetti-ac200l',
    title: 'Anker SOLIX F2000 vs Bluetti AC200L — 2 kWh Verdict',
    shortTitle: 'Anker F2000 vs Bluetti AC200L',
    description: 'Compare Anker SOLIX F2000 (wheeled, GaN, 3× 100W USB-C) vs Bluetti AC200L (145V 1200W solar, 2400W AC turbo, 3600W surge).',
    stationASlug: 'anker-solix-f2000',
    stationBSlug: 'bluetti-ac200l',
    winnerSlug: 'bluetti-ac200l',
    winnerHeadline: 'Bluetti AC200L wins for 145V RV solar & fast charging; Anker F2000 wins for built-in wheels & usability',
    verdictSummary:
      'Both 2048Wh / 2400W stations feature a 30A TT-30R RV port and 20ms UPS. The Bluetti AC200L wins on electrical specs with 145V / 1200W solar input, 3600W surge, 45-minute 0–80% AC charging, and 8192Wh expansion. The Anker SOLIX F2000 wins on physical ergonomics with built-in wheels and a telescoping suitcase handle.',
    presetLoadQuery: '?loads=fridge,sump,starlink&hours=12',
    presetLabel: 'Test 2 kWh Fridge + Sump Load',
    keyDifferences: [
      'Mobility: Anker F2000 rolls like luggage; Bluetti AC200L is 62.4 lbs of dead-lift carry weight.',
      'Solar Controller: AC200L accepts 145V / 1200W for series rooftop arrays; F2000 caps at 60V / 1000W.',
      'Surge Rating: AC200L handles 3600W Power Lifting vs 2800W surge on F2000.',
      'AC Recharge Speed: AC200L draws 2400W AC (0–80% in 45 min) vs 1440W on F2000 (~1.4h to 80%).',
    ],
    chooseAIf: [
      'You need to roll a 65+ lb power station from a garage to the kitchen without straining your back.',
      'You use standard 12V/48V foldable solar panels under 60V.',
      'You want three 100W USB-C ports and dual 12V car outlets.',
    ],
    chooseBIf: [
      'You have rigid RV roof solar panels wired in series above 60V.',
      'You want 45-minute rapid AC recovery between rolling blackouts.',
      'You plan to expand storage up to 8192Wh with B300K batteries.',
    ],
    whoShouldSkipBoth:
      'Skip both if you want to carry a 2 kWh unit up stairs solo—the 50.7 lb EcoFlow DELTA 2 Max is 12–16 lbs lighter.',
    specRows: [
      { metric: 'Battery Capacity', aValue: '2048 Wh LiFePO4', bValue: '2048 Wh LiFePO4', winner: 'tie' },
      { metric: 'Continuous / Surge AC', aValue: '2400 W / 2800 W', bValue: '2400 W / 3600 W', winner: 'b' },
      { metric: 'Solar Input & Voltage', aValue: '1000 W (60V max)', bValue: '1200 W (145V max)', winner: 'b' },
      { metric: '0–80% AC Recharge', aValue: '~84 min', bValue: '45 min', winner: 'b' },
      { metric: 'Built-In Wheels', aValue: 'Yes (Suitcase Handle)', bValue: 'No (Carry Handles)', winner: 'a' },
      { metric: 'Max Expansion', aValue: '4096 Wh', bValue: '8192 Wh', winner: 'b' },
      { metric: 'Weight', aValue: '67.2 lbs', bValue: '62.4 lbs', winner: 'b' },
    ],
  },
  {
    slug: 'ecoflow-delta-2-max-vs-bluetti-ac200l',
    title: 'EcoFlow DELTA 2 Max vs Bluetti AC200L — 2 kWh Match',
    shortTitle: 'EcoFlow D2 Max vs Bluetti AC200L',
    description: 'Head-to-head 2048Wh comparison: EcoFlow DELTA 2 Max (50.7 lbs, 4800W surge) vs Bluetti AC200L (30A TT-30, 145V solar, 20ms UPS).',
    stationASlug: 'ecoflow-delta-2-max',
    stationBSlug: 'bluetti-ac200l',
    winnerSlug: 'ecoflow-delta-2-max',
    winnerHeadline: 'EcoFlow DELTA 2 Max wins for portability & 4800W surge; Bluetti AC200L wins for RVs & 145V solar',
    verdictSummary:
      'This 2048Wh match splits cleanly by use case. The EcoFlow DELTA 2 Max is 11.7 lbs lighter (50.7 vs 62.4 lbs) with 4800W surge and dual independent 500W solar ports. The Bluetti AC200L is the dedicated RV/van powerhouse with a 30A TT-30R outlet, 145V solar input, 48V DC port, and faster 20ms UPS.',
    presetLoadQuery: '?loads=fridge,sump,starlink&hours=12',
    presetLabel: 'Compare 2 kWh Sump + Fridge',
    keyDifferences: [
      'Portability: DELTA 2 Max weighs 50.7 lbs vs 62.4 lbs on AC200L.',
      'Surge Muscle: DELTA 2 Max surges to 4800W vs 3600W on AC200L.',
      'RV Integration: AC200L includes a 30A TT-30R port and 48V DC port; DELTA 2 Max has standard 20A AC ports only.',
      'Solar Topology: DELTA 2 Max uses dual 60V ports (1000W); AC200L uses a single 145V high-voltage port (1200W).',
    ],
    chooseAIf: [
      'You need to lift your 2 kWh power station into a vehicle or up stairs solo.',
      'You start heavy inductive motors (sump pump + fridge) requiring 4800W surge.',
      'You use two portable foldable solar panels placed in different sunny spots.',
    ],
    chooseBIf: [
      'You plug directly into a 30A RV shore power cord via NEMA TT-30R.',
      'You wire rigid rooftop solar panels in series (up to 145V VOC).',
      'You need 20ms UPS transfer instead of 30ms EPS.',
    ],
    whoShouldSkipBoth:
      'Skip both if you want built-in rolling wheels for effortless garage-to-kitchen transport—the Anker SOLIX F2000 rolls on heavy-duty casters.',
    specRows: [
      { metric: 'Battery Capacity', aValue: '2048 Wh LiFePO4', bValue: '2048 Wh LiFePO4', winner: 'tie' },
      { metric: 'Continuous / Surge AC', aValue: '2400 W / 4800 W', bValue: '2400 W / 3600 W', winner: 'a' },
      { metric: '30A TT-30R RV Port', aValue: 'No', bValue: 'Yes', winner: 'b' },
      { metric: 'Solar Input', aValue: '1000 W (2× 60V)', bValue: '1200 W (145V)', winner: 'b' },
      { metric: 'UPS Switchover', aValue: '30 ms EPS', bValue: '20 ms UPS', winner: 'b' },
      { metric: 'Max Expansion', aValue: '6144 Wh', bValue: '8192 Wh', winner: 'b' },
      { metric: 'Weight', aValue: '50.7 lbs', bValue: '62.4 lbs', winner: 'a' },
    ],
  },
  {
    slug: 'anker-solix-f3800-vs-bluetti-apex-300',
    title: 'Anker SOLIX F3800 vs Bluetti Apex 300 — 240V Verdict',
    shortTitle: 'Anker F3800 vs Bluetti Apex 300',
    description: '240V split-phase showdown: Anker SOLIX F3800 (3840Wh, 6000W cont, wheels) vs Bluetti Apex 300 (2764Wh, 6000 cycles, 83.8 lbs).',
    stationASlug: 'anker-solix-f3800',
    stationBSlug: 'bluetti-apex-300',
    winnerSlug: 'anker-solix-f3800',
    winnerHeadline: 'Anker F3800 wins on 6000W output & base Wh; Bluetti Apex 300 wins on 6000 cycles & 83.8 lb weight',
    verdictSummary:
      'Both units deliver native 120V/240V split-phase power with a NEMA 14-50 outlet. The Anker SOLIX F3800 brings 39% more base capacity (3840Wh vs 2764Wh), 6000W continuous output (vs 3840W), built-in wheels, and USB-C ports. The Bluetti Apex 300 slashes 48.5 lbs of weight, doubles cell longevity to 6000 cycles, and cuts AC idle tare down to ~20W.',
    presetLoadQuery: '?loads=fridge,sump,heater&hours=12',
    presetLabel: 'Compare 240V Heavy Load',
    keyDifferences: [
      'Continuous 240V Power: Anker F3800 outputs 6000W vs 3840W on Apex 300.',
      'Weight & Handling: Apex 300 is 83.8 lbs (no wheels); F3800 is 132.3 lbs (integrated suitcase wheels).',
      'Cell Longevity & Idle Draw: Apex 300 uses 6000-cycle cells with ~20W AC idle tare vs 3000 cycles / ~55W tare on F3800.',
      'USB/DC Ports: F3800 includes three 100W USB-C ports onboard; Apex 300 requires the optional Hub D1 for USB/DC.',
    ],
    chooseAIf: [
      'You need 6000W continuous 240V power for well pumps, clothes dryers, or 240V EV charging.',
      'You want 3.84 kWh base capacity and onboard USB-C ports with zero extra hubs.',
      'You want built-in wheels to roll the station to your outdoor transfer inlet.',
    ],
    chooseBIf: [
      'You cycle your battery daily on solar and want 6000-cycle longevity.',
      'You want lower ~20W AC standby consumption for light overnight loads.',
      'You want a compact 83.8 lb 240V inverter you can stack with B300K batteries.',
    ],
    whoShouldSkipBoth:
      'Skip both if you have zero 240V circuits to back up—a 2 kWh 120V station like the Anker F2000 or EcoFlow DELTA 2 Max covers refrigerators, sump pumps, and Starlink at half the price.',
    specRows: [
      { metric: 'Base Capacity', aValue: '3840 Wh LiFePO4', bValue: '2764 Wh LiFePO4', winner: 'a' },
      { metric: '240V Continuous / Surge', aValue: '6000 W / 9000 W', bValue: '3840 W / 7680 W', winner: 'a' },
      { metric: 'Battery Cycles', aValue: '3000 cycles', bValue: '6000 cycles', winner: 'b' },
      { metric: 'UPS Switchover', aValue: '20 ms', bValue: '10 ms', winner: 'b' },
      { metric: 'AC Standby Idle Tare', aValue: '~55 W', bValue: '~20 W', winner: 'b' },
      { metric: 'Built-In Wheels & USB-C', aValue: 'Yes (Both)', bValue: 'Optional Hub/Cart', winner: 'a' },
      { metric: 'Weight', aValue: '132.3 lbs', bValue: '83.8 lbs', winner: 'b' },
    ],
  },
];

export function getComparisonBySlug(slug: string): StationComparison | undefined {
  return COMPARISONS.find((c) => c.slug === slug);
}
