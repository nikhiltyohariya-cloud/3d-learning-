import 'dotenv/config';
import express from 'express';
import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import { classifyGeminiServerError } from './src/utils/explainerLogic';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
});

const audioAi = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  apiVersion: 'v1beta',
  httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
});

const ALLOWED_TTS_VOICES = new Set(['Kore', 'Puck', 'Charon', 'Fenrir', 'Zephyr']);

interface CachedTtsAudio {
  audioBase64: string;
  mimeType: string;
  voice: string;
}
const MAX_TTS_CACHE_SIZE = 80;
const TTS_DISK_CACHE_DIR = path.resolve(__dirname, '.tts-cache');
const ttsAudioCache = new Map<string, CachedTtsAudio>();
let ttsRateLimitedUntil = 0;

function ttsDiskPath(key: string): string {
  const hash = crypto.createHash('sha256').update(key).digest('hex');
  return path.join(TTS_DISK_CACHE_DIR, `${hash}.json`);
}

function getCachedTtsAudio(key: string): CachedTtsAudio | undefined {
  const hit = ttsAudioCache.get(key);
  if (hit) {
    ttsAudioCache.delete(key);
    ttsAudioCache.set(key, hit);
    return hit;
  }
  try {
    const file = ttsDiskPath(key);
    if (fs.existsSync(file)) {
      const parsed = JSON.parse(fs.readFileSync(file, 'utf8')) as CachedTtsAudio;
      if (parsed?.audioBase64) {
        ttsAudioCache.set(key, parsed);
        return parsed;
      }
    }
  } catch {
    // Ignore malformed cache entries
  }
  return undefined;
}

function setCachedTtsAudio(key: string, entry: CachedTtsAudio) {
  if (ttsAudioCache.size >= MAX_TTS_CACHE_SIZE) {
    const oldestKey = ttsAudioCache.keys().next().value;
    if (oldestKey) ttsAudioCache.delete(oldestKey);
  }
  ttsAudioCache.set(key, entry);
  try {
    fs.mkdirSync(TTS_DISK_CACHE_DIR, { recursive: true });
    fs.writeFileSync(ttsDiskPath(key), JSON.stringify(entry), 'utf8');
  } catch {
    // Ignore disk cache write errors on read-only filesystems
  }
}

