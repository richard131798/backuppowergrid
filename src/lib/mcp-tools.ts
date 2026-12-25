import type { McpToolDef } from '@mf/core/mcp';
import { SITE } from '../config/site';
import {
  APPLIANCES,
  STATIONS,
  calculateLoadMetrics,
  rankStationsForLoad,
  getStationBySlug,
} from '../data/stations';
import { OUTAGES } from '../data/outages';

export const SITE_MCP_QUERIES: string[] = [
  'Calculate portable power station wattage, surge draw, and LiFePO4 runtime for outage appliances',
  'Compare 16 portable power stations across Anker SOLIX, EcoFlow, Jackery, Bluetti, and Pecron',
  'Look up CPAP, 24-hour refrigerator, Starlink, sump pump, RV AC, and 30A transfer switch backup specs',
];

export const SITE_MCP_TOOLS: McpToolDef[] = [
  {
    name: 'calculate_backup_load',
    title: 'Calculate Outage Load & Rank Matching Power Stations',
    description:
      'Calculate continuous watts, peak motor surge watts, required Wh (at 85% AC inverter efficiency), and top 3 matching portable power stations for selected appliances and target runtime hours. Read-only.',
    inputSchema: {
      type: 'object',
      properties: {
        appliances: {
          type: 'array',
          items: { type: 'string', enum: APPLIANCES.map((a) => a.id) },
          description: 'List of appliance IDs: cpap, fridge, starlink, heater, sump, rv-ac.',
        },
        targetHours: {
          type: 'number',
          description: 'Desired outage runtime in hours (4 to 48, default 8).',
        },
      },
      required: ['appliances'],
    },
    annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
    handler: (args) => {
      const rawList = Array.isArray(args.appliances) ? args.appliances.map(String) : ['cpap', 'fridge', 'starlink'];
      const validIds = rawList.filter((id) => APPLIANCES.some((a) => a.id === id));
      const ids = validIds.length ? validIds : ['cpap', 'fridge', 'starlink'];
      const rawHrs = Number(args.targetHours);
      const hours = Number.isFinite(rawHrs) ? Math.min(48, Math.max(1, Math.round(rawHrs))) : 8;
      const metrics = calculateLoadMetrics(ids, hours);
      const ranked = rankStationsForLoad(ids, hours).slice(0, 3);
      return {
        selectedAppliances: metrics.activeAppliances.map((a) => ({
          id: a.id,
          name: a.name,
          runningW: a.runningW,
          surgeW: a.surgeW,
        })),
        continuousW: metrics.continuousW,
        averageW: metrics.averageW,
        peakSurgeW: metrics.peakSurgeW,
        targetHours: metrics.targetHours,
        requiredWh: metrics.requiredWh,
        topMatches: ranked.map((m) => ({
          slug: m.station.slug,
          model: m.station.fullName,
          wh: m.station.wh,
          contW: m.station.contW,
          surgeW: m.station.surgeW,
          estRuntimeHours: m.runtimeHours,
          status: m.status,
          url: `${SITE.url}/stations/${m.station.slug}/`,
        })),
        panelUrl: `${SITE.url}/?loads=${encodeURIComponent(ids.join(','))}&hours=${hours}`,
      };
    },
  },
  {
    name: 'get_station_specs',
    title: 'Get Portable Power Station Hardware Specs',
    description:
      'Retrieve full electrical, battery chemistry, UPS switchover, solar MPPT, and weight specifications for any of the 16 power stations in the BackupPowerGrid database. Read-only.',
    inputSchema: {
      type: 'object',
      properties: {
        query: {
          type: 'string',
          description: 'Station slug or model name (e.g. anker-solix-c1000, delta 2 max, f3800, apex 300). Omit to list all 16 stations.',
        },
      },
    },
    annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
    handler: (args) => {
      const q = String(args.query || '').trim().toLowerCase();
      if (!q) {
        return {
          total: STATIONS.length,
          stations: STATIONS.map((s) => ({
            slug: s.slug,
            fullName: s.fullName,
            wh: s.wh,
            contW: s.contW,
            surgeW: s.surgeW,
            chemistry: s.chemistry,
            cycles: s.cycles,
            upsMs: s.upsMs,
            solarInputW: s.solarInputW,
            weightLbs: s.weightLbs,
            voltageMode: s.voltageMode,
            url: `${SITE.url}/stations/${s.slug}/`,
          })),
        };
      }
      const exact = getStationBySlug(q);
      const matched =
        exact ||
        STATIONS.find(
          (s) =>
            s.slug.includes(q) ||
            s.fullName.toLowerCase().includes(q) ||
            s.model.toLowerCase().includes(q)
        );
      if (!matched) {
        return {
          error: `No station matched "${q}".`,
          availableSlugs: STATIONS.map((s) => s.slug),
        };
      }
      return {
        ...matched,
        url: `${SITE.url}/stations/${matched.slug}/`,
      };
    },
  },
  {
    name: 'compare_power_stations',
    title: 'Compare Two Portable Power Stations Head-to-Head',
    description:
      'Compare any two of the 16 power stations across Wh capacity, continuous/surge inverter watts, LiFePO4 cycles, UPS switchover ms, solar input, and weight. Read-only.',
    inputSchema: {
      type: 'object',
      properties: {
        stationA: { type: 'string', description: 'First station slug (e.g. anker-solix-c1000).' },
        stationB: { type: 'string', description: 'Second station slug (e.g. ecoflow-delta-2).' },
      },
      required: ['stationA', 'stationB'],
    },
    annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
    handler: (args) => {
      const a = getStationBySlug(String(args.stationA || '').trim().toLowerCase());
      const b = getStationBySlug(String(args.stationB || '').trim().toLowerCase());
      if (!a || !b) {
        return {
          error: 'Both stationA and stationB must be valid station slugs.',
          availableSlugs: STATIONS.map((s) => s.slug),
        };
      }
      return {
        stationA: {
          slug: a.slug,
          fullName: a.fullName,
          wh: a.wh,
          contW: a.contW,
          surgeW: a.surgeW,
          cycles: a.cycles,
          upsMs: a.upsMs,
          solarInputW: a.solarInputW,
          weightLbs: a.weightLbs,
          voltageMode: a.voltageMode,
        },
        stationB: {
          slug: b.slug,
          fullName: b.fullName,
          wh: b.wh,
          contW: b.contW,
          surgeW: b.surgeW,
          cycles: b.cycles,
          upsMs: b.upsMs,
          solarInputW: b.solarInputW,
          weightLbs: b.weightLbs,
          voltageMode: b.voltageMode,
        },
        deltas: {
          whDiff: a.wh - b.wh,
          contWDiff: a.contW - b.contW,
          surgeWDiff: a.surgeW - b.surgeW,
          solarWDiff: a.solarInputW - b.solarInputW,
          weightLbsDiff: Number((a.weightLbs - b.weightLbs).toFixed(1)),
        },
        compareHubUrl: `${SITE.url}/compare/`,
      };
    },
  },
  {
    name: 'list_outage_playbooks',
    title: 'List Outage Backup Sizing Playbooks',
    description:
      'Return the 6 real-world outage backup playbooks (CPAP, 24h refrigerator, Starlink, sump pump, RV AC, 30A transfer switch) with minimum wattage and Wh thresholds. Read-only.',
    inputSchema: {
      type: 'object',
      properties: {},
    },
    annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
    handler: () => ({
      playbooks: OUTAGES.map((o) => ({
        slug: o.slug,
        title: o.title,
        runningW: o.runningW,
        surgeW: o.surgeW,
        recommendedMinWh: o.recommendedMinWh,
        recommendedStationSlugs: o.recommendedStationSlugs,
        url: `${SITE.url}/outages/${o.slug}/`,
      })),
    }),
  },
];
