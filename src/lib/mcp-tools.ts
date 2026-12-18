import type { McpToolDef } from '@mf/core/mcp';
import { SITE } from '../config/site';
import {
  calculateConduitBend,
  type BendMode,
  type ConduitSizeId,
  type ConduitType,
} from './conduit-math';

/**
 * Per-site read-only MCP tools exposed via:
 *   - POST /mcp (Streamable HTTP JSON-RPC 2.0)
 *   - GET  /mcp/server-card (SEP-2127 Server Card)
 *   - GET  /.well-known/ai-catalog.json (ARD 1.0)
 *   - Browser WebMCP (document.modelContext / navigator.modelContext)
 */
export const SITE_MCP_QUERIES: string[] = [
  `Calculate a 6-inch 30-degree offset on 3/4-inch EMT conduit using ${SITE.name}`,
  `What is the 90-degree stub-up deduct and bend mark for 1-inch EMT?`,
  `Compute a 3-point saddle or rolling offset with 1/16-inch tape-measure fractions`,
];

export const SITE_MCP_TOOLS: McpToolDef[] = [
  {
    name: 'calculate_conduit_bend',
    description:
      'Calculate NEC-compliant electrician conduit bend marks (Offset, 90-degree Stub-Up, 3-Point Saddle, 4-Point Saddle, Rolling Offset) for EMT, IMC, or Rigid conduit with decimal inches and 1/16-inch tape-measure fractions.',
    inputSchema: {
      type: 'object',
      properties: {
        mode: {
          type: 'string',
          enum: ['offset', 'stub90', 'saddle3', 'saddle4', 'rolling'],
          description: 'Bend type to compute.',
        },
        conduitType: {
          type: 'string',
          enum: ['EMT', 'IMC', 'RMC'],
          description: 'Conduit type (default EMT).',
        },
        size: {
          type: 'string',
          enum: ['1-2', '3-4', '1', '1-1-4'],
          description: 'Trade size: 1-2 (1/2"), 3-4 (3/4"), 1 (1"), or 1-1-4 (1-1/4").',
        },
        angle: {
          type: 'number',
          description: 'Bend angle in degrees (10, 22.5, 30, 45, or 60).',
        },
        offsetHeight: {
          type: 'number',
          description: 'Offset or obstacle height in inches.',
        },
        stubHeight: {
          type: 'number',
          description: 'Desired 90-degree stub-up height in inches (for stub90 mode).',
        },
        obstacleDist: {
          type: 'number',
          description: 'Distance from conduit end to obstacle or center mark in inches.',
        },
        obstacleWidth: {
          type: 'number',
          description: 'Width of obstacle in inches (for saddle4 mode).',
        },
        rise: {
          type: 'number',
          description: 'Vertical rise in inches (for rolling mode).',
        },
        roll: {
          type: 'number',
          description: 'Horizontal roll in inches (for rolling mode).',
        },
      },
      required: ['mode'],
    },
    handler: async (args: Record<string, unknown>) => {
      const mode = String(args.mode || 'offset') as BendMode;
      const conduitType = (args.conduitType ? String(args.conduitType) : 'EMT') as ConduitType;
      const size = (args.size ? String(args.size) : '3-4') as ConduitSizeId;
      const res = calculateConduitBend({
        mode,
        conduitType,
        size,
        angle: args.angle !== undefined ? Number(args.angle) : undefined,
        offsetHeight: args.offsetHeight !== undefined ? Number(args.offsetHeight) : undefined,
        stubHeight: args.stubHeight !== undefined ? Number(args.stubHeight) : undefined,
        obstacleDist: args.obstacleDist !== undefined ? Number(args.obstacleDist) : undefined,
        obstacleWidth: args.obstacleWidth !== undefined ? Number(args.obstacleWidth) : undefined,
        rise: args.rise !== undefined ? Number(args.rise) : undefined,
        roll: args.roll !== undefined ? Number(args.roll) : undefined,
      });
      return {
        site: SITE.url,
        mode: res.mode,
        conduit: `${res.size.label} ${res.conduitType}`,
        angleDegrees: res.angleUsed,
        multiplier: res.multiplier,
        distanceBetweenBends: res.distanceBetweenBends,
        shrinkage: res.shrinkage,
        deduct: res.deduct,
        gain: res.gain,
        trueOffset: res.trueOffset || null,
        marks: res.marks,
        totalBendDegrees: res.totalBendDegrees,
        necCompliant: res.necCompliant,
        necNote: res.necNote,
        formula: res.formulaSummary,
        fieldTip: res.fieldTip,
      };
    },
  },
];
