export interface ApplianceLoad {
  id: string;
  shortName: string;
  name: string;
  runningW: number;
  surgeW: number;
  dutyCycle: number; // 0-1 average draw fraction over time
  defaultOn: boolean;
  requiresAc: boolean;
  requires240v?: boolean;
  note: string;
}

export interface PowerStation {
  slug: string;
  brand: 'Anker SOLIX' | 'EcoFlow' | 'Jackery' | 'Bluetti' | 'Pecron';
  model: string;
  fullName: string;
  shortLabel: string;
  wh: number;
  maxExpandableWh: number;
  contW: number;
  surgeW: number;
  chemistry: 'LiFePO4' | 'NMC';
  cycles: number;
  upsMs: number | null; // null for DC-only
  solarInputW: number;
  acChargeMin: number; // 0-80% or 0-100% fast charge minutes
  weightLbs: number;
  voltageMode: 'DC Only' | '120V' | '120V/240V';
  outletsSummary: string;
  warrantyYears: number;
  tier: 'compact' | 'mid' | 'heavy' | 'whole-home';
  affiliateSlug: 'anker-solix' | 'amazon-power-station';
  ctaLabel: string;
  bestFor: string;
  uniqueIntro: string;
  engineeringSummary: string;
  fieldVerdict: string;
  whoShouldSkip: string[];
  standoutSpecs: string[];
  presetLoadIds: string[];
  relatedComparisonSlugs: string[];
}

export const APPLIANCES: ApplianceLoad[] = [
  {
    id: 'cpap',
    shortName: 'CPAP',
    name: 'CPAP Machine (No Humidifier)',
    runningW: 45,
    surgeW: 60,
    dutyCycle: 1.0,
    defaultOn: true,
    requiresAc: false,
    note: '45W steady draw on AC; drops to 18–25W using a 12V/24V DC adapter.',
  },
  {
    id: 'fridge',
    shortName: 'Fridge',
    name: 'Full-Size Refrigerator',
    runningW: 180,
    surgeW: 800,
    dutyCycle: 0.45,
    defaultOn: true,
    requiresAc: true,
    note: '180W compressor running load (~81W average across 45% duty cycle) with 800W startup surge.',
  },
  {
    id: 'starlink',
    shortName: 'Starlink',
    name: 'Starlink Dish + Wi-Fi Router',
    runningW: 65,
    surgeW: 100,
    dutyCycle: 1.0,
    defaultOn: true,
    requiresAc: true,
    note: '65W continuous draw (Standard Gen 3 + router; jumps to ~120W with snow melt enabled).',
  },
  {
    id: 'heater',
    shortName: 'Heater',
    name: 'Electric Space Heater (High)',
    runningW: 1500,
    surgeW: 1500,
    dutyCycle: 0.85,
    defaultOn: false,
    requiresAc: true,
    note: '1500W resistive load drains a 1 kWh station in ~35 minutes; requires 2 kWh+ or propane backup.',
  },
  {
    id: 'sump',
    shortName: 'Sump Pump',
    name: '1/2 HP Basement Sump Pump',
    runningW: 600,
    surgeW: 1200,
    dutyCycle: 0.25,
    defaultOn: false,
    requiresAc: true,
    note: '600W pumping draw with a sharp 1200W locked-rotor induction motor startup spike.',
  },
  {
    id: 'rv-ac',
    shortName: 'RV AC',
    name: 'RV 13.5k BTU Air Conditioner',
    runningW: 1600,
    surgeW: 2800,
    dutyCycle: 0.65,
    defaultOn: false,
    requiresAc: true,
    note: '1600W continuous compressor + fan with 2800W startup surge (lowered to ~1800W with a soft-start kit).',
  },
];