const CHAPTER_SCHEMA = {
  type: 'object',
  properties: {
    title: {
      type: 'string',
      description: 'Concise, authoritative chapter title (3-7 words).',
    },
    discipline: {
      type: 'string',
      description: 'Academic or engineering discipline (e.g., Molecular Biology, Computer Architecture, Geophysics).',
    },
    subtitle: {
      type: 'string',
      description: 'One-sentence overview of what the 3D spatial model demonstrates.',
    },
    readMinutes: {
      type: 'integer',
      description: 'Estimated exploration time in minutes (3 to 8).',
    },
    parameter: {
      type: 'object',
      properties: {
        label: { type: 'string', description: 'Live simulation parameter name (e.g., Reaction Rate, Energy Flux).' },
        unit: { type: 'string', description: 'Short unit string (e.g., %, Hz, x, K).' },
        min: { type: 'number' },
        max: { type: 'number' },
        step: { type: 'number' },
        defaultValue: { type: 'number' },
      },
      required: ['label', 'unit', 'min', 'max', 'step', 'defaultValue'],
    },
    parts: {
      type: 'array',
      description: '4 to 6 distinct 3D anatomical, structural, or conceptual components in the diorama.',
      items: {
        type: 'object',
        properties: {
          id: { type: 'string', description: 'Lowercase kebab-case ID (e.g., primary-core).' },
          name: { type: 'string', description: 'Human-readable component name.' },
          role: { type: 'string', description: 'Short 2-4 word functional role.' },
          description: { type: 'string', description: 'Clear 2-sentence explanation of how this component works.' },
          metricLabel: { type: 'string', description: 'Short metric label (e.g., Potential, Throughput).' },
          metricValue: { type: 'string', description: 'Concrete figure with units (e.g., 140 mV, 12.4 GB/s).' },
          colorHex: { type: 'string', description: 'Hex color string such as #f59e0b or #38bdf8.' },
          anchorPosition: {
            type: 'array',
            items: { type: 'number' },
            description: '3-element [x, y, z] coordinate matching the primary node for this part.',
          },
        },
        required: ['id', 'name', 'role', 'description', 'colorHex', 'anchorPosition'],
      },
    },
    beats: {
      type: 'array',
      description: '4 to 5 sequential explanatory beats guiding the learner through the 3D scene.',
      items: {
        type: 'object',
        properties: {
          id: { type: 'string' },
          index: { type: 'integer' },
          title: { type: 'string', description: 'Short active beat title (3-6 words).' },
          kicker: { type: 'string', description: 'Short phase label (e.g., Stage 1: Initialization).' },
          summary: { type: 'string', description: 'Clear 2-3 sentence explanation tailored to this 3D viewpoint.' },
          takeaway: { type: 'string', description: 'Single crisp takeaway sentence.' },
          formula: { type: 'string', description: 'Optional concise equation or relationship.' },
          highlightPartIds: {
            type: 'array',
            items: { type: 'string' },
            description: '1 to 3 part IDs from the parts array that are focal in this beat.',
          },
          cameraPosition: {
            type: 'array',
            items: { type: 'number' },
            description: '3-element [x, y, z] camera coordinates in range [-10, 10], distance 5 to 11 from origin.',
          },
          cameraTarget: {
            type: 'array',
            items: { type: 'number' },
            description: '3-element [x, y, z] lookAt target near the active part.',
          },
          recommendedExplode: {
            type: 'number',
            description: 'Suggested exploded-view factor between 0.0 and 0.8.',
          },
        },
        required: [
          'id',
          'index',
          'title',
          'kicker',
          'summary',
          'takeaway',
          'highlightPartIds',
          'cameraPosition',
          'cameraTarget',
          'recommendedExplode',
        ],
      },
    },
    nodes: {
      type: 'array',
      description: '5 to 8 composite 3D procedural nodes forming a balanced spatial diorama around origin (x in [-4, 4], y in [-1.5, 2.8], z in [-4, 4]).',
      items: {
        type: 'object',
        properties: {
          id: { type: 'string' },
          partId: { type: 'string', description: 'Must match one of the IDs in the parts array.' },
          label: { type: 'string' },
          archetype: {
            type: 'string',
            enum: [
              'core-sphere',
              'orbital-ring',
              'helix-strand',
              'layered-plate',
              'turbine-rotor',
              'crystal-lattice',
              'chamber-cylinder',
              'prism-node',
            ],
          },
          position: {
            type: 'array',
            items: { type: 'number' },
            description: '3-element [x, y, z] coordinate.',
          },
          explodeOffset: {
            type: 'array',
            items: { type: 'number' },
            description: '3-element [dx, dy, dz] displacement when exploded view is dragged to 100%.',
          },
          scale: { type: 'number', description: 'Node scale between 0.55 and 1.45.' },
          colorHex: { type: 'string', description: 'Primary hex color.' },
          accentHex: { type: 'string', description: 'Secondary accent hex color.' },
          metalness: { type: 'number', description: '0.1 to 0.9.' },
          roughness: { type: 'number', description: '0.15 to 0.75.' },
          spinSpeed: { type: 'number', description: 'Rotation speed in rad/s (-1.5 to 1.5).' },
        },
        required: [
          'id',
          'partId',
          'label',
          'archetype',
          'position',
          'explodeOffset',
          'scale',
          'colorHex',
          'accentHex',
          'metalness',
          'roughness',
          'spinSpeed',
        ],
      },
    },
    flows: {
      type: 'array',
      description: '3 to 6 directional animated particle pathways connecting node IDs.',
      items: {
        type: 'object',
        properties: {
          fromNodeId: { type: 'string' },
          toNodeId: { type: 'string' },
          colorHex: { type: 'string' },
          particleCount: { type: 'integer', description: '8 to 20' },
          speed: { type: 'number', description: '0.3 to 1.2' },
        },
        required: ['fromNodeId', 'toNodeId', 'colorHex', 'particleCount', 'speed'],
      },
    },
  },
  required: ['title', 'discipline', 'subtitle', 'readMinutes', 'parameter', 'parts', 'beats', 'nodes', 'flows'],
};

