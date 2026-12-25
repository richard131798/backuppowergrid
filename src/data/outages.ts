export interface OutageGuide {
  slug: string;
  title: string; // <= 57 chars
  shortTitle: string;
  badge: string;
  description: string;
  presetLoadQuery: string;
  runningW: string;
  surgeW: string;
  recommendedMinWh: string;
  recommendedStationSlugs: string[];
  primaryAffiliateSlug: 'anker-solix' | 'anker-solar' | 'amazon-power-station' | 'amazon-transfer-switch' | 'fiverr-electrician';
  primaryCtaLabel: string;
  quickAnswer: string;
  physicsBreakdown: string[];
  sizingChecklist: string[];
  whoShouldSkip: string;
  runtimeRows: { station: string; wh: string; estRuntime: string; verdict: string }[];
}

export const OUTAGES: OutageGuide[] = [
  {
    slug: 'cpap-overnight-battery',
    title: 'CPAP Overnight Battery Sizing: DC vs AC Runtime',
    shortTitle: 'CPAP Overnight Battery',
    badge: 'Medical Sleep Backup',
    description: 'Size a LiFePO4 battery for 1 to 3 nights of CPAP therapy. Compare 12V/24V DC adapter efficiency vs AC inverter drain.',
    presetLoadQuery: '?loads=cpap&hours=8',
    runningW: '18–45 W',
    surgeW: '60 W',
    recommendedMinWh: '288–768 Wh',
    recommendedStationSlugs: ['anker-solix-c300-dc', 'anker-solix-c800-plus', 'anker-solix-c1000'],
    primaryAffiliateSlug: 'anker-solix',
    primaryCtaLabel: 'Check Anker SOLIX CPAP Units →',
    quickAnswer:
      'Turn off the heated humidifier and heated tubing, and use a 12V/24V DC CPAP converter instead of the AC wall brick. That single switch drops power draw from ~45W (AC + inverter tare) down to ~18W DC—stretching a 288Wh Anker C300 DC to 14+ hours (nearly 2 full nights) or a 768Wh station to 3–4 nights.',
    physicsBreakdown: [
      'AC inverter overhead: Running a 30W CPAP through a 120V AC outlet wastes 12–20W in DC-to-AC-to-DC double conversion, cutting runtime nearly in half.',
      'Heated humidifier penalty: Enabling a heated water chamber and heated hose spikes ResMed AirSense 11 draw from 18W up to 75–90W, draining a 300Wh battery before 4:00 AM.',
      'Zero-fan silence: Compact DC-only packs like the Anker SOLIX C300 DC run silently on a nightstand with zero AC inverter fan cycling.',
    ],
    sizingChecklist: [
      'Buy the exact model-matched 12V/24V DC converter (e.g., ResMed AirSense 10/11 24V adapter or Philips DreamStation 12V cord).',
      'Disable heated humidifier and tube temp in the clinical/comfort menu during outages (use passover humidity only).',
      'Size for at least 300Wh for 1–2 nights DC, or 768–1056Wh if you require heated humidification or AC pass-through.',
      'Test your CPAP on battery for 30 minutes before storm season so you know the exact wattage readout.',
    ],
    whoShouldSkip:
      'Do not rely on a non-UPS portable power station for life-support ventilators or oxygen concentrators requiring continuous medical-grade 0ms failover—consult your DME provider for FDA-cleared medical UPS backups.',
    runtimeRows: [
      { station: 'Anker SOLIX C300 DC (DC)', wh: '288 Wh', estRuntime: '12–14 hrs', verdict: 'Best 1–2 Night Grab-Bag' },
      { station: 'Anker SOLIX C800 Plus (AC)', wh: '768 Wh', estRuntime: '11–13 hrs', verdict: 'Best 2-Night AC + Lights' },
      { station: 'EcoFlow RIVER 2 Pro (AC)', wh: '768 Wh', estRuntime: '11–13 hrs', verdict: 'Lightest 768Wh AC Pack' },
      { station: 'Anker SOLIX C1000 (AC)', wh: '1056 Wh', estRuntime: '15–17 hrs', verdict: 'Best 3-Night + Fridge Combo' },
    ],
  },
  {
    slug: 'refrigerator-24-hour-outage',
    title: 'Refrigerator 24-Hour Outage Battery Sizing Guide',
    shortTitle: '24-Hour Refrigerator Outage',
    badge: 'Kitchen Food Safety',
    description: 'How many watt-hours to run a full-size refrigerator for 24 hours without spoiling food, including 800W compressor surge.',
    presetLoadQuery: '?loads=fridge&hours=24',
    runningW: '180 W (81 W avg)',
    surgeW: '800–1200 W',
    recommendedMinWh: '2048 Wh (or 1056 Wh + Solar)',
    recommendedStationSlugs: ['anker-solix-f2000', 'ecoflow-delta-2-max', 'anker-solix-c1000'],
    primaryAffiliateSlug: 'anker-solix',
    primaryCtaLabel: 'Check 2 kWh Fridge Backups →',
    quickAnswer:
      'A modern 22 cu. ft. refrigerator draws 150–200W while the compressor runs, cycling on roughly 40–45% of the time (~81W average, or ~1.94 kWh per 24 hours). After 15% AC inverter losses and standby tare, you need a 2048Wh LiFePO4 station for an uninterrupted 20–24 hour run, or a 1056Wh unit paired with a 200W–400W solar panel.',
    physicsBreakdown: [
      'Compressor locked-rotor surge: Even though running draw is ~180W, older single-speed compressors spike to 800–1200W for 1–2 seconds on startup. Any station rated >= 1500W continuous handles this easily.',
      'Defrost heater spikes: Automatic frost-free freezers trigger a 400–600W defrost heater for 20 minutes once or twice daily, adding ~200Wh to your 24-hour energy budget.',
      'Door-opening penalty: Every 30-second door opening dumps cold air and forces an extra 15-minute compressor cycle; keeping doors shut cuts daily Wh draw by 25–35%.',
    ],
    sizingChecklist: [
      'Measure your specific fridge for 24 hours with a $15 Kill A Watt meter if possible—garage chest freezers often draw half as much as French-door fridges.',
      'Use a heavy 12-gauge or 14-gauge extension cord (under 25 ft) to prevent voltage drop during compressor startup.',
      'Set freezer to 0°F and fridge to 37°F before a forecasted storm to pre-chill thermal mass.',
      'For outages beyond 24 hours, add 400W of foldable solar panels to replenish 1.2–1.6 kWh during peak daylight.',
    ],
    whoShouldSkip:
      'Skip 500Wh–768Wh stations if you expect overnight 12–24 hour blackouts without solar recharge; they will shut off around hour 6–8 right before morning.',
    runtimeRows: [
      { station: 'Anker SOLIX C1000', wh: '1056 Wh', estRuntime: '9–11 hrs', verdict: 'Great Overnight / + Solar' },
      { station: 'Pecron E1500LFP', wh: '1536 Wh', estRuntime: '13–15 hrs', verdict: 'Best Value Mid-Tier' },
      { station: 'Anker SOLIX F2000', wh: '2048 Wh', estRuntime: '17–21 hrs', verdict: 'Best Wheeled 24h Backup' },
      { station: 'Anker SOLIX F3800', wh: '3840 Wh', estRuntime: '30–36 hrs', verdict: 'Multi-Day Multi-Fridge' },
    ],
  },
  {
    slug: 'starlink-remote-work-backup',
    title: 'Starlink + Remote Work Battery Backup Calculator',
    shortTitle: 'Starlink Remote Work Backup',
    badge: 'Off-Grid Connectivity',
    description: 'Run Starlink Gen 3, Wi-Fi router, laptop, and external monitor through an 8 to 24 hour grid outage with clean UPS failover.',
    presetLoadQuery: '?loads=starlink&hours=12',
    runningW: '65 W (115 W w/ Laptop)',
    surgeW: '120 W',
    recommendedMinWh: '768–1056 Wh',
    recommendedStationSlugs: ['anker-solix-c1000', 'pecron-e1500lfp', 'anker-solix-c800-plus'],
    primaryAffiliateSlug: 'anker-solar',
    primaryCtaLabel: 'Check Solar + Station Kits →',
    quickAnswer:
      'A Standard Starlink Gen 3 dish and Wi-Fi router average 55–65W continuous (disable snow melt in the app, which otherwise doubles draw to ~120W). Adding a 45W USB-C laptop brings a full remote-work desk to ~110W. A 1056Wh station delivers ~7.5–8.5 hours of uninterrupted workday runtime and recharges in 2 hours of sun with 400W solar.',
    physicsBreakdown: [
      'UPS switchover matters: Starlink reboots take 3–5 minutes if power blinks. Stations with 8ms–20ms UPS (Pecron E1500LFP 8ms, Anker C1000 20ms) usually keep Starlink online during grid transfer; 30ms EPS stations frequently trigger a dish reboot.',
      'USB-C direct laptop charging: Plugging your MacBook or ThinkPad into the station 100W USB-C PD port saves 10–15% energy compared to using the AC wall brick.',
      'Starlink Mini advantage: If you own Starlink Mini (20–30W DC), a 288Wh Anker C300 DC runs your internet for 8–10 hours via USB-C PD.',
    ],
    sizingChecklist: [
      'Open the Starlink app and set Snow Melt to OFF during non-freezing outages to save 50–60W continuously.',
      'Plug laptops, phones, and tablets directly into USB-C PD ports rather than the 120V AC strip.',
      'Pick a station with <= 20ms UPS if you want zero-drop Zoom/Teams calls when the grid flickers.',
      'Pair with a 200W–400W portable solar panel to run a 65W Starlink dish indefinitely during sunny daytime hours.',
    ],
    whoShouldSkip:
      'Skip 3.8–4 kWh whole-home towers purely for Starlink—their 45–60W inverter idle tare nearly doubles your effective power draw.',
    runtimeRows: [
      { station: 'Anker SOLIX C800 Plus', wh: '768 Wh', estRuntime: '8.0–9.5 hrs', verdict: 'Full 8h Workday (Dish Only)' },
      { station: 'Anker SOLIX C1000', wh: '1056 Wh', estRuntime: '11.0–12.5 hrs', verdict: 'Best All-Day Desk + 20ms UPS' },
      { station: 'Pecron E1500LFP', wh: '1536 Wh', estRuntime: '16.0–18.0 hrs', verdict: 'Fastest 8ms Zero-Drop UPS' },
      { station: 'Anker SOLIX F2000', wh: '2048 Wh', estRuntime: '20.0–23.0 hrs', verdict: '24h Multi-Person Office' },
    ],
  },
  {
    slug: 'sump-pump-storm-surge',
    title: 'Basement Sump Pump Battery Backup & Surge Sizing',
    shortTitle: 'Sump Pump Storm Surge',
    badge: 'Flood Prevention',
    description: 'Size inverter surge watts for 1/3 HP and 1/2 HP induction sump pumps so heavy rainstorms never trip your power station.',
    presetLoadQuery: '?loads=sump,fridge&hours=12',
    runningW: '600 W (150 W avg)',
    surgeW: '1200–2200 W',
    recommendedMinWh: '1536–2048 Wh',
    recommendedStationSlugs: ['ecoflow-delta-2-max', 'anker-solix-f2000', 'jackery-explorer-2000-plus'],
    primaryAffiliateSlug: 'amazon-power-station',
    primaryCtaLabel: 'Compare High-Surge 2 kWh Units →',
    quickAnswer:
      'A 1/2 HP AC sump pump draws ~600–800W while pumping, but its induction motor pulls a brutal 1200–2200W locked-rotor surge every time the float switch clicks on. Never use a sub-1800W station—choose a 2048Wh unit with >= 2400W continuous and >= 2800–4800W surge (EcoFlow DELTA 2 Max, Jackery 2000 Plus, or Anker F2000).',
    physicsBreakdown: [
      'Locked-rotor amperage (LRA): Single-phase induction pump motors draw 2.5× to 3.5× their nameplate running watts for 150–400 milliseconds on startup. Cheap modified-sine inverters trip immediately.',
      'Duty cycle dominates runtime: In a heavy storm, a sump pump cycling 15 seconds per minute (25% duty cycle) averages ~150W, meaning a 2048Wh station delivers ~10–11 hours of active storm pumping.',
      'UPS auto-failover placement: Leaving a 20ms UPS power station inline between the wall outlet and sump pump automatically catches overnight storm blackouts—keep the station elevated on a dry shelf above potential water lines.',
    ],
    sizingChecklist: [
      'Check the pump nameplate amps (e.g., 7.5A × 120V = 900W running; multiply by 2.5× = 2250W minimum surge rating).',
      'Elevate the portable power station at least 24 inches off the basement floor on a sturdy shelf.',
      'Test a real float-switch start cycle on battery power BEFORE a storm—do not guess whether your inverter clears LRA surge.',
      'Disable eco-mode / AC auto-shutoff in the station app so the AC inverter stays awake waiting for the float switch.',
    ],
    whoShouldSkip:
      'Skip portable stations entirely if your basement floods during 48+ hour unattended trips—install a dedicated 12V marine deep-cycle backup sump pump system or water-powered backup pump instead.',
    runtimeRows: [
      { station: 'Anker SOLIX C1000', wh: '1056 Wh', estRuntime: '5.5 hrs (25% duty)', verdict: '1/3 HP Pumps Only (Tight Surge)' },
      { station: 'Anker SOLIX F2000', wh: '2048 Wh', estRuntime: '10.1 hrs (25% duty)', verdict: 'Solid 1/2 HP Wheeled Backup' },
      { station: 'EcoFlow DELTA 2 Max', wh: '2048 Wh', estRuntime: '10.1 hrs (25% duty)', verdict: 'Best 4800W Motor-Start Surge' },
      { station: 'Jackery 2000 Plus', wh: '2042 Wh', estRuntime: '10.0 hrs (25% duty)', verdict: '6000W Surge for 3/4 HP Pumps' },
    ],
  },
  {
    slug: 'rv-air-conditioner-offgrid',
    title: 'RV 13.5k BTU Air Conditioner Battery Runtime Guide',
    shortTitle: 'RV 13.5k BTU AC Off-Grid',
    badge: 'Boondocking & 30A RV',
    description: 'Real watt-hour math for running a 13.5k BTU rooftop RV air conditioner on a 30A TT-30 portable power station.',
    presetLoadQuery: '?loads=rv-ac&hours=4',
    runningW: '1600 W (1040 W avg)',
    surgeW: '2800–3500 W',
    recommendedMinWh: '2048–3840 Wh + Soft Start',
    recommendedStationSlugs: ['jackery-explorer-2000-plus', 'anker-solix-f2000', 'anker-solix-f3800'],
    primaryAffiliateSlug: 'anker-solix',
    primaryCtaLabel: 'Check 30A TT-30 RV Stations →',
    quickAnswer:
      'A standard 13.5k BTU rooftop RV AC pulls ~1500–1600W continuous with a 2800–3500W compressor startup surge. On a 2048Wh station (with a 30A TT-30R port), expect only 1.5 to 2.0 hours of continuous cooling. Install a soft-start kit (cuts surge to ~1800W) and plan for 3.8–4.0 kWh (Anker F3800 or F2000 + expansion pack) for 3–5 hours of evening sleep cooling.',
    physicsBreakdown: [
      'Why 30A TT-30R matters: Standard 15A household outlets cap at 1800W and overheat on sustained 1600W RV loads. Native TT-30R ports (Anker F2000, Jackery 2000 Plus, Bluetti AC200L) feed your 30A RV shore cord cleanly.',
      'Soft-start capacitor ROI: Adding a Micro-Air EasyStart or SoftStartRV cuts compressor inrush current by 65%, allowing 2400W inverters like the Anker F2000 to start 13.5k and 15k BTU units reliably.',
      'Compressor cycling saves battery: Once the cabin cools after dusk (65% duty cycle), average draw drops from 1600W to ~1040W, stretching a 3840Wh Anker F3800 to ~3.0–3.2 hours.',
    ],
    sizingChecklist: [
      'Turn off the RV onboard 12V battery converter breaker when running AC off a portable power station—otherwise your RV converter wastes 400–600W trying to charge the house batteries from your portable station.',
      'Switch the RV fridge to propane mode so all inverter capacity goes to the rooftop AC.',
      'Use a station with a native NEMA TT-30R (or 14-50 with 50A-to-30A dogbone on F3800).',
      'Install a soft-start module on any non-inverter rooftop AC before relying on a 2400W power station.',
    ],
    whoShouldSkip:
      'Skip trying to run a rooftop RV AC for 8+ hours overnight on a single 2 kWh portable power station—physics requires 6–10 kWh of storage or a quiet inverter gas generator.',
    runtimeRows: [
      { station: 'Anker SOLIX F2000 (TT-30)', wh: '2048 Wh', estRuntime: '1.6 hrs (w/ Soft Start)', verdict: 'Short Nap / Cool-Down Only' },
      { station: 'Jackery 2000 Plus (TT-30)', wh: '2042 Wh', estRuntime: '1.6 hrs (No Soft Start)', verdict: '6000W Surge Starts Bare AC' },
      { station: 'Bluetti Apex 300', wh: '2764 Wh', estRuntime: '2.2 hrs', verdict: 'Compact 3840W Cont Output' },
      { station: 'Anker SOLIX F3800', wh: '3840 Wh', estRuntime: '3.0–3.2 hrs', verdict: 'Best Single-Box Evening AC' },
    ],
  },
  {
    slug: 'whole-home-transfer-switch-30a',
    title: '30A Manual Transfer Switch & 240V Station Sizing',
    shortTitle: '30A Transfer Switch Setup',
    badge: 'Home Panel Integration',
    description: 'Wire a 6-circuit or 10-circuit Reliance Controls 30A manual transfer switch to an Anker F3800, DELTA Pro 3, or Bluetti Apex 300.',
    presetLoadQuery: '?loads=fridge,sump,starlink,cpap&hours=24',
    runningW: '800–4000 W (120V/240V)',
    surgeW: '6000–9000 W',
    recommendedMinWh: '3840–4096 Wh (240V Split-Phase)',
    recommendedStationSlugs: ['anker-solix-f3800', 'ecoflow-delta-pro-3', 'bluetti-apex-300'],
    primaryAffiliateSlug: 'amazon-transfer-switch',
    primaryCtaLabel: 'View 30A Transfer Switch Kits →',
    quickAnswer:
      'To power hardwired circuits like your gas furnace blower, kitchen fridge, basement sump pump, and 240V well pump without running extension cords through windows, install a UL-listed 30A manual transfer switch (such as a Reliance Controls Pro/Tran2 6- or 10-circuit kit) with an L14-30 inlet and plug in a native 120V/240V station like the Anker SOLIX F3800.',
    physicsBreakdown: [
      'Floating vs bonded neutral safety: Portable power stations ship with a floating neutral. When plugged into a main-panel manual transfer switch (which keeps the neutral bonded to ground at the main service panel), floating neutral is NEC-compliant and avoids parallel neutral ground loops.',
      'Load balancing across L1 and L2: A 30A 240V L14-30 inlet carries two 120V legs (30A × 120V = 3600W per leg, or 3000W per leg on the 6000W Anker F3800). Spread heavy 120V circuits (fridge on L1, microwave/sump on L2) evenly across both legs.',
      '240V well pump headroom: A typical 1 HP 240V submersible well pump draws ~1500W running and ~4500W startup surge—well within the Anker F3800 9000W surge rating.',
    ],
    sizingChecklist: [
      'List your 6 to 10 critical circuits (furnace, fridge, freezer, sump pump, internet/office, kitchen lights, well pump) and confirm total running watts stay below 80% of inverter rating.',
      'Install a UL-listed 30A L14-30 manual transfer switch or panel interlock kit via a licensed electrician—NEVER use a double-male suicide cord.',
      'If your local permit office requires a single-line load diagram before inspection, hire a CAD electrical drafter to prepare your panel schedule.',
      'Add at least one 3.8 kWh expansion battery (7.68 kWh total) if you want 24–48 hours of multi-circuit runtime without solar.',
    ],
    whoShouldSkip:
      'Skip portable 240V stations if you want to back up a 4-ton central air conditioner, electric resistance furnace, and electric water heater simultaneously—that load requires a permanent 18–24 kW standby generator or 30+ kWh wall battery.',
    runtimeRows: [
      { station: 'Bluetti Apex 300 (240V)', wh: '2764 Wh', estRuntime: '12–16 hrs (Essential)', verdict: 'Lightest 240V Transfer Unit' },
      { station: 'Anker SOLIX F3800 (240V)', wh: '3840 Wh', estRuntime: '18–24 hrs (Essential)', verdict: 'Best 6000W L14-30 Integration' },
      { station: 'EcoFlow DELTA Pro 3 (240V)', wh: '4096 Wh', estRuntime: '19–25 hrs (Essential)', verdict: 'Best 10ms UPS + 150V Solar' },
      { station: 'Anker F3800 + 1× BP3800', wh: '7680 Wh', estRuntime: '36–48 hrs (Essential)', verdict: 'Full 2-Day Whole-Home Buffer' },
    ],
  },
];

export function getOutageBySlug(slug: string): OutageGuide | undefined {
  return OUTAGES.find((o) => o.slug === slug);
}