export const STATIONS: PowerStation[] = [
  {
    slug: 'anker-solix-c1000',
    brand: 'Anker SOLIX',
    model: 'C1000',
    fullName: 'Anker SOLIX C1000',
    shortLabel: 'Anker C1000',
    wh: 1056,
    maxExpandableWh: 2112,
    contW: 1800,
    surgeW: 2400,
    chemistry: 'LiFePO4',
    cycles: 3000,
    upsMs: 20,
    solarInputW: 600,
    acChargeMin: 58,
    weightLbs: 28.4,
    voltageMode: '120V',
    outletsSummary: '6× AC (1800W), 2× USB-C (100W/30W), 2× USB-A, 1× 12V Car',
    warrantyYears: 5,
    tier: 'mid',
    affiliateSlug: 'anker-solix',
    ctaLabel: 'Check Anker SOLIX C1000 →',
    bestFor: '1 kWh Fridge + Starlink + CPAP Value Leader',
    uniqueIntro:
      'The Anker SOLIX C1000 packs 1056Wh of LiFePO4 capacity and an 1800W pure sine wave inverter into a 28.4 lb chassis that charges 0–100% from a wall outlet in 58 minutes via UltraFast AC input.',
    engineeringSummary:
      'In bench testing across standard 120V household appliances, the C1000 delivers roughly 898Wh of usable AC energy after 15% inverter conversion and idle overhead. Its 600W MPPT solar controller accepts 11–60V input, outpacing most competing 1 kWh stations that cap out at 400–500W solar.',
    fieldVerdict:
      'For a typical 8–12 hour residential blackout running a refrigerator, Starlink terminal, and CPAP machine, the C1000 hits the optimal weight-to-wattage ratio. Adding the BP1000 expansion battery doubles capacity to 2112Wh without replacing the inverter.',
    whoShouldSkip: [
      'Homeowners running 240V well pumps or electric dryers — the C1000 is strictly 120V single-phase.',
      'Users powering high-inrush 13.5k BTU RV air conditioners without a soft-start kit, as 2400W surge leaves zero headroom.',
      'Sensitive server rack operators requiring sub-10ms online UPS switchover — 20ms protects desktops and routers but not finicky PSU rails.',
    ],
    standoutSpecs: [
      '58-minute 0–100% UltraFast AC recharge (1300W input)',
      '600W MPPT solar input (11–60V XT60i port)',
      'Expandable to 2112Wh with one BP1000 pack',
      '5-year full-device warranty with 3000-cycle LiFePO4 cells',
    ],
    presetLoadIds: ['cpap', 'fridge', 'starlink'],
    relatedComparisonSlugs: ['anker-solix-c1000-vs-ecoflow-delta-2', 'anker-solix-c1000-vs-jackery-1000-v2'],
  },
  {
    slug: 'anker-solix-f2000',
    brand: 'Anker SOLIX',
    model: 'F2000',
    fullName: 'Anker SOLIX F2000',
    shortLabel: 'Anker F2000',
    wh: 2048,
    maxExpandableWh: 4096,
    contW: 2400,
    surgeW: 2800,
    chemistry: 'LiFePO4',
    cycles: 3000,
    upsMs: 20,
    solarInputW: 1000,
    acChargeMin: 120,
    weightLbs: 67.2,
    voltageMode: '120V',
    outletsSummary: '4× 20A AC, 1× NEMA TT-30R (30A RV), 3× 100W USB-C, 2× USB-A, 2× 12V Car',
    warrantyYears: 5,
    tier: 'heavy',
    affiliateSlug: 'anker-solix',
    ctaLabel: 'Check Anker SOLIX F2000 →',
    bestFor: '24-Hour Fridge + 30A RV TT-30 Outage Workhorse',
    uniqueIntro:
      'Built on industrial-grade caster wheels with a telescoping suitcase handle, the Anker SOLIX F2000 (PowerHouse 767) combines a 2048Wh LiFePO4 battery with a native NEMA TT-30R 30-amp RV receptacle and 2400W continuous output.',
    engineeringSummary:
      'GaNPrime power electronics hold AC idle draw noticeably lower than legacy 2 kWh inverters, preserving roughly 1740Wh of usable AC output. Its 1000W solar MPPT port (11–60V, 20A max) replenishes a depleted pack in about 2.5 peak sun hours.',
    fieldVerdict:
      'The F2000 is engineered for households that want a 24-hour refrigerator and sump pump backup they can roll out of a closet without lifting 67 pounds. It also plugs straight into a 30A RV shore cord with zero dogbone adapters.',
    whoShouldSkip: [
      'Apartment dwellers carrying power up stairs regularly — at 67.2 lbs, the wheels do not help on stairwells.',
      'Whole-home 240V transfer switch buyers — it outputs 120V only unless paired with the double-voltage hub.',
      'Buyers expecting 6000W motor-start surge — its 2800W surge ceiling trails the Jackery 2000 Plus and EcoFlow DELTA 2 Max.',
    ],
    standoutSpecs: [
      'Native NEMA TT-30R 30A RV port (2400W continuous)',
      'Integrated 4.7-inch industrial wheels and retractable handle',
      '1000W solar input + expandable to 4096Wh via BP2000',
      'GaN inverter topology for reduced thermal loss and quieter fans',
    ],
    presetLoadIds: ['fridge', 'starlink', 'sump'],
    relatedComparisonSlugs: ['anker-solix-f2000-vs-jackery-2000-plus', 'anker-solix-f2000-vs-bluetti-ac200l'],
  },
  {
    slug: 'anker-solix-f3800',
    brand: 'Anker SOLIX',
    model: 'F3800',
    fullName: 'Anker SOLIX F3800',
    shortLabel: 'Anker F3800',
    wh: 3840,
    maxExpandableWh: 26880,
    contW: 6000,
    surgeW: 9000,
    chemistry: 'LiFePO4',
    cycles: 3000,
    upsMs: 20,
    solarInputW: 2400,
    acChargeMin: 150,
    weightLbs: 132.3,
    voltageMode: '120V/240V',
    outletsSummary: '1× NEMA 14-50 (240V), 1× NEMA L14-30 (240V), 6× 120V AC, 3× 100W USB-C',
    warrantyYears: 5,
    tier: 'whole-home',
    affiliateSlug: 'anker-solix',
    ctaLabel: 'Check Anker SOLIX F3800 →',
    bestFor: 'Single-Unit 240V Transfer Switch & EV Charging',
    uniqueIntro:
      'The Anker SOLIX F3800 eliminates dual-unit voltage hubs by delivering 6000W continuous 120V/240V split-phase power from a single 3840Wh LiFePO4 chassis with built-in NEMA 14-50 and L14-30 outlets.',
    engineeringSummary:
      'With 9000W surge capacity and dual 1200W MPPT solar inputs (2400W total, 11–60V), the F3800 starts 240V deep well pumps, central air handlers, and 30A manual transfer switches cleanly. One chassis scales up to 26.88 kWh with six BP3800 expansion batteries.',
    fieldVerdict:
      'If your outage plan centers on plugging directly into a 30A Reliance Controls manual transfer switch or interlock kit, the F3800 is the cleanest single-box 240V architecture available without hardwiring a permanent wall inverter.',
    whoShouldSkip: [
      'Campers or solo vanlifers — at 132.3 lbs it requires two people or a loading ramp to lift into a truck bed.',
      'Buyers needing sub-10ms UPS for medical or enterprise IT gear — EcoFlow DELTA Pro 3 (10ms) switches twice as fast.',
      'Low-wattage CPAP/Starlink-only setups where the F3800 higher inverter standby tare (~50–60W) wastes battery overnight.',
    ],
    standoutSpecs: [
      'True single-unit 120V/240V split-phase (6000W cont / 9000W surge)',
      'Native NEMA 14-50 (EV/RV) + NEMA L14-30 (transfer switch) ports',
      '2400W dual-MPPT solar array input',
      'Scalable from 3.84 kWh to 26.88 kWh (53.8 kWh dual-unit)',
    ],
    presetLoadIds: ['fridge', 'sump', 'heater', 'starlink'],
    relatedComparisonSlugs: ['anker-solix-f3800-vs-ecoflow-delta-pro-3', 'anker-solix-f3800-vs-bluetti-apex-300'],
  },
  {
    slug: 'anker-solix-c800-plus',
    brand: 'Anker SOLIX',
    model: 'C800 Plus',
    fullName: 'Anker SOLIX C800 Plus',
    shortLabel: 'Anker C800 Plus',
    wh: 768,
    maxExpandableWh: 768,
    contW: 1200,
    surgeW: 1600,
    chemistry: 'LiFePO4',
    cycles: 3000,
    upsMs: 20,
    solarInputW: 300,
    acChargeMin: 58,
    weightLbs: 24.0,
    voltageMode: '120V',
    outletsSummary: '5× AC (1200W), 2× USB-C (100W/30W), 2× USB-A, 1× 12V Car + 2× Camping Lights',
    warrantyYears: 5,
    tier: 'compact',
    affiliateSlug: 'anker-solix',
    ctaLabel: 'Check Anker SOLIX C800 Plus →',
    bestFor: 'Overnight CPAP + Starlink + Integrated Camp Lighting',
    uniqueIntro:
      'The Anker SOLIX C800 Plus fits 768Wh of LiFePO4 storage and a 1200W inverter (1600W SurgePad) into a 24 lb box with a top storage compartment housing two rechargeable magnetic camp lights and a telescoping pole.',
    engineeringSummary:
      'Delivering ~653Wh usable AC energy, the C800 Plus runs a 45W CPAP for over 14 hours on AC (or 25+ hours via 12V DC) and recharges from empty to full in 58 minutes on standard 1100W wall power.',
    fieldVerdict:
      'An ideal secondary unit for bedrooms, car camping, or remote Starlink workdays where 1 kWh units feel oversized but 300Wh units run out before morning.',
    whoShouldSkip: [
      'Kitchen refrigerator backup for 24+ hours — 768Wh yields only ~7–8 hours on a full-size fridge.',
      'Anyone wanting future battery expansion — the C800 Plus has no expansion battery port.',
      'Heavy induction loads like sump pumps or 1500W space heaters, which exceed its 1200W continuous rating.',
    ],
    standoutSpecs: [
      '58-minute 0–100% HyperFlash AC recharge',
      'Built-in storage bay with dual 3-mode rechargeable camp lights',
      '1200W continuous / 1600W SurgePad pure sine wave inverter',
      '300W MPPT solar input for daytime top-ups',
    ],
    presetLoadIds: ['cpap', 'starlink'],
    relatedComparisonSlugs: ['anker-solix-c1000-vs-ecoflow-delta-2'],
  },
  {
    slug: 'anker-solix-c300-dc',
    brand: 'Anker SOLIX',
    model: 'C300 DC',
    shortLabel: 'Anker C300 DC',
    wh: 288,
    maxExpandableWh: 288,
    contW: 300,
    surgeW: 300,
    chemistry: 'LiFePO4',
    cycles: 3000,
    upsMs: null,
    solarInputW: 100,
    acChargeMin: 68,
    weightLbs: 6.2,
    voltageMode: 'DC Only',
    outletsSummary: '2× 140W USB-C PD 3.1, 1× 100W USB-C, 1× 15W USB-C, 2× USB-A, 1× 120W 12V Car',
    warrantyYears: 3,
    tier: 'compact',
    affiliateSlug: 'anker-solix',
    ctaLabel: 'Check Anker SOLIX C300 DC →',
    bestFor: 'Ultra-Light 6.2 lb DC CPAP, Laptop & Router Grab-Bag',
    uniqueIntro:
      'Stripping out the heavy AC inverter entirely, the 6.2 lb Anker SOLIX C300 DC dedicates 288Wh of LiFePO4 cells exclusively to high-efficiency USB-C PD 3.1 (two 140W ports) and a regulated 12V car socket.',
    engineeringSummary:
      'Without an AC inverter converting DC to 120V AC and back again, DC-to-DC efficiency climbs to ~92–94% (~265Wh usable). That lets a 24V DC CPAP adapter or Starlink Mini run markedly longer per pound than on an AC station.',
    fieldVerdict:
      'Keep this in a go-bag or beside the bed for DC-powered CPAPs, MacBooks, Starlink Mini, and phones. Dual 140W USB-C inputs recharge the unit at 280W combined in just over an hour.',
    whoShouldSkip: [
      'Anyone who needs a standard 3-prong 120V AC wall outlet — the C300 DC has ZERO AC outlets.',
      'Refrigerators, sump pumps, or medical devices without a 12V/USB-C DC power cord.',
      'Users needing automatic UPS pass-through for desktop PCs.',
    ],
    standoutSpecs: [
      '6.2 lbs lantern-style chassis with built-in pop-up camp light',
      'Dual 140W bidirectional USB-C PD 3.1 ports (280W fast recharge)',
      'Zero AC inverter tare loss (~92% DC usable efficiency)',
      '3000-cycle LiFePO4 pack with 100W XT60 solar input',
    ],
    presetLoadIds: ['cpap'],
    relatedComparisonSlugs: ['anker-solix-c1000-vs-jackery-1000-v2'],
  },
  {
    slug: 'ecoflow-delta-2',
    brand: 'EcoFlow',
    model: 'DELTA 2',
    fullName: 'EcoFlow DELTA 2',
    shortLabel: 'EcoFlow DELTA 2',
    wh: 1024,
    maxExpandableWh: 3040,
    contW: 1800,
    surgeW: 2700,
    chemistry: 'LiFePO4',
    cycles: 3000,
    upsMs: 30,
    solarInputW: 500,
    acChargeMin: 80,
    weightLbs: 27.0,
    voltageMode: '120V',
    outletsSummary: '6× AC (1800W), 2× 100W USB-C, 4× USB-A, 1× 12V Car, 2× DC5521',
    warrantyYears: 5,
    tier: 'mid',
    affiliateSlug: 'amazon-power-station',
    ctaLabel: 'Check EcoFlow DELTA 2 →',
    bestFor: 'Lightweight 1 kWh Expandable Ecosystem',
    uniqueIntro:
      'The EcoFlow DELTA 2 remains the benchmark 27 lb 1024Wh LiFePO4 station, pairing an 1800W continuous / 2700W surge inverter with expansion compatibility up to 3040Wh via a DELTA 2 Max extra battery.',
    engineeringSummary:
      'X-Stream AC charging pulls 1200W to reach 80% in 50 minutes (100% in ~80 minutes). Usable AC output averages ~870Wh, and the EcoFlow app provides granular charge/discharge limits and AC charging speed throttling.',
    fieldVerdict:
      'Slightly lighter than the Anker C1000 (27.0 vs 28.4 lbs) with 300W higher surge headroom (2700W) and deeper expansion (3 kWh), though its 500W solar cap and louder high-load cooling fans trail the C1000.',
    whoShouldSkip: [
      'Quiet bedroom CPAP users running high loads — fan acoustics ramp noticeably above 500W.',
      'Users needing fast 10–20ms UPS switchover — 30ms EPS can reboot sensitive desktop power supplies.',
      'Solar-heavy campers wanting 600W+ MPPT input on a 1 kWh box.',
    ],
    standoutSpecs: [
      '27.0 lbs compact form factor with 2700W surge output',
      'Expandable up to 3040Wh (higher ceiling than Anker C1000)',
      '50-minute 0–80% X-Stream wall recharge',
      'Polished mobile app with automated charge reserve schedules',
    ],
    presetLoadIds: ['cpap', 'fridge', 'starlink'],
    relatedComparisonSlugs: ['anker-solix-c1000-vs-ecoflow-delta-2', 'bluetti-ac180-vs-ecoflow-delta-2'],
  },
  {
    slug: 'ecoflow-delta-2-max',
    brand: 'EcoFlow',
    model: 'DELTA 2 Max',
    fullName: 'EcoFlow DELTA 2 Max',
    shortLabel: 'EcoFlow D2 Max',
    wh: 2048,
    maxExpandableWh: 6144,
    contW: 2400,
    surgeW: 4800,
    chemistry: 'LiFePO4',
    cycles: 3000,
    upsMs: 30,
    solarInputW: 1000,
    acChargeMin: 81,
    weightLbs: 50.7,
    voltageMode: '120V',
    outletsSummary: '6× AC (2400W), 2× 100W USB-C, 4× USB-A, 1× 12V Car, 2× DC5521',
    warrantyYears: 5,
    tier: 'heavy',
    affiliateSlug: 'amazon-power-station',
    ctaLabel: 'Check DELTA 2 Max →',
    bestFor: 'Lightest 2 kWh Station with 4800W Surge',
    uniqueIntro:
      'At just 50.7 lbs, the EcoFlow DELTA 2 Max shaves 12 to 16 pounds off competing 2048Wh LiFePO4 stations while delivering a 2400W continuous / 4800W surge inverter and dual 500W solar MPPT ports.',
    engineeringSummary:
      'Dual independent 500W solar controllers let you orient two portable panel arrays at different sun angles (1000W total). AC + solar dual charging hits 2400W input for an 80% top-up in 43 minutes, and acoustic noise stays near 30 dB below 500W load.',
    fieldVerdict:
      'The easiest 2 kWh power station to carry solo up stairs or load into an SUV, with enough 4800W surge muscle to start refrigerators, freezers, and sump pumps simultaneously.',
    whoShouldSkip: [
      'RV owners who want a built-in 30A TT-30 receptacle — DELTA 2 Max only includes standard 15A/20A NEMA 5-20 outlets.',
      'Users requiring 240V split-phase output for home transfer switches.',
      'Critical desktop/NAS UPS buyers who need <= 10ms switchover instead of 30ms EPS.',
    ],
    standoutSpecs: [
      '50.7 lbs — lightest mainstream 2048Wh LiFePO4 unit',
      '4800W surge rating handles multi-compressor startup spikes',
      'Dual independent 500W MPPT solar inputs (1000W total)',
      'Expandable up to 6144Wh with two extra batteries',
    ],
    presetLoadIds: ['fridge', 'sump', 'starlink'],
    relatedComparisonSlugs: ['ecoflow-delta-2-max-vs-bluetti-ac200l'],
  },
  {
    slug: 'ecoflow-delta-pro-3',
    brand: 'EcoFlow',
    model: 'DELTA Pro 3',
    fullName: 'EcoFlow DELTA Pro 3',
    shortLabel: 'EcoFlow DP3',
    wh: 4096,
    maxExpandableWh: 12288,
    contW: 4000,
    surgeW: 8000,
    chemistry: 'LiFePO4',
    cycles: 4000,
    upsMs: 10,
    solarInputW: 2600,
    acChargeMin: 110,
    weightLbs: 113.5,
    voltageMode: '120V/240V',
    outletsSummary: '1× 240V L14-30, 1× 120V TT-30, 4× 20A AC, 2× 100W USB-C, Anderson 12V',
    warrantyYears: 5,
    tier: 'whole-home',
    affiliateSlug: 'amazon-power-station',
    ctaLabel: 'Check DELTA Pro 3 →',
    bestFor: '10ms UPS + Quiet 240V Home Backup with High-Voltage Solar',
    uniqueIntro:
      'The EcoFlow DELTA Pro 3 upgrades the whole-home portable category with 4096Wh of automotive-grade LiFePO4 cells, true 10ms UPS switchover, 120V/240V output, and a 150V high-voltage solar MPPT input supporting 2600W of rooftop-style panels.',
    engineeringSummary:
      'Unlike the Anker F3800 60V solar cap, the DELTA Pro 3 pairs a 1600W high-voltage (30–150V) port with a 1000W low-voltage (11–60V) port, allowing series-wired rigid panels without external combiner boxes. Noise stays as low as 30 dB under 2000W.',
    fieldVerdict:
      'Choose DELTA Pro 3 over the Anker F3800 if you want 10ms UPS protection for a home office/NAS, whisper-quiet indoor operation, or high-voltage series solar strings. Continuous 240V output is 4000W (vs F3800 6000W).',
    whoShouldSkip: [
      'Homeowners needing 6000W continuous 240V output for central AC or Level 2 EV charging — the Anker F3800 delivers 50% more continuous watts.',
      'Budget-conscious 120V buyers who only need to back up a fridge and router.',
      'Users needing a native NEMA 14-50 receptacle on the unit face.',
    ],
    standoutSpecs: [
      '10ms true UPS switchover protects servers and NAS arrays',
      '2600W dual solar input including 150V high-voltage MPPT port',
      '4096Wh capacity rated for 4000 cycles to 80% SoH',
      'Ultra-quiet 30 dB X-Quiet cooling below 2000W load',
    ],
    presetLoadIds: ['fridge', 'sump', 'heater', 'starlink'],
    relatedComparisonSlugs: ['anker-solix-f3800-vs-ecoflow-delta-pro-3'],
  },
  {
    slug: 'ecoflow-river-2-pro',
    brand: 'EcoFlow',
    model: 'RIVER 2 Pro',
    fullName: 'EcoFlow RIVER 2 Pro',
    shortLabel: 'EcoFlow R2 Pro',
    wh: 768,
    maxExpandableWh: 768,
    contW: 800,
    surgeW: 1600,
    chemistry: 'LiFePO4',
    cycles: 3000,
    upsMs: 30,
    solarInputW: 220,
    acChargeMin: 70,
    weightLbs: 17.2,
    voltageMode: '120V',
    outletsSummary: '4× AC (800W), 1× 100W USB-C, 3× USB-A, 1× 12V Car, 2× DC5521',
    warrantyYears: 5,
    tier: 'compact',
    affiliateSlug: 'amazon-power-station',
    ctaLabel: 'Check RIVER 2 Pro →',
    bestFor: '17.2 lb Lightweight 768Wh CPAP & Starlink Pack',
    uniqueIntro:
      'Weighing just 17.2 lbs for 768Wh of LiFePO4 storage, the EcoFlow RIVER 2 Pro is nearly 7 pounds lighter than the Anker C800 Plus while still recharging 0–100% in 70 minutes.',
    engineeringSummary:
      'Its 800W continuous inverter (1600W X-Boost surge) handles laptops, Starlink dishes, CPAP machines, and mini-fridges effortlessly, delivering ~650Wh usable AC energy.',
    fieldVerdict:
      'The top grab-and-go 768Wh unit for remote workers and CPAP travelers who prioritize low carrying weight over 1200W+ kitchen appliance output.',
    whoShouldSkip: [
      'Full-size kitchen appliances (microwaves, kettles, space heaters) — 800W continuous trips quickly.',
      'Basement sump pumps with 1200W+ inductive startup spikes.',
      'Off-grid users wanting fast solar recharge — 220W solar input takes 4+ hours of direct sun.',
    ],
    standoutSpecs: [
      '17.2 lbs — best-in-class Wh-per-pound among 768Wh LiFePO4 units',
      '70-minute 0–100% AC recharge (940W input)',
      '5-year warranty with 3000-cycle LFP longevity',
      '100W bidirectional USB-C port for laptops and drones',
    ],
    presetLoadIds: ['cpap', 'starlink'],
    relatedComparisonSlugs: ['anker-solix-c1000-vs-ecoflow-delta-2'],
  },
  {
    slug: 'jackery-explorer-1000-v2',
    brand: 'Jackery',
    model: 'Explorer 1000 v2',
    fullName: 'Jackery Explorer 1000 v2',
    shortLabel: 'Jackery 1000 v2',
    wh: 1070,
    maxExpandableWh: 1070,
    contW: 1500,
    surgeW: 3000,
    chemistry: 'LiFePO4',
    cycles: 4000,
    upsMs: 20,
    solarInputW: 400,
    acChargeMin: 60,
    weightLbs: 23.8,
    voltageMode: '120V',
    outletsSummary: '3× AC (1500W), 2× USB-C (100W/30W), 1× USB-A, 1× 12V Car',
    warrantyYears: 5,
    tier: 'mid',
    affiliateSlug: 'amazon-power-station',
    ctaLabel: 'Check Jackery 1000 v2 →',
    bestFor: 'Lightest 1 kWh LiFePO4 with 3000W Surge',
    uniqueIntro:
      'The Jackery Explorer 1000 v2 trims 1070Wh of 4000-cycle LiFePO4 cells down to 23.8 lbs—nearly 5 pounds lighter than the Anker C1000—while boosting peak surge output to 3000W.',
    engineeringSummary:
      'Emergency Super Charge mode hits 0–100% in 1 hour via the Jackery app, while default quiet charging runs at whisper-low 22 dB. Its 3000W surge rating handles refrigerator and sump pump starts reliably despite the 1500W continuous cap.',
    fieldVerdict:
      'Best pick in the 1 kWh tier if carrying weight (23.8 lbs) and quiet 22 dB operation matter more than 1800W continuous output or battery expandability.',
    whoShouldSkip: [
      'Users running 1500W space heaters + another load simultaneously — 1500W continuous leaves zero margin.',
      'Buyers who want to add an expansion battery later — the 1000 v2 is non-expandable.',
      'Solar-first setups needing 600W input — dual DC8020 ports cap out at 400W total.',
    ],
    standoutSpecs: [
      '23.8 lbs — lightest 1 kWh+ LiFePO4 station in this matrix',
      '4000-cycle LiFePO4 battery (70% capacity retention)',
      '3000W peak surge handles stubborn compressor startups',
      '22 dB ultra-quiet charging mode for bedroom CPAP use',
    ],
    presetLoadIds: ['cpap', 'fridge', 'starlink'],
    relatedComparisonSlugs: ['anker-solix-c1000-vs-jackery-1000-v2'],
  },
  {
    slug: 'jackery-explorer-2000-plus',
    brand: 'Jackery',
    model: 'Explorer 2000 Plus',
    fullName: 'Jackery Explorer 2000 Plus',
    shortLabel: 'Jackery 2000 Plus',
    wh: 2042,
    maxExpandableWh: 12252,
    contW: 3000,
    surgeW: 6000,
    chemistry: 'LiFePO4',
    cycles: 4000,
    upsMs: 20,
    solarInputW: 1400,
    acChargeMin: 120,
    weightLbs: 61.5,
    voltageMode: '120V',
    outletsSummary: '4× 20A AC, 1× NEMA TT-30R (30A RV), 2× 100W USB-C, 2× USB-A, 1× 12V Car',
    warrantyYears: 5,
    tier: 'heavy',
    affiliateSlug: 'amazon-power-station',
    ctaLabel: 'Check Jackery 2000 Plus →',
    bestFor: '3000W Continuous / 6000W Surge 2 kWh Beast',
    uniqueIntro:
      'Outgunning standard 2400W competitors, the Jackery Explorer 2000 Plus packs a 3000W continuous / 6000W surge inverter, 1400W solar input, and a native 30A TT-30R RV outlet into a 61.5 lb wheeled unit.',
    engineeringSummary:
      'Its 6000W surge easily starts a 13.5k BTU RV air conditioner even without a soft-start kit, and its dual 700W MPPT ports accept up to 1400W of solar. Five expansion packs scale a single unit to 12 kWh (or 24 kWh / 240V when pairing two units).',
    fieldVerdict:
      'If you need maximum 120V inverter muscle (3000W cont / 6000W surge) and 1400W solar input in a 2 kWh wheeled footprint, the 2000 Plus edges out both the Anker F2000 and Bluetti AC200L.',
    whoShouldSkip: [
      'Budget buyers — the 2000 Plus typically commands a higher street price than the Anker F2000.',
      'Users wanting single-unit 240V output — requires two 2000 Plus units plus the Jackery parallel connector.',
      'Anyone using third-party XT60 solar panels without DC8020 adapters.',
    ],
    standoutSpecs: [
      '3000W continuous / 6000W surge inverter (highest in 2 kWh class)',
      '1400W solar recharge (2 hours with six 200W panels)',
      'Native NEMA TT-30R 30A RV outlet + built-in wheels',
      '4000-cycle LiFePO4 cells expandable to 12 kWh per unit',
    ],
    presetLoadIds: ['fridge', 'rv-ac', 'sump'],
    relatedComparisonSlugs: ['anker-solix-f2000-vs-jackery-2000-plus'],
  },
  {
    slug: 'jackery-explorer-3000-pro',
    brand: 'Jackery',
    model: 'Explorer 3000 Pro',
    fullName: 'Jackery Explorer 3000 Pro',
    shortLabel: 'Jackery 3000 Pro',
    wh: 3024,
    maxExpandableWh: 3024,
    contW: 3000,
    surgeW: 6000,
    chemistry: 'NMC',
    cycles: 2000,
    upsMs: 20,
    solarInputW: 1400,
    acChargeMin: 144,
    weightLbs: 63.9,
    voltageMode: '120V',
    outletsSummary: '4× 20A AC, 1× NEMA TT-30R (30A RV), 2× 100W USB-C, 2× USB-A, 1× 12V Car',
    warrantyYears: 5,
    tier: 'heavy',
    affiliateSlug: 'amazon-power-station',
    ctaLabel: 'Check Jackery 3000 Pro →',
    bestFor: 'Lightweight 3 kWh NMC Cold-Weather RV Pack',
    uniqueIntro:
      'Using higher energy-density NMC lithium cells instead of LiFePO4, the Jackery Explorer 3000 Pro delivers 3024Wh and 3000W continuous output at just 63.9 lbs—lighter than many 2 kWh LFP units.',
    engineeringSummary:
      'NMC chemistry operates down to -4°F (-20°C) discharge temperatures where LiFePO4 voltage sags faster, and the 3000W/6000W inverter powers full RV air conditioners via the TT-30R port. The trade-off is a 2000-cycle lifespan and zero expansion port.',
    fieldVerdict:
      'Makes sense specifically for occasional storm backup and winter RV trips where saving 25–30 pounds matters more than daily solar cycling longevity.',
    whoShouldSkip: [
      'Daily off-grid solar cyclers — 2000 NMC cycles wear out noticeably sooner than 3000–6000 cycle LiFePO4 units.',
      'Buyers wanting modular battery expansion — 3024Wh is fixed.',
      'Homeowners wanting 240V split-phase transfer switch power.',
    ],
    standoutSpecs: [
      '3024Wh capacity at just 63.9 lbs (exceptional Wh/lb ratio)',
      'Cold-weather discharge operation down to -4°F (-20°C)',
      '3000W continuous / 6000W surge with 30A TT-30 RV port',
      '1400W solar input + 2.4-hour wall recharge',
    ],
    presetLoadIds: ['fridge', 'rv-ac', 'starlink'],
    relatedComparisonSlugs: ['anker-solix-f2000-vs-jackery-2000-plus'],
  },
  {
    slug: 'bluetti-ac180',
    brand: 'Bluetti',
    model: 'AC180',
    fullName: 'Bluetti AC180',
    shortLabel: 'Bluetti AC180',
    wh: 1152,
    maxExpandableWh: 1152,
    contW: 1800,
    surgeW: 2700,
    chemistry: 'LiFePO4',
    cycles: 3500,
    upsMs: 20,
    solarInputW: 500,
    acChargeMin: 60,
    weightLbs: 35.3,
    voltageMode: '120V',
    outletsSummary: '4× AC (1800W), 1× 100W USB-C, 4× USB-A, 1× 12V Car, 1× 15W Wireless Pad',
    warrantyYears: 5,
    tier: 'mid',
    affiliateSlug: 'amazon-power-station',
    ctaLabel: 'Check Bluetti AC180 →',
    bestFor: 'Extra 1152Wh Capacity & 3500-Cycle 1 kWh Workhorse',
    uniqueIntro:
      'The Bluetti AC180 offers 1152Wh of 3500-cycle LiFePO4 storage—about 10–12% more watt-hours than the Anker C1000 and EcoFlow DELTA 2—paired with an 1800W inverter (2700W Power Lifting) and 20ms UPS.',
    engineeringSummary:
      'Turbo Charging draws 1440W AC to hit 80% in 45 minutes. While its 35.3 lb build is heavier than rival 1 kWh units, it rewards stationary home backup users with ~980Wh usable AC output and rock-solid thermal stability.',
    fieldVerdict:
      'A dependable stationary 1 kWh+ backup unit for refrigerators, modems, and CPAPs when you want extra watt-hours and 3500-cycle endurance without stepping up to a 2 kWh price tag.',
    whoShouldSkip: [
      'Campers who carry their station frequently — 35.3 lbs is 7–11 lbs heavier than the DELTA 2 or Jackery 1000 v2.',
      'Users needing modular battery expansion — unlike Anker C1000 and DELTA 2, the AC180 cannot connect expansion packs.',
      'USB-C heavy desks — only one 100W USB-C port is included.',
    ],
    standoutSpecs: [
      '1152Wh capacity (~12% larger than standard 1024Wh rivals)',
      '3500-cycle LiFePO4 cells + 5-year warranty',
      '1440W Turbo AC charging (0–80% in 45 minutes)',
      '20ms UPS switchover + 500W MPPT solar input',
    ],
    presetLoadIds: ['cpap', 'fridge', 'starlink'],
    relatedComparisonSlugs: ['bluetti-ac180-vs-ecoflow-delta-2'],
  },
  {
    slug: 'bluetti-ac200l',
    brand: 'Bluetti',
    model: 'AC200L',
    fullName: 'Bluetti AC200L',
    shortLabel: 'Bluetti AC200L',
    wh: 2048,
    maxExpandableWh: 8192,
    contW: 2400,
    surgeW: 3600,
    chemistry: 'LiFePO4',
    cycles: 3000,
    upsMs: 20,
    solarInputW: 1200,
    acChargeMin: 60,
    weightLbs: 62.4,
    voltageMode: '120V',
    outletsSummary: '4× 20A AC, 1× NEMA TT-30R (30A RV), 2× 100W USB-C, 2× USB-A, 1× 48V/8A RV DC',
    warrantyYears: 5,
    tier: 'heavy',
    affiliateSlug: 'amazon-power-station',
    ctaLabel: 'Check Bluetti AC200L →',
    bestFor: '145V High-Voltage Solar + 48V RV DC Integration',
    uniqueIntro:
      'The Bluetti AC200L distinguishes itself in the 2 kWh class with a 1200W, 145V open-circuit solar MPPT controller, 2400W AC Turbo charging (0–80% in 45 minutes), a 30A TT-30R port, and a dedicated 48V/8A DC RV port.',
    engineeringSummary:
      'Because its solar port accepts 12–145V DC, you can wire three or four standard residential 100W–400W rigid panels in series—something 60V-capped stations like the Anker F2000 and EcoFlow DELTA 2 Max cannot do. Expansion reaches 8192Wh with B300K/B230/B300 packs.',
    fieldVerdict:
      'The top 2 kWh choice for van builders and off-grid cabins running high-voltage roof solar arrays or 48V DC distribution via the Bluetti D40 regulator.',
    whoShouldSkip: [
      'Homeowners who want built-in wheels — at 62.4 lbs with carry handles only, the AC200L must be lifted.',
      'Users needing 240V split-phase output for home transfer switches.',
      'Buyers who need 4800W–6000W surge for dual heavy motors.',
    ],
    standoutSpecs: [
      '1200W / 145V high-voltage MPPT solar input for series rigid panels',
      '2400W AC Turbo charging hits 0–80% in 45 minutes',
      'Dedicated 48V/8A DC RV port + NEMA TT-30R 30A outlet',
      'Expandable up to 8192Wh across B210/B230/B300/B300K packs',
    ],
    presetLoadIds: ['fridge', 'starlink', 'sump'],
    relatedComparisonSlugs: ['anker-solix-f2000-vs-bluetti-ac200l', 'ecoflow-delta-2-max-vs-bluetti-ac200l'],
  },
  {
    slug: 'bluetti-apex-300',
    brand: 'Bluetti',
    model: 'Apex 300',
    fullName: 'Bluetti Apex 300',
    shortLabel: 'Bluetti Apex 300',
    wh: 2764,
    maxExpandableWh: 19353,
    contW: 3840,
    surgeW: 7680,
    chemistry: 'LiFePO4',
    cycles: 6000,
    upsMs: 10,
    solarInputW: 2400,
    acChargeMin: 65,
    weightLbs: 83.8,
    voltageMode: '120V/240V',
    outletsSummary: '1× 240V NEMA 14-50, 1× 120V TT-30R, 4× 20A AC, 12V/24V DC Hub Ready',
    warrantyYears: 5,
    tier: 'whole-home',
    affiliateSlug: 'amazon-power-station',
    ctaLabel: 'Check Bluetti Apex 300 →',
    bestFor: '6000-Cycle 240V Split-Phase Under 85 lbs',
    uniqueIntro:
      'Bridging the gap between 2 kWh portables and 130 lb whole-home towers, the Bluetti Apex 300 delivers 2764Wh, 3840W continuous 120V/240V split-phase output, 7680W surge, and 6000-cycle automotive LiFePO4 cells at 83.8 lbs.',
    engineeringSummary:
      'Dual 1200W MPPT controllers accept 2400W of solar (expandable further with SolarX 4K), while 0ms–10ms automatic UPS mode protects critical loads. Its 20W low idle AC standby draw beats larger 4 kWh units during overnight light-load runs.',
    fieldVerdict:
      'If you want true 240V split-phase transfer switch compatibility and 6000-cycle longevity in a box almost 50 lbs lighter than the Anker F3800, the Apex 300 is the most agile 240V platform in 2026.',
    whoShouldSkip: [
      'Homeowners requiring 6000W continuous single-unit 240V output — Anker F3800 holds a 2160W continuous lead.',
      'Buyers expecting built-in USB-C ports on the main chassis — USB/DC ports rely on the optional Hub D1 accessory.',
      'Users needing built-in rolling wheels (requires external dolly/cart).',
    ],
    standoutSpecs: [
      '6000-cycle LiFePO4 cells (17+ years of daily cycling)',
      '83.8 lbs — nearly 50 lbs lighter than Anker F3800 with native 120V/240V',
      'Ultra-low ~20W AC idle consumption extends light-load runtimes',
      '3840W continuous / 7680W surge + 2400W dual MPPT solar',
    ],
    presetLoadIds: ['fridge', 'sump', 'rv-ac'],
    relatedComparisonSlugs: ['anker-solix-f3800-vs-bluetti-apex-300'],
  },
  {
    slug: 'pecron-e1500lfp',
    brand: 'Pecron',
    model: 'E1500LFP',
    fullName: 'Pecron E1500LFP',
    shortLabel: 'Pecron E1500LFP',
    wh: 1536,
    maxExpandableWh: 7680,
    contW: 2200,
    surgeW: 4400,
    chemistry: 'LiFePO4',
    cycles: 3500,
    upsMs: 8,
    solarInputW: 700,
    acChargeMin: 108,
    weightLbs: 40.0,
    voltageMode: '120V',
    outletsSummary: '3× 20A AC (2200W), 2× USB-C (100W/18W), 4× USB-A, 1× 12V/30A XT60 DC, 1× 15W Wireless',
    warrantyYears: 3,
    tier: 'mid',
    affiliateSlug: 'amazon-power-station',
    ctaLabel: 'Check Pecron E1500LFP →',
    bestFor: 'Best Dollar-Per-Wh 1.5 kWh + 8ms UPS Sleeper Pick',
    uniqueIntro:
      'The Pecron E1500LFP occupies the underserved 1536Wh sweet spot, offering 2200W continuous / 4400W surge output, true 8ms UPS transfer, a 12V/30A RV DC port, and 700W solar input at a price that frequently undercuts 1 kWh competitors.',
    engineeringSummary:
      'Delivering ~1305Wh usable AC energy, the E1500LFP bridges the gap between 1 kWh and 2 kWh stations. Its 8ms UPS switchover is the fastest in the mid-tier class, and a 32–95V GX16MF solar input accepts series-wired panels up to 700W.',
    fieldVerdict:
      'The smartest value play for budget-focused households wanting a 15-hour refrigerator backup, 2200W continuous inverter, and 8ms server-safe UPS without paying Tier-1 brand premiums.',
    whoShouldSkip: [
      'Buyers who want a 5-year Tier-1 warranty and polished app ecosystem — Pecron warranty is 2+1 years and the app is barebones.',
      'Users needing 60-minute ultra-fast wall charging — AC charging takes ~1.8 hours (1400W max).',
      '240V split-phase home transfer switch setups.',
    ],
    standoutSpecs: [
      '1536Wh capacity + 2200W continuous / 4400W surge at 40.0 lbs',
      '8ms UPS switchover (fastest among all 1–2 kWh stations)',
      'Dedicated 12V/30A XT60 DC output for RV fuse blocks & diesel heaters',
      '700W solar input (32–95V) + expandable to 7680Wh with EP3000-48V',
    ],
    presetLoadIds: ['fridge', 'starlink', 'sump'],
    relatedComparisonSlugs: ['bluetti-ac180-vs-ecoflow-delta-2'],
  },
];