function sanitizeTuple(val: unknown, fallback: [number, number, number]): [number, number, number] {
  if (Array.isArray(val) && val.length >= 3) {
    const x = Number(val[0]);
    const y = Number(val[1]);
    const z = Number(val[2]);
    if (Number.isFinite(x) && Number.isFinite(y) && Number.isFinite(z)) {
      return [x, y, z];
    }
  }
  return fallback;
}

async function createApp() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.post('/api/tts', async (req, res) => {
    const text = typeof req.body?.text === 'string' ? req.body.text.trim() : '';
    const voiceRaw = typeof req.body?.voice === 'string' ? req.body.voice.trim() : 'Kore';
    const langMode = req.body?.langMode === 'english' ? 'english' : 'hinglish';
    const voice = ALLOWED_TTS_VOICES.has(voiceRaw) ? voiceRaw : 'Kore';

    if (!text || text.length < 3) {
      res.status(400).json({ error: 'Please provide explainer text to narrate.' });
      return;
    }

    const clippedText = text.slice(0, 2600);
    const cacheKey = `${voice}:${langMode}:${clippedText}`;
    const cached = getCachedTtsAudio(cacheKey);
    if (cached) {
      res.json(cached);
      return;
    }

    if (!process.env.GEMINI_API_KEY) {
      res.status(503).json({
        error:
          'GEMINI_API_KEY is not configured. Open Settings > Secrets to attach your API key, or switch Audio Source to Device Voice.',
        code: 'NO_API_KEY',
        fallbackToDevice: true,
      });
      return;
    }

    if (ttsRateLimitedUntil > Date.now()) {
      res.status(429).json({
        error: 'Studio AI voice daily quota reached. Automatically switched to Device Voice.',
        code: 'RATE_LIMIT',
        fallbackToDevice: true,
      });
      return;
    }

    const style =
      langMode === 'hinglish'
        ? 'Warm, engaging Indian CBSE history teacher speaking natural Hinglish and English clearly at a steady pace.'
        : 'Clear, articulate CBSE history educator speaking standard academic English at a steady pace.';

    try {
      const interaction = await audioAi.interactions.create({
        model: 'gemini-3.8-flash-lite-tts',
        input: [
          {
            type: 'text',
            text: clippedText,
            annotations: [
              {
                type: 'speech_metadata',
                style,
              },
            ],
          },
        ],
        response_format: { type: 'audio' },
        generation_config: {
          speech_config: [{ voice }],
        },
        store: false,
      });

      const audio = interaction.output_audio;
      if (!audio?.data) {
        res.status(502).json({
          error: 'Audio model returned no audio data. Switched to Device Voice.',
          code: 'TTS_EMPTY',
          fallbackToDevice: true,
        });
        return;
      }

      const payload: CachedTtsAudio = {
        audioBase64: audio.data,
        mimeType: audio.mime_type || 'audio/wav',
        voice,
      };
      setCachedTtsAudio(cacheKey, payload);
      res.json(payload);
    } catch (err: unknown) {
      const classified = classifyGeminiServerError(err);
      if (classified.isRateLimit) {
        ttsRateLimitedUntil = Date.now() + 5 * 60 * 1000;
        console.warn('Gemini TTS quota/rate limit reached; serving Device Voice fallback signal during 5m cooldown.');
      } else {
        console.warn(`Gemini TTS failed (${classified.httpStatus} ${classified.code}): ${classified.message}`);
      }
      res.status(classified.httpStatus).json({
        error: classified.message,
        code: classified.code,
        fallbackToDevice: classified.fallbackToDevice,
      });
    }
  });

  app.post('/api/explain-chapter', async (req, res) => {
    const topicOrText = typeof req.body?.topicOrText === 'string' ? req.body.topicOrText.trim() : '';
    const depth = typeof req.body?.depth === 'string' ? req.body.depth : 'standard';

    if (!topicOrText || topicOrText.length < 3) {
      res.status(400).json({ error: 'Please provide a chapter excerpt or topic of at least 3 characters.' });
      return;
    }

    if (!process.env.GEMINI_API_KEY) {
      res.status(503).json({
        error:
          'GEMINI_API_KEY is not configured. Open Settings > Secrets in AI Studio to attach your Gemini API key.',
      });
      return;
    }

    const systemInstruction = `You are a scientific 3D spatial curriculum designer.
Transform the user's chapter text or topic into an interactive 3D diorama chapter blueprint.
Design rules:
- Break the concept into 4 or 5 progressive Beats that build spatial understanding step-by-step.
- Arrange 5 to 8 composite 3D nodes cleanly around the origin (y between 0.3 and 2.6 so nothing sinks under the y=0 floor grid, x and z between -3.5 and 3.5, well-spaced at least 1.5 units apart).
- Map every node's partId to a valid ID in the parts array, and align each part's anchorPosition with its primary node's position.
- Choose cohesive, refined colors (e.g., #f59e0b amber, #38bdf8 sky cyan, #10b981 emerald, #e2e8f0 platinum, #fb7185 coral, #a78bfa soft violet). Avoid garish neon-on-neon clutter.
- Keep prose crisp, authoritative, and concrete (${depth === 'deep' ? 'university-level precision with equations' : 'clear intuitive explanations with concrete values'}).
- Ensure cameraPosition vectors give clear unobstructed views 6 to 10 units from the origin, with y >= 1.5.`;

    try {
      const interaction = await ai.interactions.create({
        model: 'gemini-4-hydrogen',
        input: `Create a 3D interactive chapter explainer for the following material:\n\n${topicOrText.slice(0, 8000)}`,
        system_instruction: systemInstruction,
        store: false,
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: CHAPTER_SCHEMA,
        },
      });

      const rawText = interaction.output_text?.trim();
      if (!rawText) {
        res.status(502).json({ error: 'The model returned an empty response. Please try again.' });
        return;
      }

      const parsed = JSON.parse(rawText);
      const id = `custom-${Date.now().toString(36)}`;

      const parts = (Array.isArray(parsed.parts) ? parsed.parts : []).map((p: Record<string, unknown>, idx: number) => ({
        id: String(p.id || `part-${idx + 1}`),
        name: String(p.name || `Component ${idx + 1}`),
        role: String(p.role || 'Structural Element'),
        description: String(p.description || ''),
        metricLabel: p.metricLabel ? String(p.metricLabel) : undefined,
        metricValue: p.metricValue ? String(p.metricValue) : undefined,
        colorHex: String(p.colorHex || '#38bdf8'),
        anchorPosition: sanitizeTuple(p.anchorPosition, [0, 1.2, 0]),
      }));

      const validPartIds = new Set(parts.map((p: { id: string }) => p.id));
      const fallbackPartId = parts[0]?.id || 'part-1';

      const nodes = (Array.isArray(parsed.nodes) ? parsed.nodes : []).map((n: Record<string, unknown>, idx: number) => {
        const pos = sanitizeTuple(n.position, [Math.cos(idx) * 2.2, 1.2, Math.sin(idx) * 2.2]);
        pos[1] = Math.max(0.45, Math.min(3.2, pos[1]));
        return {
          id: String(n.id || `node-${idx + 1}`),
          partId: validPartIds.has(String(n.partId)) ? String(n.partId) : fallbackPartId,
          label: String(n.label || `Element ${idx + 1}`),
          archetype: n.archetype || 'core-sphere',
          position: pos,
          explodeOffset: sanitizeTuple(n.explodeOffset, [pos[0] * 0.6, 0.8, pos[2] * 0.6]),
          scale: Math.max(0.5, Math.min(1.5, Number(n.scale) || 1)),
          colorHex: String(n.colorHex || '#38bdf8'),
          accentHex: String(n.accentHex || '#f59e0b'),
          metalness: Math.max(0.05, Math.min(0.95, Number(n.metalness) ?? 0.35)),
          roughness: Math.max(0.15, Math.min(0.85, Number(n.roughness) ?? 0.4)),
          spinSpeed: Math.max(-1.6, Math.min(1.6, Number(n.spinSpeed) || 0.25)),
        };
      });

      const validNodeIds = new Set(nodes.map((n: { id: string }) => n.id));
      const flows = (Array.isArray(parsed.flows) ? parsed.flows : [])
        .filter(
          (f: Record<string, unknown>) =>
            validNodeIds.has(String(f.fromNodeId)) &&
            validNodeIds.has(String(f.toNodeId)) &&
            f.fromNodeId !== f.toNodeId,
        )
        .map((f: Record<string, unknown>) => ({
          fromNodeId: String(f.fromNodeId),
          toNodeId: String(f.toNodeId),
          colorHex: String(f.colorHex || '#f59e0b'),
          particleCount: Math.max(6, Math.min(24, Number(f.particleCount) || 12)),
          speed: Math.max(0.25, Math.min(1.4, Number(f.speed) || 0.55)),
        }));

      const beats = (Array.isArray(parsed.beats) ? parsed.beats : []).map((b: Record<string, unknown>, idx: number) => ({
        id: String(b.id || `beat-${idx + 1}`),
        index: idx + 1,
        title: String(b.title || `Stage ${idx + 1}`),
        kicker: String(b.kicker || `Beat 0${idx + 1}`),
        summary: String(b.summary || ''),
        takeaway: String(b.takeaway || ''),
        formula: b.formula ? String(b.formula) : undefined,
        highlightPartIds: Array.isArray(b.highlightPartIds)
          ? b.highlightPartIds.map(String).filter((pid) => validPartIds.has(pid))
          : [fallbackPartId],
        camera: {
          position: sanitizeTuple(b.cameraPosition, [6.5, 4.2, 6.8]),
          target: sanitizeTuple(b.cameraTarget, [0, 1.2, 0]),
        },
        recommendedExplode: Math.max(0, Math.min(1, Number(b.recommendedExplode) || 0)),
        recommendedCutaway: idx >= 2,
      }));

      const chapter = {
        id,
        numberLabel: 'Custom',
        title: String(parsed.title || 'Custom Spatial Chapter'),
        discipline: String(parsed.discipline || 'Custom Concept'),
        subtitle: String(parsed.subtitle || ''),
        readMinutes: Math.max(2, Math.min(15, Number(parsed.readMinutes) || 4)),
        sceneType: 'custom',
        parameter: {
          label: String(parsed.parameter?.label || 'Process Rate'),
          unit: String(parsed.parameter?.unit || 'x'),
          min: Number(parsed.parameter?.min ?? 0.2),
          max: Number(parsed.parameter?.max ?? 2.5),
          step: Number(parsed.parameter?.step ?? 0.1),
          defaultValue: Number(parsed.parameter?.defaultValue ?? 1.0),
        },
        parts,
        beats,
        cameraPresets: [
          {
            id: 'overview',
            label: 'Overview',
            camera: { position: [7.2, 4.6, 7.6], target: [0, 1.2, 0] },
          },
          {
            id: 'top',
            label: 'Plan',
            camera: { position: [0.1, 9.5, 2.2], target: [0, 1.0, 0] },
          },
          {
            id: 'close',
            label: 'Detail',
            camera: {
              position: [3.8, 2.6, 4.2],
              target: parts[0]?.anchorPosition || [0, 1.2, 0],
            },
          },
        ],
        customBlueprint: {
          nodes,
          flows,
          ambientAccentHex: parts[0]?.colorHex || '#38bdf8',
        },
        createdAt: new Date().toISOString(),
      };

      res.json({ chapter });
    } catch (err: unknown) {
      const classified = classifyGeminiServerError(err);
      console.warn(`Gemini explain-chapter error (${classified.httpStatus}):`, classified.message);
      res.status(classified.httpStatus).json({ error: classified.message, code: classified.code });
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexHtml = path.join(distDir, 'index.html');
      if (fs.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Forma 3D server listening on http://localhost:${PORT}`);
  });
}

createApp().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