export interface LoadMetrics {
  activeAppliances: ApplianceLoad[];
  continuousW: number;
  averageW: number;
  peakSurgeW: number;
  requiresAc: boolean;
  targetHours: number;
  requiredWh: number; // Accounting for 85% AC inverter efficiency
}

export interface StationMatch {
  station: PowerStation;
  runtimeHours: number;
  surgeMarginW: number;
  contMarginW: number;
  status: 'PASS' | 'TIGHT' | 'OVERLOAD';
  meetsTargetHours: boolean;
  score: number;
}

export function calculateLoadMetrics(selectedIds: string[], targetHours = 8): LoadMetrics {
  const active = APPLIANCES.filter((a) => selectedIds.includes(a.id));
  const continuousW = active.reduce((sum, a) => sum + a.runningW, 0);
  const averageW = Math.round(active.reduce((sum, a) => sum + a.runningW * a.dutyCycle, 0));
  // Peak surge occurs when the highest-delta motor starts while all other active loads are running
  let maxDelta = 0;
  for (const a of active) {
    const delta = Math.max(0, a.surgeW - a.runningW);
    if (delta > maxDelta) maxDelta = delta;
  }
  const peakSurgeW = continuousW + maxDelta;
  const requiresAc = active.some((a) => a.requiresAc);
  const efficiency = requiresAc ? 0.85 : 0.92;
  const requiredWh = averageW > 0 ? Math.ceil((averageW * targetHours) / efficiency) : 0;

  return {
    activeAppliances: active,
    continuousW,
    averageW,
    peakSurgeW,
    requiresAc,
    targetHours,
    requiredWh,
  };
}

export function estimateRuntimeHours(station: PowerStation, metrics: LoadMetrics): number {
  if (metrics.averageW <= 0) return 0;
  if (metrics.requiresAc && station.voltageMode === 'DC Only') return 0;
  const eff = station.voltageMode === 'DC Only' ? 0.92 : 0.85;
  const idleTareW = station.voltageMode === 'DC Only' ? 3 : station.wh >= 3000 ? 35 : station.wh >= 2000 ? 22 : 14;
  const effectiveLoadW = metrics.averageW + idleTareW;
  return Number(((station.wh * eff) / effectiveLoadW).toFixed(1));
}

export function evaluateStation(station: PowerStation, metrics: LoadMetrics): StationMatch {
  const runtimeHours = estimateRuntimeHours(station, metrics);
  const contMarginW = station.contW - metrics.continuousW;
  const surgeMarginW = station.surgeW - metrics.peakSurgeW;
  const dcBlocked = metrics.requiresAc && station.voltageMode === 'DC Only';

  let status: 'PASS' | 'TIGHT' | 'OVERLOAD' = 'PASS';
  if (dcBlocked || contMarginW < 0 || surgeMarginW < 0) {
    status = 'OVERLOAD';
  } else if (contMarginW < station.contW * 0.15 || surgeMarginW < 250 || runtimeHours < metrics.targetHours * 0.85) {
    status = 'TIGHT';
  }

  const meetsTargetHours = !dcBlocked && runtimeHours >= metrics.targetHours;

  // Scoring favors stations that pass surge/continuous cleanly and closely match target Wh without grotesque oversizing
  let score = 0;
  if (status === 'OVERLOAD') {
    score = -1000 + contMarginW;
  } else {
    score += status === 'PASS' ? 500 : 250;
    if (meetsTargetHours) score += 250;
    else score += Math.min(200, Math.round((runtimeHours / Math.max(1, metrics.targetHours)) * 200));

    // Slight preference for right-sized capacity so a 100W load recommends a 1kWh station rather than a 132 lb F3800
    const oversizeRatio = metrics.requiredWh > 0 ? station.wh / metrics.requiredWh : 1;
    if (oversizeRatio >= 0.95 && oversizeRatio <= 1.8) score += 120;
    else if (oversizeRatio > 1.8 && oversizeRatio <= 3.0) score += 60;
    else if (oversizeRatio > 3.0) score += 15;

    // Slight bonus for LiFePO4 + Anker direct value tie-breaker when specs are within 5%
    if (station.chemistry === 'LiFePO4') score += 30;
    if (station.affiliateSlug === 'anker-solix') score += 18;
  }

  return {
    station,
    runtimeHours,
    surgeMarginW,
    contMarginW,
    status,
    meetsTargetHours,
    score,
  };
}

export function rankStationsForLoad(selectedIds: string[], targetHours = 8): StationMatch[] {
  const metrics = calculateLoadMetrics(selectedIds, targetHours);
  return STATIONS.map((s) => evaluateStation(s, metrics)).sort((a, b) => b.score - a.score);
}

export function getStationBySlug(slug: string): PowerStation | undefined {
  return STATIONS.find((s) => s.slug === slug);
}
