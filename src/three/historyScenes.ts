import * as THREE from 'three';
import { HistoryChapter } from '../types/cbse';
import { buildGeneralDioramaGeometry, buildGeneralMiniLandmark } from './subjectDioramas';

export interface InteractiveMeshMeta {
  targetId: string; // chapterId, topicId, or nodeId
  label: string;
  subtitle: string;
  kind: 'timeline-chapter' | 'topic' | 'book-page' | 'mindmap-node';
}

export interface HistorySceneController {
  root: THREE.Group;
  clickables: THREE.Object3D[];
  update: (delta: number, elapsed: number, activeThemeIndex: number) => void;
  setHighlight: (selectedId: string | null, hoveredId: string | null) => void;
  getAnchor: (id: string) => THREE.Vector3 | null;
  dispose: () => void;
}

const _dummy = new THREE.Object3D();
const _vecA = new THREE.Vector3();
const _colorTmp = new THREE.Color();

export function getTimelineStationTransform(
  index: number,
  total: number,
): {
  position: [number, number, number];
  cameraPosition: [number, number, number];
  cameraTarget: [number, number, number];
} {
  const safeTotal = Math.max(2, total);
  const t = index / (safeTotal - 1); // 0 to 1
  const halfSpan = Math.min(20.5, Math.max(14.5, safeTotal * 1.18));
  const x = THREE.MathUtils.lerp(-halfSpan, halfSpan, t);
  const z = Math.sin(t * Math.PI * 2.1) * 2.25;
  return {
    position: [x, 0, z],
    cameraPosition: [x + 0.4, 3.8, z + 5.6],
    cameraTarget: [x, 0.95, z],
  };
}

function createBrickTexture(baseHex: string, mortarHex: string, rows = 8, cols = 6): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = mortarHex;
  ctx.fillRect(0, 0, 256, 256);

  const bh = 256 / rows;
  const bw = 256 / cols;
  for (let r = 0; r < rows; r++) {
    const offset = r % 2 === 0 ? 0 : bw * 0.5;
    for (let c = -1; c <= cols; c++) {
      const shade = 0.88 + Math.random() * 0.22;
      _colorTmp.set(baseHex).multiplyScalar(shade);
      ctx.fillStyle = `#${_colorTmp.getHexString()}`;
      ctx.fillRect(c * bw + offset + 2, r * bh + 2, bw - 4, bh - 4);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

function createBookPageTexture(
  chapter: HistoryChapter,
  pageNumber: number,
  totalChapters = 12,
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 680;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#f8f5ec';
  ctx.fillRect(0, 0, 512, 680);

  ctx.strokeStyle = '#d6cfc0';
  ctx.lineWidth = 4;
  ctx.strokeRect(18, 18, 476, 644);

  ctx.fillStyle = chapter.accentHex;
  ctx.fillRect(36, 40, 440, 10);

  const subjectLabel = (chapter.subject ?? 'history').replace('-', ' ').toUpperCase();
  ctx.fillStyle = '#475569';
  ctx.font = 'bold 18px sans-serif';
  ctx.fillText(`CBSE 12 ${subjectLabel} · ${chapter.partLabel.toUpperCase()}`, 38, 84);

  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 21px monospace';
  ctx.fillText(`${chapter.chapterCode.toUpperCase()} · ${chapter.eraLabel}`, 38, 122);

  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 31px sans-serif';
  const words = chapter.title.split(' ');
  let line = '';
  let y = 176;
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > 432) {
      ctx.fillText(line, 38, y);
      line = w;
      y += 38;
    } else {
      line = test;
    }
  }
  if (line) ctx.fillText(line, 38, y);

  y += 22;
  ctx.strokeStyle = chapter.accentHex;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(38, y);
  ctx.lineTo(220, y);
  ctx.stroke();

  y += 36;
  ctx.fillStyle = '#334155';
  ctx.font = 'bold 17px sans-serif';
  ctx.fillText('KEY MILESTONES & FLOW', 38, y);
  y += 28;

  ctx.font = '18px sans-serif';
  chapter.timelineEvents.slice(0, 4).forEach((ev) => {
    ctx.fillStyle = chapter.accentHex;
    ctx.fillRect(38, y - 12, 8, 8);
    ctx.fillStyle = '#0f172a';
    const text = `${ev.date} — ${ev.title}`;
    const trimmed = text.length > 42 ? `${text.slice(0, 41)}…` : text;
    ctx.fillText(trimmed, 56, y);
    y += 32;
  });

  y += 12;
  ctx.fillStyle = '#334155';
  ctx.font = 'bold 17px sans-serif';
  ctx.fillText('BOARD TOPPER MODULES', 38, y);
  y += 26;
  ctx.font = '18px sans-serif';
  chapter.topics.forEach((t, idx) => {
    ctx.fillStyle = '#1e293b';
    const lbl = `${idx + 1}. ${t.title.slice(0, 38)}${t.title.length > 38 ? '…' : ''}`;
    ctx.fillText(lbl, 38, y);
    y += 28;
  });

  ctx.fillStyle = '#64748b';
  ctx.font = 'bold 18px monospace';
  ctx.fillText(
    `CH ${String(pageNumber + 1).padStart(2, '0')} / ${String(totalChapters).padStart(2, '0')}`,
    348,
    646,
  );

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function registerInteractive(
  obj: THREE.Object3D,
  meta: InteractiveMeshMeta,
  clickables: THREE.Object3D[],
  meshGroups: Map<string, THREE.Mesh[]>,
) {
  obj.traverse((child) => {
    child.userData.meta = meta;
    if ((child as THREE.Mesh).isMesh) {
      const m = child as THREE.Mesh;
      m.layers.enable(1);
      clickables.push(m);
      const arr = meshGroups.get(meta.targetId) ?? [];
      arr.push(m);
      meshGroups.set(meta.targetId, arr);
      const mat = m.material as THREE.MeshStandardMaterial;
      if (mat && mat.emissive) {
        m.userData.baseEmissive = mat.emissive.getHex();
        m.userData.baseEmissiveInt = mat.emissiveIntensity ?? 0.15;
      }
    }
  });
}

function applySelectionHighlight(
  meshGroups: Map<string, THREE.Mesh[]>,
  selectedId: string | null,
  hoveredId: string | null,
  accentHex: string,
) {
  _colorTmp.set(accentHex);
  for (const [id, meshes] of meshGroups.entries()) {
    const isSelected = selectedId === id;
    const isHovered = hoveredId === id;
    for (const m of meshes) {
      const mat = m.material as THREE.MeshStandardMaterial;
      if (!mat || !mat.emissive) continue;
      const baseHex = typeof m.userData.baseEmissive === 'number' ? m.userData.baseEmissive : 0x000000;
      const baseInt = typeof m.userData.baseEmissiveInt === 'number' ? m.userData.baseEmissiveInt : 0.15;
      if (isSelected) {
        mat.emissive.copy(_colorTmp);
        mat.emissiveIntensity = 0.65;
      } else if (isHovered) {
        mat.emissive.copy(_colorTmp);
        mat.emissiveIntensity = 0.38;
      } else {
        mat.emissive.setHex(baseHex);
        mat.emissiveIntensity = baseInt;
      }
    }
  }
}

function disposeSceneResources(root: THREE.Object3D, textures: THREE.Texture[]) {
  root.traverse((obj) => {
    const m = obj as THREE.Mesh;
    if (m.geometry) m.geometry.dispose();
    if (m.material) {
      if (Array.isArray(m.material)) m.material.forEach((mm) => mm.dispose());
      else m.material.dispose();
    }
  });
  textures.forEach((t) => t.dispose());
}

// ============================================================================
// 1. FULL 3D CHRONOLOGICAL TIMELINE (ALL 12 HISTORY THEMES, 2600 BCE -> 1950 CE)
// ============================================================================
function buildMiniLandmark(chapter: HistoryChapter): THREE.Group {
  const g = new THREE.Group();
  const col = new THREE.Color(chapter.accentHex).getHex();
  const primaryMat = new THREE.MeshStandardMaterial({
    color: col,
    roughness: 0.42,
    metalness: 0.35,
  });
  const stoneMat = new THREE.MeshStandardMaterial({
    color: 0xd6d3d1,
    roughness: 0.55,
    metalness: 0.15,
  });
  const darkMat = new THREE.MeshStandardMaterial({
    color: 0x334155,
    roughness: 0.5,
    metalness: 0.5,
  });

  switch (chapter.dioramaKind) {
    case 'harappan': {
      const base = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.25, 0.7), primaryMat);
      base.position.y = 0.125;
      const tank = new THREE.Mesh(
        new THREE.BoxGeometry(0.45, 0.18, 0.4),
        new THREE.MeshStandardMaterial({ color: 0x06b6d4, roughness: 0.2 }),
      );
      tank.position.set(-0.15, 0.32, 0);
      const wall = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.45, 0.55), stoneMat);
      wall.position.set(0.28, 0.34, 0);
      g.add(base, tank, wall);
      break;
    }
    case 'ashokan-pillar': {
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.38, 0.16, 16), darkMat);
      base.position.y = 0.08;
      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.14, 1.05, 16), primaryMat);
      shaft.position.y = 0.68;
      const capital = new THREE.Mesh(new THREE.SphereGeometry(0.18, 12, 10), stoneMat);
      capital.position.y = 1.28;
      g.add(base, shaft, capital);
      break;
    }
    case 'mahabharata-scroll': {
      const desk = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.14, 0.6), darkMat);
      desk.position.y = 0.07;
      const scroll = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.08, 0.44), stoneMat);
      scroll.position.set(0, 0.24, 0);
      scroll.rotation.x = 0.22;
      const rodL = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.56, 10), primaryMat);
      rodL.rotation.x = Math.PI / 2;
      rodL.position.set(-0.36, 0.24, 0);
      const rodR = rodL.clone();
      rodR.position.set(0.36, 0.24, 0);
      g.add(desk, scroll, rodL, rodR);
      break;
    }
    case 'sanchi-stupa': {
      const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.54, 0.58, 0.22, 24), stoneMat);
      drum.position.y = 0.11;
      const dome = new THREE.Mesh(
        new THREE.SphereGeometry(0.46, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.5),
        primaryMat,
      );
      dome.position.y = 0.22;
      const harmika = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.12, 0.24), stoneMat);
      harmika.position.y = 0.72;
      const chhatri = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.04, 16), primaryMat);
      chhatri.position.y = 0.92;
      g.add(drum, dome, harmika, chhatri);
      break;
    }
    case 'travellers-astrolabe': {
      const ring1 = new THREE.Mesh(new THREE.TorusGeometry(0.44, 0.04, 10, 32), primaryMat);
      ring1.position.y = 0.62;
      const ring2 = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.03, 10, 28), stoneMat);
      ring2.position.y = 0.62;
      ring2.rotation.y = Math.PI / 3;
      const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.34, 0.16, 16), darkMat);
      stand.position.y = 0.08;
      g.add(stand, ring1, ring2);
      break;
    }
    case 'bhakti-sufi': {
      const base = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.2, 0.86), stoneMat);
      base.position.y = 0.1;
      const sanctum = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.45, 0.56), darkMat);
      sanctum.position.y = 0.42;
      const dome = new THREE.Mesh(new THREE.SphereGeometry(0.34, 16, 12), primaryMat);
      dome.position.y = 0.74;
      const finial = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.26, 10), primaryMat);
      finial.position.y = 1.15;
      g.add(base, sanctum, dome, finial);
      break;
    }
    case 'vijayanagara-hampi': {
      for (let i = 0; i < 3; i++) {
        const tier = new THREE.Mesh(
          new THREE.BoxGeometry(0.95 - i * 0.22, 0.22, 0.95 - i * 0.22),
          i === 2 ? primaryMat : stoneMat,
        );
        tier.position.y = 0.11 + i * 0.22;
        g.add(tier);
      }
      const pavilion = new THREE.Mesh(new THREE.ConeGeometry(0.26, 0.36, 4), primaryMat);
      pavilion.rotation.y = Math.PI / 4;
      pavilion.position.y = 0.84;
      g.add(pavilion);
      break;
    }
    case 'mughal-agrarian': {
      const terrace = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.18, 0.72), darkMat);
      terrace.position.y = 0.09;
      const field = new THREE.Mesh(
        new THREE.BoxGeometry(0.8, 0.1, 0.58),
        new THREE.MeshStandardMaterial({ color: 0x10b981, roughness: 0.65 }),
      );
      field.position.y = 0.22;
      const coin = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.18, 20), primaryMat);
      coin.position.set(0.18, 0.36, 0);
      g.add(terrace, field, coin);
      break;
    }
    case 'colonial-santhal': {
      const hill = new THREE.Mesh(
        new THREE.ConeGeometry(0.55, 0.68, 6),
        new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.8 }),
      );
      hill.position.set(-0.18, 0.34, 0);
      const ledger = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.48, 0.14), primaryMat);
      ledger.position.set(0.28, 0.26, 0.1);
      g.add(hill, ledger);
      break;
    }
    case 'revolt-1857': {
      const wall = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.52, 0.36), primaryMat);
      wall.position.y = 0.26;
      const towerL = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 0.78, 12), stoneMat);
      towerL.position.set(-0.36, 0.39, 0);
      const towerR = towerL.clone();
      towerR.position.set(0.36, 0.39, 0);
      const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.52, 10), darkMat);
      barrel.rotation.x = Math.PI / 2.6;
      barrel.position.set(0, 0.62, 0.16);
      g.add(wall, towerL, towerR, barrel);
      break;
    }
    case 'gandhi-dandi': {
      const wheel = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.04, 10, 24), primaryMat);
      wheel.position.set(-0.16, 0.52, 0);
      const stand = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.14, 0.38), darkMat);
      stand.position.y = 0.07;
      const salt = new THREE.Mesh(new THREE.ConeGeometry(0.26, 0.42, 5), stoneMat);
      salt.position.set(0.24, 0.32, 0.05);
      g.add(stand, wheel, salt);
      break;
    }
    case 'constitution-hall': {
      const colonnade = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.6, 0.24, 24), stoneMat);
      colonnade.position.y = 0.12;
      for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        const colP = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.05, 0.45, 8), stoneMat);
        colP.position.set(Math.cos(ang) * 0.42, 0.44, Math.sin(ang) * 0.42);
        g.add(colP);
      }
      const dome = new THREE.Mesh(
        new THREE.SphereGeometry(0.42, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.52),
        primaryMat,
      );
      dome.position.y = 0.66;
      g.add(colonnade, dome);
      break;
    }
    default: {
      const gen = buildGeneralMiniLandmark(chapter, primaryMat, stoneMat, darkMat);
      if (gen) return gen;
      break;
    }
  }
  return g;
}

export function buildFullTimelineScene(chapters: HistoryChapter[]): HistorySceneController {
  const root = new THREE.Group();
  const clickables: THREE.Object3D[] = [];
  const meshGroups = new Map<string, THREE.Mesh[]>();
  const textures: THREE.Texture[] = [];
  const anchors: Record<string, THREE.Vector3> = {};

  const curvePoints: THREE.Vector3[] = [];
  const stationRings: { ring: THREE.Mesh; landmark: THREE.Group; baseY: number; idx: number }[] = [];

  chapters.forEach((ch, idx) => {
    const tr = getTimelineStationTransform(idx, chapters.length);
    const [sx, , sz] = tr.position;
    curvePoints.push(new THREE.Vector3(sx, 0.14, sz));

    const station = new THREE.Group();
    station.position.set(sx, 0, sz);

    const plinth = new THREE.Mesh(
      new THREE.CylinderGeometry(0.76, 0.88, 0.24, 24),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.45, metalness: 0.6 }),
    );
    plinth.position.y = 0.12;
    plinth.receiveShadow = true;
    plinth.castShadow = true;
    station.add(plinth);

    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(0.84, 0.032, 10, 36),
      new THREE.MeshStandardMaterial({
        color: new THREE.Color(ch.accentHex),
        emissive: new THREE.Color(ch.accentHex),
        emissiveIntensity: 0.25,
        roughness: 0.25,
        metalness: 0.8,
      }),
    );
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.24;
    station.add(ring);

    const landmark = buildMiniLandmark(ch);
    landmark.position.y = 0.26;
    station.add(landmark);
    root.add(station);

    stationRings.push({ ring, landmark, baseY: 0.26, idx });

    registerInteractive(
      station,
      {
        targetId: ch.id,
        label: `${ch.chapterCode} · ${ch.eraLabel}`,
        subtitle: `${ch.shortTitle} · Click to inspect`,
        kind: 'timeline-chapter',
      },
      clickables,
      meshGroups,
    );
    anchors[ch.id] = new THREE.Vector3(sx, 1.58, sz);
  });

  // Glowing chronological spline ribbon connecting chapters
  const subjectAccent = chapters[0]?.accentHex ?? '#f59e0b';
  const curve = new THREE.CatmullRomCurve3(curvePoints);
  const tube = new THREE.Mesh(
    new THREE.TubeGeometry(curve, 120, 0.045, 10, false),
    new THREE.MeshStandardMaterial({
      color: new THREE.Color(subjectAccent),
      emissive: new THREE.Color(subjectAccent),
      emissiveIntensity: 0.35,
      roughness: 0.25,
      metalness: 0.75,
    }),
  );
  root.add(tube);

  // Flowing time-stream particles along chronological arc
  const streamCount = 36;
  const streamInst = new THREE.InstancedMesh(
    new THREE.SphereGeometry(0.06, 8, 8),
    new THREE.MeshBasicMaterial({ color: 0xfef08a }),
    streamCount,
  );
  streamInst.frustumCulled = false;
  root.add(streamInst);

  return {
    root,
    clickables,
    update: (delta, elapsed, activeThemeIndex) => {
      for (const st of stationRings) {
        const isActive = st.idx === activeThemeIndex;
        st.landmark.rotation.y += delta * (isActive ? 0.55 : 0.18);
        st.landmark.position.y = st.baseY + (isActive ? 0.08 + Math.sin(elapsed * 2.4) * 0.04 : 0);
        const s = isActive ? 1.14 : 0.96;
        st.ring.scale.setScalar(THREE.MathUtils.lerp(st.ring.scale.x, s, Math.min(1, delta * 8)));
      }
      for (let i = 0; i < streamCount; i++) {
        const t = (i / streamCount + elapsed * 0.055) % 1;
        curve.getPointAt(t, _vecA);
        _dummy.position.copy(_vecA);
        _dummy.position.y += 0.06;
        _dummy.scale.setScalar(0.8 + Math.sin(elapsed * 3 + i) * 0.25);
        _dummy.updateMatrix();
        streamInst.setMatrixAt(i, _dummy.matrix);
      }
      streamInst.instanceMatrix.needsUpdate = true;
    },
    setHighlight: (selectedId, hoveredId) => {
      applySelectionHighlight(meshGroups, selectedId, hoveredId, subjectAccent);
    },
    getAnchor: (id) => anchors[id] ?? null,
    dispose: () => disposeSceneResources(root, textures),
  };
}

// ============================================================================
// 2. DEDICATED CHAPTER DIORAMAS FOR ALL 12 HISTORY THEMES
// ============================================================================
export function buildChapterDioramaScene(
  chapter: HistoryChapter,
  maxAnisotropy: number,
): HistorySceneController {
  const root = new THREE.Group();
  const clickables: THREE.Object3D[] = [];
  const meshGroups = new Map<string, THREE.Mesh[]>();
  const textures: THREE.Texture[] = [];
  const anchors: Record<string, THREE.Vector3> = {};
  const topicMap = new Map(chapter.topics.map((t) => [t.id, t]));

  const accentHex = chapter.accentHex;
  const accentCol = new THREE.Color(accentHex).getHex();

  // Optional animated callbacks per chapter diorama
  let customUpdate: ((delta: number, elapsed: number) => void) | null = null;

  const brickTex = createBrickTexture('#b45309', '#451a03', 8, 6);
  brickTex.anisotropy = maxAnisotropy;
  textures.push(brickTex);

  const stageBase = new THREE.Mesh(
    new THREE.BoxGeometry(8.6, 0.24, 6.0),
    new THREE.MeshStandardMaterial({ color: 0x1e2430, roughness: 0.88, metalness: 0.08 }),
  );
  stageBase.position.set(0, 0.12, 0);
  stageBase.receiveShadow = true;
  root.add(stageBase);

  const stoneMat = new THREE.MeshStandardMaterial({ color: 0xd6d3d1, roughness: 0.58, metalness: 0.1 });
  const warmMat = new THREE.MeshStandardMaterial({ color: accentCol, roughness: 0.42, metalness: 0.35 });
  const darkWoodMat = new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.78, metalness: 0.05 });
  const brassMat = new THREE.MeshStandardMaterial({ color: 0xfbbf24, roughness: 0.24, metalness: 0.86 });

  const regTopic = (obj: THREE.Object3D, topicId: string, anchorPos: [number, number, number]) => {
    const t = topicMap.get(topicId) ?? chapter.topics[0];
    registerInteractive(
      obj,
      { targetId: t.id, label: t.title, subtitle: t.marksTag, kind: 'topic' },
      clickables,
      meshGroups,
    );
    anchors[t.id] = new THREE.Vector3(...anchorPos);
  };

  switch (chapter.dioramaKind) {
    // -------------------------------------------------------------------------
    // THEME 01: HARAPPAN CIVILISATION
    // -------------------------------------------------------------------------
    case 'harappan': {
      // 1. Citadel Mound
      const citadelGroup = new THREE.Group();
      const plinth = new THREE.Mesh(
        new THREE.BoxGeometry(3.2, 0.85, 4.8),
        new THREE.MeshStandardMaterial({ color: 0xb45309, map: brickTex, roughness: 0.82 }),
      );
      plinth.position.set(-2.2, 0.66, 0);
      plinth.castShadow = true;
      plinth.receiveShadow = true;
      citadelGroup.add(plinth);

      const wallMat = new THREE.MeshStandardMaterial({ color: 0xd97706, map: brickTex, roughness: 0.72 });
      const bastionCoords: [number, number][] = [
        [-3.65, -2.25],
        [-0.75, -2.25],
        [-3.65, 2.25],
        [-0.75, 2.25],
      ];
      for (const [bx, bz] of bastionCoords) {
        const b = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.62, 0.42), wallMat.clone());
        b.position.set(bx, 1.38, bz);
        b.castShadow = true;
        citadelGroup.add(b);
      }
      const westWall = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.48, 4.6), wallMat.clone());
      westWall.position.set(-3.7, 1.32, 0);
      const eastWall = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.48, 4.6), wallMat.clone());
      eastWall.position.set(-0.7, 1.32, 0);
      citadelGroup.add(westWall, eastWall);
      root.add(citadelGroup);
      regTopic(citadelGroup, 'citadel-mound', [-2.2, 1.9, 1.8]);

      // 2. Great Bath & Warehouse Complex
      const bathAndWare = new THREE.Group();
      const bathGroup = new THREE.Group();
      bathGroup.position.set(-2.2, 1.1, -1.0);
      const rimMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, map: brickTex, roughness: 0.58 });
      const rN = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.24, 0.22), rimMat);
      rN.position.set(0, 0.12, -0.78);
      const rS = rN.clone();
      rS.position.set(0, 0.12, 0.78);
      const rW = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.24, 1.78), rimMat);
      rW.position.set(-0.78, 0.12, 0);
      const rE = rW.clone();
      rE.position.set(0.78, 0.12, 0);
      const waterMesh = new THREE.Mesh(
        new THREE.BoxGeometry(1.32, 0.12, 1.32),
        new THREE.MeshPhysicalMaterial({
          color: 0x06b6d4,
          emissive: 0x0e7490,
          emissiveIntensity: 0.35,
          roughness: 0.12,
          clearcoat: 1.0,
        }),
      );
      waterMesh.position.y = 0.08;
      bathGroup.add(rN, rS, rW, rE, waterMesh);
      for (let s = 0; s < 3; s++) {
        const stepN = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.06, 0.1), brassMat);
        stepN.position.set(0, 0.2 - s * 0.05, -0.6 + s * 0.1);
        const stepS = stepN.clone();
        stepS.position.set(0, 0.2 - s * 0.05, 0.6 - s * 0.1);
        bathGroup.add(stepN, stepS);
      }
      bathAndWare.add(bathGroup);

      // Warehouse brick plinths south of Great Bath
      const wareGroup = new THREE.Group();
      wareGroup.position.set(-2.2, 1.1, 1.25);
      for (let r = 0; r < 2; r++) {
        for (let c = 0; c < 4; c++) {
          const block = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.38, 0.55), rimMat);
          block.position.set(-0.72 + c * 0.48, 0.19, -0.36 + r * 0.72);
          wareGroup.add(block);
        }
      }
      bathAndWare.add(wareGroup);
      root.add(bathAndWare);
      regTopic(bathAndWare, 'great-bath', [-2.2, 1.75, -1.0]);

      // 3. Lower Town Grid, Courtyard Houses & Covered Drains
      const lowerGroup = new THREE.Group();
      const lowerPlinth = new THREE.Mesh(
        new THREE.BoxGeometry(4.4, 0.32, 5.2),
        new THREE.MeshStandardMaterial({ color: 0x44403c, roughness: 0.88 }),
      );
      lowerPlinth.position.set(1.9, 0.4, 0);
      lowerGroup.add(lowerPlinth);

      const streetMat = new THREE.MeshStandardMaterial({ color: 0x57534e, roughness: 0.9 });
      const nsStreet = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.03, 5.0), streetMat);
      nsStreet.position.set(1.85, 0.575, 0);
      const ewStreet = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.03, 0.45), streetMat);
      ewStreet.position.set(1.9, 0.575, 0);
      lowerGroup.add(nsStreet, ewStreet);

      const houseBrickMat = new THREE.MeshStandardMaterial({ color: 0xd97706, map: brickTex, roughness: 0.68 });
      const quads: [number, number][] = [
        [0.85, -1.25],
        [2.85, -1.25],
        [0.85, 1.25],
        [2.85, 1.25],
      ];
      for (const [hx, hz] of quads) {
        const h = new THREE.Group();
        h.position.set(hx, 0.57, hz);
        const wN = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.46, 0.16), houseBrickMat);
        wN.position.set(0, 0.23, -0.62);
        const wS = wN.clone();
        wS.position.set(0, 0.23, 0.62);
        const wW = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.46, 1.38), houseBrickMat);
        wW.position.set(-0.6, 0.23, 0);
        const wE = wW.clone();
        wE.position.set(0.6, 0.23, 0);
        const well = new THREE.Mesh(
          new THREE.CylinderGeometry(0.14, 0.14, 0.18, 12, 1, true),
          new THREE.MeshStandardMaterial({ color: 0xf59e0b, side: THREE.DoubleSide }),
        );
        well.position.set(-0.28, 0.1, 0.28);
        h.add(wN, wS, wW, wE, well);
        lowerGroup.add(h);
      }

      const drainMat = new THREE.MeshStandardMaterial({
        color: 0x0ea5e9,
        emissive: 0x0369a1,
        emissiveIntensity: 0.35,
      });
      const drainNS = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.08, 4.9), drainMat);
      drainNS.position.set(1.62, 0.59, 0);
      lowerGroup.add(drainNS);
      for (let i = -4; i <= 4; i++) {
        const slab = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.04, 0.3), stoneMat);
        slab.position.set(1.62, 0.64, i * 0.52);
        lowerGroup.add(slab);
      }
      root.add(lowerGroup);
      regTopic(lowerGroup, 'lower-town', [1.9, 1.35, 0.2]);

      const dropCount = 16;
      const dropInst = new THREE.InstancedMesh(
        new THREE.SphereGeometry(0.045, 8, 8),
        new THREE.MeshBasicMaterial({ color: 0x38bdf8 }),
        dropCount,
      );
      dropInst.frustumCulled = false;
      root.add(dropInst);

      customUpdate = (_delta, elapsed) => {
        waterMesh.position.y = 0.08 + Math.sin(elapsed * 2.4) * 0.012;
        for (let i = 0; i < dropCount; i++) {
          const t = (i / dropCount + elapsed * 0.25) % 1;
          _dummy.position.set(1.62, 0.61, THREE.MathUtils.lerp(-2.3, 2.3, t));
          _dummy.scale.setScalar(0.9);
          _dummy.updateMatrix();
          dropInst.setMatrixAt(i, _dummy.matrix);
        }
        dropInst.instanceMatrix.needsUpdate = true;
      };
      break;
    }

    // -------------------------------------------------------------------------
    // THEME 02: ASHOKAN PILLAR & MAURYAN CENTRES
    // -------------------------------------------------------------------------
    case 'ashokan-pillar': {
      const pillarGroup = new THREE.Group();
      const base = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.35, 0.32, 24), stoneMat);
      base.position.y = 0.4;
      const shaft = new THREE.Mesh(
        new THREE.CylinderGeometry(0.28, 0.38, 2.6, 24),
        new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.22, metalness: 0.25 }),
      );
      shaft.position.y = 1.85;
      shaft.castShadow = true;
      // Engraved Brahmi bands
      for (let i = 0; i < 3; i++) {
        const band = new THREE.Mesh(new THREE.TorusGeometry(0.35 - i * 0.02, 0.018, 8, 24), brassMat);
        band.rotation.x = Math.PI / 2;
        band.position.y = 1.2 + i * 0.42;
        pillarGroup.add(band);
      }
      const lotusBell = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.26, 0.34, 16), brassMat);
      lotusBell.position.y = 3.25;
      const wheel = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.035, 10, 24), brassMat);
      wheel.position.y = 3.65;
      pillarGroup.add(base, shaft, lotusBell, wheel);
      root.add(pillarGroup);
      regTopic(pillarGroup, 'magadha-prinsep', [0, 2.5, 0]);

      const mauryaGroup = new THREE.Group();
      mauryaGroup.position.set(2.1, 0.24, 0.6);
      const centreCoords: [number, number][] = [
        [0, 0],
        [-0.9, -0.8],
        [0.9, -0.8],
        [-0.9, 0.8],
        [0.9, 0.8],
      ];
      centreCoords.forEach(([cx, cz], idx) => {
        const fort = new THREE.Mesh(
          new THREE.CylinderGeometry(idx === 0 ? 0.36 : 0.22, idx === 0 ? 0.42 : 0.26, idx === 0 ? 0.68 : 0.42, 8),
          idx === 0 ? warmMat : stoneMat,
        );
        fort.position.set(cx, idx === 0 ? 0.34 : 0.21, cz);
        fort.castShadow = true;
        mauryaGroup.add(fort);
      });
      // Copperplate land grant tablet
      const plate = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.08, 0.55), brassMat);
      plate.position.set(0, 0.14, 1.35);
      mauryaGroup.add(plate);
      root.add(mauryaGroup);
      regTopic(mauryaGroup, 'mauryan-administration', [2.1, 1.4, 0.6]);

      customUpdate = (delta) => {
        wheel.rotation.y += delta * 0.55;
      };
      break;
    }

    // -------------------------------------------------------------------------
    // THEME 03: MAHABHARATA CRITICAL EDITION & KINSHIP
    // -------------------------------------------------------------------------
    case 'mahabharata-scroll': {
      const scrollGroup = new THREE.Group();
      scrollGroup.position.set(-1.6, 0.24, 0);
      const lectern = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.55, 1.8), darkWoodMat);
      lectern.position.y = 0.275;
      const parchment = new THREE.Mesh(
        new THREE.BoxGeometry(1.9, 0.08, 1.3),
        new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.72 }),
      );
      parchment.position.set(0, 0.65, 0);
      parchment.rotation.x = 0.16;
      const rollerL = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 1.55, 14), brassMat);
      rollerL.rotation.x = Math.PI / 2;
      rollerL.position.set(-0.98, 0.68, 0);
      const rollerR = rollerL.clone();
      rollerR.position.set(0.98, 0.68, 0);
      // Sanskrit footnote stacks
      for (let i = 0; i < 4; i++) {
        const folio = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.06, 0.35), stoneMat);
        folio.position.set(-0.6 + i * 0.4, 0.72 + (i % 2) * 0.06, 0.35);
        scrollGroup.add(folio);
      }
      scrollGroup.add(lectern, parchment, rollerL, rollerR);
      root.add(scrollGroup);
      regTopic(scrollGroup, 'mahabharata-critical', [-1.6, 1.4, 0]);

      const varnaGroup = new THREE.Group();
      varnaGroup.position.set(1.8, 0.24, 0);
      for (let tier = 0; tier < 4; tier++) {
        const step = new THREE.Mesh(
          new THREE.BoxGeometry(2.2 - tier * 0.38, 0.26, 2.0 - tier * 0.35),
          tier === 3 ? warmMat : stoneMat,
        );
        step.position.y = 0.13 + tier * 0.26;
        step.castShadow = true;
        varnaGroup.add(step);
      }
      // Flexible orbiting Jati guild rings
      const jatiRing = new THREE.Mesh(new THREE.TorusGeometry(1.42, 0.04, 10, 36), brassMat);
      jatiRing.rotation.x = Math.PI / 2.2;
      jatiRing.position.y = 0.85;
      varnaGroup.add(jatiRing);
      root.add(varnaGroup);
      regTopic(varnaGroup, 'varna-kinship', [1.8, 1.5, 0]);

      customUpdate = (delta) => {
        jatiRing.rotation.z += delta * 0.45;
      };
      break;
    }

    // -------------------------------------------------------------------------
    // THEME 04: SANCHI STUPA & BUDDHA/MAHAVIRA TEACHINGS
    // -------------------------------------------------------------------------
    case 'sanchi-stupa': {
      const stupaGroup = new THREE.Group();
      const medhi = new THREE.Mesh(new THREE.CylinderGeometry(1.9, 2.0, 0.46, 36), stoneMat);
      medhi.position.y = 0.47;
      medhi.castShadow = true;
      const anda = new THREE.Mesh(
        new THREE.SphereGeometry(1.55, 32, 20, 0, Math.PI * 2, 0, Math.PI * 0.5),
        new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.62, metalness: 0.08 }),
      );
      anda.position.y = 0.7;
      anda.castShadow = true;
      const harmika = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.32, 0.68), stoneMat);
      harmika.position.y = 2.3;
      const yashti = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 0.78, 12), brassMat);
      yashti.position.y = 2.65;
      for (let u = 0; u < 3; u++) {
        const chhatri = new THREE.Mesh(new THREE.CylinderGeometry(0.38 - u * 0.08, 0.4 - u * 0.08, 0.04, 18), brassMat);
        chhatri.position.y = 2.74 + u * 0.14;
        stupaGroup.add(chhatri);
      }
      // Four cardinal Torana gateways
      const toranaPos: [number, number, number][] = [
        [0, 2.35, 0],
        [0, -2.35, 0],
        [2.35, 0, Math.PI / 2],
        [-2.35, 0, Math.PI / 2],
      ];
      for (const [tx, tz, rotY] of toranaPos) {
        const gate = new THREE.Group();
        gate.position.set(tx, 0.24, tz);
        gate.rotation.y = rotY;
        const pL = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.35, 0.14), stoneMat);
        pL.position.set(-0.42, 0.67, 0);
        const pR = pL.clone();
        pR.position.set(0.42, 0.67, 0);
        for (let b = 0; b < 3; b++) {
          const lintel = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.1, 0.12), warmMat);
          lintel.position.set(0, 1.0 + b * 0.18, 0);
          gate.add(lintel);
        }
        gate.add(pL, pR);
        stupaGroup.add(gate);
      }
      stupaGroup.add(medhi, anda, harmika, yashti);
      root.add(stupaGroup);
      regTopic(stupaGroup, 'sanchi-architecture', [0, 2.7, 0]);

      // Dharmachakra & Chaitya Shrine beside Stupa
      const wheelGroup = new THREE.Group();
      wheelGroup.position.set(2.85, 0.24, 1.35);
      const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.65, 0.3, 18), stoneMat);
      ped.position.y = 0.15;
      const dharmachakra = new THREE.Mesh(new THREE.TorusGeometry(0.52, 0.055, 10, 24), brassMat);
      dharmachakra.position.y = 1.05;
      for (let s = 0; s < 8; s++) {
        const spoke = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 1.02, 8), brassMat);
        spoke.position.y = 1.05;
        spoke.rotation.z = (s / 8) * Math.PI;
        wheelGroup.add(spoke);
      }
      wheelGroup.add(ped, dharmachakra);
      root.add(wheelGroup);
      regTopic(wheelGroup, 'buddha-mahavira', [2.85, 1.6, 1.35]);

      customUpdate = (delta) => {
        wheelGroup.rotation.y += delta * 0.35;
      };
      break;
    }

    // -------------------------------------------------------------------------
    // THEME 05: THROUGH THE EYES OF TRAVELLERS
    // -------------------------------------------------------------------------
    case 'travellers-astrolabe': {
      const astroGroup = new THREE.Group();
      astroGroup.position.set(-1.7, 0.24, 0.2);
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 1.1, 0.28, 24), stoneMat);
      base.position.y = 0.14;
      const outerRing = new THREE.Mesh(new THREE.TorusGeometry(1.05, 0.06, 12, 42), brassMat);
      outerRing.position.y = 1.45;
      const innerRing = new THREE.Mesh(new THREE.TorusGeometry(0.76, 0.045, 12, 36), warmMat);
      innerRing.position.y = 1.45;
      innerRing.rotation.y = Math.PI / 3;
      const pointerBar = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.05, 0.08), brassMat);
      pointerBar.position.y = 1.45;
      pointerBar.rotation.z = 0.48;
      // Kitab-ul-Hind + Rihla volumes at base
      const book = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.14, 0.55), warmMat);
      book.position.set(-0.35, 0.35, 0.45);
      astroGroup.add(base, outerRing, innerRing, pointerBar, book);
      root.add(astroGroup);
      regTopic(astroGroup, 'al-biruni-ibn', [-1.7, 2.1, 0.2]);

      const bernierGroup = new THREE.Group();
      bernierGroup.position.set(1.8, 0.24, -0.2);
      const garden = new THREE.Mesh(
        new THREE.BoxGeometry(2.4, 0.22, 2.4),
        new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.75 }),
      );
      garden.position.y = 0.11;
      const pav = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.75, 1.2), stoneMat);
      pav.position.y = 0.58;
      const dome = new THREE.Mesh(
        new THREE.SphereGeometry(0.62, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.55),
        warmMat,
      );
      dome.position.y = 1.05;
      bernierGroup.add(garden, pav, dome);
      root.add(bernierGroup);
      regTopic(bernierGroup, 'bernier-crown', [1.8, 1.65, -0.2]);

      customUpdate = (delta) => {
        innerRing.rotation.y += delta * 0.5;
        pointerBar.rotation.z = 0.48 + Math.sin(performance.now() * 0.001) * 0.18;
      };
      break;
    }

    // -------------------------------------------------------------------------
    // THEME 06: BHAKTI-SUFI TRADITIONS
    // -------------------------------------------------------------------------
    case 'bhakti-sufi': {
      const mandapaGroup = new THREE.Group();
      mandapaGroup.position.set(-1.7, 0.24, 0.2);
      const plinth = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.28, 2.2), stoneMat);
      plinth.position.y = 0.14;
      for (const px of [-0.75, 0.75]) {
        for (const pz of [-0.75, 0.75]) {
          const p = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, 1.15, 10), stoneMat);
          p.position.set(px, 0.85, pz);
          mandapaGroup.add(p);
        }
      }
      const shikhara = new THREE.Mesh(new THREE.ConeGeometry(0.95, 1.1, 4), warmMat);
      shikhara.rotation.y = Math.PI / 4;
      shikhara.position.y = 1.95;
      const lamp = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.28, 0.55, 14), brassMat);
      lamp.position.set(0, 0.56, 0);
      mandapaGroup.add(plinth, shikhara, lamp);
      root.add(mandapaGroup);
      regTopic(mandapaGroup, 'alvars-virashaivas', [-1.7, 2.2, 0.2]);

      const khanqahGroup = new THREE.Group();
      khanqahGroup.position.set(1.8, 0.24, -0.2);
      const courtyard = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.24, 2.4), stoneMat);
      courtyard.position.y = 0.12;
      const hall = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.88, 1.5), stoneMat);
      hall.position.y = 0.68;
      const dome = new THREE.Mesh(new THREE.SphereGeometry(0.76, 20, 16), warmMat);
      dome.position.y = 1.25;
      const finial = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.42, 10), brassMat);
      finial.position.y = 2.15;
      // Tambura & Langar vessel
      const vessel = new THREE.Mesh(new THREE.SphereGeometry(0.24, 14, 10), brassMat);
      vessel.position.set(-0.65, 0.45, 0.85);
      khanqahGroup.add(courtyard, hall, dome, finial, vessel);
      root.add(khanqahGroup);
      regTopic(khanqahGroup, 'chishti-kabir-nanak', [1.8, 2.2, -0.2]);
      break;
    }

    // -------------------------------------------------------------------------
    // THEME 07: VIJAYANAGARA EMPIRE (HAMPI)
    // -------------------------------------------------------------------------
    case 'vijayanagara-hampi': {
      const royalGroup = new THREE.Group();
      royalGroup.position.set(-1.8, 0.24, 0);
      // Mahanavami Dibba 3 stepped stone tiers
      for (let t = 0; t < 3; t++) {
        const tier = new THREE.Mesh(
          new THREE.BoxGeometry(2.1 - t * 0.42, 0.36, 2.1 - t * 0.42),
          t === 2 ? warmMat : stoneMat,
        );
        tier.position.set(0, 0.18 + t * 0.36, -0.55);
        tier.castShadow = true;
        royalGroup.add(tier);
      }
      // Lotus Mahal Pavilion in front
      const lotusBase = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.22, 1.5), stoneMat);
      lotusBase.position.set(0.1, 0.11, 1.35);
      const lotusBody = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.65, 1.15), warmMat);
      lotusBody.position.set(0.1, 0.54, 1.35);
      const lotusRoof = new THREE.Mesh(new THREE.ConeGeometry(0.68, 0.62, 4), brassMat);
      lotusRoof.rotation.y = Math.PI / 4;
      lotusRoof.position.set(0.1, 1.18, 1.35);
      royalGroup.add(lotusBase, lotusBody, lotusRoof);
      root.add(royalGroup);
      regTopic(royalGroup, 'royal-centre-dibba', [-1.8, 1.75, 0]);

      const sacredGroup = new THREE.Group();
      sacredGroup.position.set(1.9, 0.24, 0);
      // Towering Raya Gopuram
      for (let gTier = 0; gTier < 4; gTier++) {
        const gBox = new THREE.Mesh(
          new THREE.BoxGeometry(1.65 - gTier * 0.28, 0.42, 1.0 - gTier * 0.16),
          gTier % 2 === 0 ? stoneMat : warmMat,
        );
        gBox.position.set(0, 0.21 + gTier * 0.42, -0.65);
        sacredGroup.add(gBox);
      }
      // Vitthala Stone Chariot
      const chariot = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.72, 1.1), warmMat);
      chariot.position.set(0, 0.55, 1.05);
      for (const wx of [-0.52, 0.52]) {
        for (const wz of [0.68, 1.42]) {
          const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.08, 16), brassMat);
          wheel.rotation.z = Math.PI / 2;
          wheel.position.set(wx, 0.24, wz);
          sacredGroup.add(wheel);
        }
      }
      sacredGroup.add(chariot);
      root.add(sacredGroup);
      regTopic(sacredGroup, 'amara-nayaka-sacred', [1.9, 1.95, 0]);
      break;
    }

    // -------------------------------------------------------------------------
    // THEME 08: MUGHAL AGRARIAN SOCIETY
    // -------------------------------------------------------------------------
    case 'mughal-agrarian': {
      const agrarianGroup = new THREE.Group();
      agrarianGroup.position.set(-1.7, 0.24, 0.1);
      const fieldMat = new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.75 });
      for (let t = 0; t < 3; t++) {
        const terrace = new THREE.Mesh(new THREE.BoxGeometry(2.5 - t * 0.5, 0.22, 2.3 - t * 0.45), fieldMat);
        terrace.position.set(0, 0.11 + t * 0.22, 0);
        agrarianGroup.add(terrace);
      }
      // Ain-i Akbari five-book manuscript stack
      const ainDesk = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.35, 0.7), brassMat);
      ainDesk.position.set(0, 0.82, 0);
      agrarianGroup.add(ainDesk);
      root.add(agrarianGroup);
      regTopic(agrarianGroup, 'ain-peasants', [-1.7, 1.55, 0.1]);

      const zamGroup = new THREE.Group();
      zamGroup.position.set(1.8, 0.24, -0.1);
      // Zamindar Qilacha fort + Silver Rupya stack
      const qila = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.85, 1.5), stoneMat);
      qila.position.set(0, 0.425, -0.2);
      const parapet = new THREE.Mesh(new THREE.BoxGeometry(1.65, 0.18, 1.65), warmMat);
      parapet.position.set(0, 0.94, -0.2);
      for (let c = 0; c < 4; c++) {
        const rupya = new THREE.Mesh(
          new THREE.CylinderGeometry(0.36, 0.36, 0.1, 24),
          new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.2, metalness: 0.9 }),
        );
        rupya.position.set(0.55, 0.06 + c * 0.11, 1.05);
        zamGroup.add(rupya);
      }
      zamGroup.add(qila, parapet);
      root.add(zamGroup);
      regTopic(zamGroup, 'zamindars-silver', [1.8, 1.6, -0.1]);
      break;
    }

    // -------------------------------------------------------------------------
    // THEME 09: COLONIALISM & THE COUNTRYSIDE (Zamindar, Jotedar & EIC Revenue Pulse)
    // -------------------------------------------------------------------------
    case 'colonial-santhal': {
      const cutcherryGroup = new THREE.Group();
      cutcherryGroup.position.set(-1.95, 0.24, 0.4);
      const estateBase = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.3, 1.6), stoneMat);
      estateBase.position.y = 0.15;
      const manor = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.85, 1.15), darkWoodMat);
      manor.position.y = 0.72;
      const hourglassTop = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.42, 16), brassMat);
      hourglassTop.rotation.x = Math.PI;
      hourglassTop.position.set(0.75, 1.05, 0.45);
      const hourglassBot = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.42, 16), brassMat);
      hourglassBot.position.set(0.75, 0.65, 0.45);
      cutcherryGroup.add(estateBase, manor, hourglassTop, hourglassBot);
      root.add(cutcherryGroup);
      regTopic(cutcherryGroup, 'permanent-jotedars', [-1.95, 1.85, 0.4]);

      const rajmahalGroup = new THREE.Group();
      rajmahalGroup.position.set(1.95, 0.24, 0.4);
      const hillMat = new THREE.MeshStandardMaterial({ color: 0x166534, roughness: 0.85 });
      const hut = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.6, 1.0), darkWoodMat);
      hut.position.set(-0.35, 0.3, 0.35);
      const hutRoof = new THREE.Mesh(new THREE.ConeGeometry(0.95, 0.55, 4), brassMat);
      hutRoof.position.set(-0.35, 0.85, 0.35);
      hutRoof.rotation.y = Math.PI / 4;
      const hill1 = new THREE.Mesh(new THREE.ConeGeometry(0.85, 1.1, 7), hillMat);
      hill1.position.set(0.6, 0.55, -0.35);
      const boundary = new THREE.Mesh(new THREE.TorusGeometry(1.35, 0.04, 10, 32), warmMat);
      boundary.rotation.x = Math.PI / 2;
      boundary.position.y = 0.14;
      rajmahalGroup.add(hut, hutRoof, hill1, boundary);
      root.add(rajmahalGroup);
      regTopic(rajmahalGroup, 'paharia-santhal', [1.95, 1.85, 0.4]);

      // East India Company Collectorate & Animated Revenue Pulse Flows
      const eicGroup = new THREE.Group();
      eicGroup.position.set(0, 0.24, -1.75);
      const eicHall = new THREE.Mesh(new THREE.BoxGeometry(2.1, 1.05, 1.15), stoneMat);
      eicHall.position.y = 0.525;
      const eicDome = new THREE.Mesh(
        new THREE.SphereGeometry(0.55, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.5),
        brassMat,
      );
      eicDome.position.y = 1.05;
      eicGroup.add(eicHall, eicDome);
      root.add(eicGroup);

      const flowMat = new THREE.MeshStandardMaterial({
        color: 0xfbbf24,
        emissive: 0xf59e0b,
        emissiveIntensity: 0.7,
        roughness: 0.25,
      });
      const revCurveL = new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(-1.95, 1.1, 0.4),
        new THREE.Vector3(-1.1, 2.2, -0.65),
        new THREE.Vector3(-0.25, 1.2, -1.65),
      );
      const revCurveR = new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(1.7, 0.9, 0.55),
        new THREE.Vector3(0.9, 2.0, -0.55),
        new THREE.Vector3(0.25, 1.2, -1.65),
      );
      root.add(new THREE.Mesh(new THREE.TubeGeometry(revCurveL, 24, 0.04, 8, false), brassMat));
      root.add(new THREE.Mesh(new THREE.TubeGeometry(revCurveR, 24, 0.04, 8, false), warmMat));
      const pulseL = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 10), flowMat);
      const pulseR = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 10), flowMat);
      root.add(pulseL, pulseR);
      customUpdate = (_delta, elapsed) => {
        pulseL.position.copy(revCurveL.getPointAt((elapsed * 0.28) % 1));
        pulseR.position.copy(revCurveR.getPointAt((elapsed * 0.28 + 0.5) % 1));
      };
      break;
    }

    // -------------------------------------------------------------------------
    // THEME 10: REBELS & THE RAJ (1857 5-City North India Map & Timeline Arcs)
    // -------------------------------------------------------------------------
    case 'revolt-1857': {
      const mapMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.65, metalness: 0.2 });
      const beaconMat = new THREE.MeshStandardMaterial({
        color: 0xef4444,
        emissive: 0xdc2626,
        emissiveIntensity: 0.75,
        roughness: 0.3,
      });

      const leftGroup = new THREE.Group();
      leftGroup.position.set(0, 0.24, 0);
      const northIndiaSlab = new THREE.Mesh(new THREE.BoxGeometry(5.8, 0.24, 3.8), mapMat);
      northIndiaSlab.position.y = 0.12;
      northIndiaSlab.receiveShadow = true;
      leftGroup.add(northIndiaSlab);

      // Meerut, Delhi, Kanpur, Lucknow, Jhansi
      const stations: { pt: [number, number, number]; h: number }[] = [
        { pt: [-1.45, 0.24, -1.05], h: 0.85 }, // Meerut
        { pt: [-2.05, 0.24, -0.75], h: 1.05 }, // Delhi
        { pt: [0.35, 0.24, -0.05], h: 0.9 },   // Kanpur
        { pt: [1.15, 0.24, -0.45], h: 1.1 },   // Lucknow (Awadh)
        { pt: [-0.45, 0.24, 1.15], h: 0.95 },  // Jhansi
      ];
      const beacons: THREE.Mesh[] = [];
      stations.forEach((st) => {
        const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.2, st.h, 12), warmMat);
        pin.position.set(st.pt[0], st.pt[1] + st.h / 2, st.pt[2]);
        const cap = new THREE.Mesh(new THREE.SphereGeometry(0.18, 12, 10), beaconMat);
        cap.position.set(st.pt[0], st.pt[1] + st.h + 0.12, st.pt[2]);
        beacons.push(cap);
        leftGroup.add(pin, cap);
      });

      const arcs: THREE.QuadraticBezierCurve3[] = [];
      const arcOrbs: THREE.Mesh[] = [];
      for (let i = 0; i < stations.length - 1; i++) {
        const a = new THREE.Vector3(stations[i].pt[0], stations[i].pt[1] + stations[i].h, stations[i].pt[2]);
        const b = new THREE.Vector3(stations[i + 1].pt[0], stations[i + 1].pt[1] + stations[i + 1].h, stations[i + 1].pt[2]);
        const mid = a.clone().lerp(b, 0.5);
        mid.y += 1.0;
        const curve = new THREE.QuadraticBezierCurve3(a, mid, b);
        arcs.push(curve);
        leftGroup.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 22, 0.035, 8, false), brassMat));
        const orb = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 10), beaconMat);
        arcOrbs.push(orb);
        leftGroup.add(orb);
      }
      root.add(leftGroup);
      regTopic(leftGroup, 'awadh-cherry', [-1.25, 1.85, -0.35]);

      const galleryGroup = new THREE.Group();
      galleryGroup.position.set(2.35, 0.24, 0.45);
      for (let i = -1; i <= 1; i += 2) {
        const frame = new THREE.Mesh(new THREE.BoxGeometry(0.95, 1.2, 0.12), brassMat);
        frame.position.set(i * 0.55, 0.72, i * 0.18);
        frame.rotation.y = -i * 0.28;
        const canvas = new THREE.Mesh(new THREE.BoxGeometry(0.76, 1.0, 0.14), stoneMat);
        canvas.position.copy(frame.position);
        canvas.rotation.copy(frame.rotation);
        galleryGroup.add(frame, canvas);
      }
      root.add(galleryGroup);
      regTopic(galleryGroup, 'visual-representations-1857', [2.35, 1.75, 0.45]);

      customUpdate = (_delta, elapsed) => {
        beacons.forEach((b, idx) => {
          const s = 0.85 + Math.sin(elapsed * 3.2 + idx * 1.1) * 0.22;
          b.scale.setScalar(s);
        });
        arcOrbs.forEach((orb, idx) => {
          orb.position.copy(arcs[idx].getPointAt((elapsed * 0.3 + idx * 0.22) % 1));
        });
      };
      break;
    }

    // -------------------------------------------------------------------------
    // THEME 11: MAHATMA GANDHI & NATIONALIST MOVEMENT
    // -------------------------------------------------------------------------
    case 'gandhi-dandi': {
      const charkhaGroup = new THREE.Group();
      charkhaGroup.position.set(-1.7, 0.24, 0.2);
      const bed = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.18, 0.75), darkWoodMat);
      bed.position.y = 0.09;
      const wheel = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.06, 12, 32), brassMat);
      wheel.position.set(-0.45, 0.92, 0);
      for (let s = 0; s < 6; s++) {
        const sp = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 1.32, 8), darkWoodMat);
        sp.position.set(-0.45, 0.92, 0);
        sp.rotation.z = (s / 6) * Math.PI;
        charkhaGroup.add(sp);
      }
      const spindle = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, 0.75, 10), stoneMat);
      spindle.position.set(0.75, 0.52, 0);
      charkhaGroup.add(bed, wheel, spindle);
      root.add(charkhaGroup);
      regTopic(charkhaGroup, 'ncm-chauri', [-1.7, 1.85, 0.2]);

      const dandiGroup = new THREE.Group();
      dandiGroup.position.set(1.8, 0.24, -0.1);
      const shore = new THREE.Mesh(
        new THREE.BoxGeometry(2.3, 0.16, 2.1),
        new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.2 }),
      );
      shore.position.y = 0.08;
      const saltPyramid = new THREE.Mesh(
        new THREE.ConeGeometry(0.85, 1.1, 4),
        new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.35 }),
      );
      saltPyramid.position.set(0.2, 0.7, 0);
      const flagPole = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.75, 8), brassMat);
      flagPole.position.set(-0.7, 0.95, 0.5);
      dandiGroup.add(shore, saltPyramid, flagPole);
      root.add(dandiGroup);
      regTopic(dandiGroup, 'dandi-quit-india', [1.8, 1.75, -0.1]);

      customUpdate = (delta) => {
        wheel.rotation.z -= delta * 1.4;
      };
      break;
    }

    // -------------------------------------------------------------------------
    // THEME 12: FRAMING THE CONSTITUTION
    // -------------------------------------------------------------------------
    case 'constitution-hall': {
      const hallGroup = new THREE.Group();
      hallGroup.position.set(-1.6, 0.24, 0.1);
      for (let tier = 0; tier < 3; tier++) {
        const arc = new THREE.Mesh(
          new THREE.CylinderGeometry(1.4 - tier * 0.28, 1.45 - tier * 0.28, 0.22, 24, 1, false, 0, Math.PI),
          tier === 2 ? warmMat : stoneMat,
        );
        arc.rotation.y = -Math.PI / 2;
        arc.position.y = 0.11 + tier * 0.22;
        hallGroup.add(arc);
      }
      const podium = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.68, 0.55), brassMat);
      podium.position.set(0, 0.34, 0.7);
      hallGroup.add(podium);
      root.add(hallGroup);
      regTopic(hallGroup, 'objectives-voices', [-1.6, 1.55, 0.1]);

      const federalGroup = new THREE.Group();
      federalGroup.position.set(1.8, 0.24, -0.1);
      const pillarPos: [number, string][] = [
        [-0.75, 'Union'],
        [0, 'Concurrent'],
        [0.75, 'State'],
      ];
      pillarPos.forEach(([px], idx) => {
        const h = idx === 0 ? 1.45 : idx === 1 ? 1.25 : 1.1;
        const p = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, h, 14), idx === 0 ? brassMat : stoneMat);
        p.position.set(px, h / 2, -0.2);
        federalGroup.add(p);
      });
      // Illuminated Constitution Codex
      const codex = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.22, 0.85), warmMat);
      codex.position.set(0, 0.16, 0.72);
      federalGroup.add(codex);
      root.add(federalGroup);
      regTopic(federalGroup, 'centre-state-language', [1.8, 1.8, -0.1]);
      break;
    }

    default: {
      const updater = buildGeneralDioramaGeometry(chapter, root, regTopic, {
        stoneMat,
        warmMat,
        darkWoodMat,
        brassMat,
      });
      if (updater) customUpdate = updater;
      break;
    }
  }

  return {
    root,
    clickables,
    update: (delta, elapsed) => {
      if (customUpdate) customUpdate(delta, elapsed);
    },
    setHighlight: (selectedId, hoveredId) => {
      applySelectionHighlight(meshGroups, selectedId, hoveredId, accentHex);
    },
    getAnchor: (id) => anchors[id] ?? null,
    dispose: () => disposeSceneResources(root, textures),
  };
}

// ============================================================================
// 3. INTERACTIVE 3D NCERT HISTORY BOOK (12 FLIPPABLE THEMES)
// ============================================================================
export function buildHistoryBookScene(
  chapters: HistoryChapter[],
  maxAnisotropy: number,
): HistorySceneController {
  const root = new THREE.Group();
  const clickables: THREE.Object3D[] = [];
  const meshGroups = new Map<string, THREE.Mesh[]>();
  const textures: THREE.Texture[] = [];
  const anchors: Record<string, THREE.Vector3> = {};

  const standGroup = new THREE.Group();
  const basePlate = new THREE.Mesh(
    new THREE.CylinderGeometry(1.6, 1.85, 0.14, 32),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.4, metalness: 0.7 }),
  );
  basePlate.position.y = 0.07;
  const stem = new THREE.Mesh(
    new THREE.CylinderGeometry(0.14, 0.2, 0.85, 16),
    new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.25, metalness: 0.85 }),
  );
  stem.position.y = 0.52;
  standGroup.add(basePlate, stem);
  root.add(standGroup);

  const bookRoot = new THREE.Group();
  bookRoot.position.set(0, 1.15, 0.15);
  bookRoot.rotation.x = 0.46;

  const coverMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    roughness: 0.45,
    metalness: 0.35,
    emissive: 0x0f172a,
    emissiveIntensity: 0.2,
  });
  const goldTrimMat = new THREE.MeshStandardMaterial({
    color: 0xf59e0b,
    roughness: 0.22,
    metalness: 0.88,
  });

  const leftBoard = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.09, 3.05), coverMat);
  leftBoard.position.set(-1.25, -0.08, 0);
  const rightBoard = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.09, 3.05), coverMat);
  rightBoard.position.set(1.25, -0.08, 0);
  const spineMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(0.18, 0.18, 3.06, 20, 1, false, Math.PI * 0.5, Math.PI),
    coverMat,
  );
  spineMesh.rotation.x = Math.PI / 2;
  spineMesh.position.set(0, -0.08, 0);
  bookRoot.add(leftBoard, rightBoard, spineMesh);

  const rightTrim = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.1, 3.06), goldTrimMat);
  rightTrim.position.set(2.43, -0.08, 0);
  const leftTrim = rightTrim.clone();
  leftTrim.position.set(-2.43, -0.08, 0);
  bookRoot.add(leftTrim, rightTrim);

  const paperBlockMat = new THREE.MeshStandardMaterial({ color: 0xe2dccb, roughness: 0.82 });
  const rightStack = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.12, 2.86), paperBlockMat);
  rightStack.position.set(1.15, 0.02, 0);
  const leftStack = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.12, 2.86), paperBlockMat);
  leftStack.position.set(-1.15, 0.02, 0);
  bookRoot.add(leftStack, rightStack);

  const ribbon = new THREE.Mesh(
    new THREE.BoxGeometry(0.1, 0.015, 3.35),
    new THREE.MeshStandardMaterial({ color: 0xe11d48, roughness: 0.6 }),
  );
  ribbon.position.set(0.3, 0.09, 0.2);
  bookRoot.add(ribbon);

  const pagePivots: { pivot: THREE.Group; currentAngle: number; chapterId: string }[] = [];
  const pageGeo = new THREE.BoxGeometry(2.12, 0.016, 2.82, 16, 1, 1);
  pageGeo.translate(1.09, 0, 0);

  chapters.forEach((ch, idx) => {
    const pivot = new THREE.Group();
    const stackOffset = (chapters.length - idx) * 0.012;
    pivot.position.set(0, 0.09 + stackOffset, 0);

    const pageTex = createBookPageTexture(ch, idx, chapters.length);
    pageTex.anisotropy = maxAnisotropy;
    textures.push(pageTex);

    const pageTopMat = new THREE.MeshStandardMaterial({
      map: pageTex,
      roughness: 0.72,
      metalness: 0.02,
    });
    const pageSideMat = new THREE.MeshStandardMaterial({ color: 0xf1ece1, roughness: 0.8 });

    const pageMesh = new THREE.Mesh(pageGeo, [
      pageSideMat,
      pageSideMat,
      pageTopMat,
      pageSideMat,
      pageSideMat,
      pageSideMat,
    ]);
    pageMesh.castShadow = true;
    pivot.add(pageMesh);
    bookRoot.add(pivot);

    registerInteractive(
      pageMesh,
      {
        targetId: ch.id,
        label: `${ch.chapterCode} (${ch.eraLabel})`,
        subtitle: `${ch.shortTitle} · Click to open`,
        kind: 'book-page',
      },
      clickables,
      meshGroups,
    );

    anchors[ch.id] = new THREE.Vector3(1.15, 1.5, 0.2);
    pagePivots.push({ pivot, currentAngle: 0, chapterId: ch.id });
  });

  root.add(bookRoot);

  return {
    root,
    clickables,
    update: (delta, elapsed, activeThemeIndex) => {
      bookRoot.position.y = 1.15 + Math.sin(elapsed * 1.4) * 0.02;

      pagePivots.forEach((entry, idx) => {
        const flippedLeft = idx < activeThemeIndex;
        const targetAngle = flippedLeft ? -Math.PI + 0.07 + idx * 0.012 : -idx * 0.01;
        entry.currentAngle = THREE.MathUtils.damp(entry.currentAngle, targetAngle, 6.2, delta);
        entry.pivot.rotation.z = entry.currentAngle;

        const midFlip = Math.sin(Math.abs(entry.currentAngle));
        const baseStackY = 0.09 + (pagePivots.length - idx) * 0.012;
        const leftRestY = 0.09 + idx * 0.012;
        const restY = flippedLeft ? leftRestY : baseStackY;
        entry.pivot.position.y = restY + midFlip * 0.14;
      });
    },
    setHighlight: (selectedId, hoveredId) => {
      applySelectionHighlight(meshGroups, selectedId, hoveredId, chapters[0]?.accentHex ?? '#f59e0b');
    },
    getAnchor: (id) => anchors[id] ?? null,
    dispose: () => {
      pageGeo.dispose();
      disposeSceneResources(root, textures);
    },
  };
}

// ============================================================================
// 4. 3D MIND MAP VISUALIZATION FOR ACTIVE HISTORY CHAPTER
// ============================================================================
export function buildHistoryMindMapScene(chapter: HistoryChapter): HistorySceneController {
  const root = new THREE.Group();
  const clickables: THREE.Object3D[] = [];
  const meshGroups = new Map<string, THREE.Mesh[]>();
  const textures: THREE.Texture[] = [];
  const anchors: Record<string, THREE.Vector3> = {};

  const nodeMap = new Map(chapter.mindMapNodes.map((n) => [n.id, n]));
  const topicMap = new Map(chapter.topics.map((t) => [t.id, t]));

  const categoryColors: Record<'concept' | 'figure' | 'event', number> = {
    concept: new THREE.Color(chapter.accentHex).getHex(),
    figure: 0xfbbf24,
    event: 0x38bdf8,
  };

  const animNodes: { group: THREE.Group; baseY: number; phase: number }[] = [];

  for (let idx = 0; idx < chapter.mindMapNodes.length; idx++) {
    const node = chapter.mindMapNodes[idx];
    const g = new THREE.Group();
    g.position.set(...node.position);

    const col = categoryColors[node.category];
    const mat = new THREE.MeshStandardMaterial({
      color: col,
      emissive: col,
      emissiveIntensity: 0.35,
      roughness: 0.25,
      metalness: 0.45,
    });

    let bodyGeo: THREE.BufferGeometry;
    if (node.category === 'figure') {
      bodyGeo = new THREE.CylinderGeometry(0.24, 0.3, 0.52, 12);
    } else if (node.category === 'event') {
      bodyGeo = new THREE.OctahedronGeometry(0.34, 0);
    } else {
      bodyGeo = new THREE.IcosahedronGeometry(idx === 0 ? 0.44 : 0.32, 1);
    }

    const body = new THREE.Mesh(bodyGeo, mat);
    body.castShadow = true;
    const halo = new THREE.Mesh(
      new THREE.TorusGeometry(idx === 0 ? 0.62 : 0.46, 0.022, 10, 36),
      new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.2, metalness: 0.85 }),
    );
    halo.rotation.x = Math.PI / 2.2;
    g.add(body, halo);
    root.add(g);

    animNodes.push({ group: g, baseY: node.position[1], phase: idx * 0.9 });

    const linkedTopic = topicMap.get(node.topicId);
    registerInteractive(
      g,
      {
        targetId: node.id,
        label: node.label,
        subtitle: `${node.category.toUpperCase()} · ${linkedTopic?.title ?? chapter.title}`,
        kind: 'mindmap-node',
      },
      clickables,
      meshGroups,
    );
    anchors[node.id] = new THREE.Vector3(node.position[0], node.position[1] + 0.55, node.position[2]);
  }

  const curves: THREE.CatmullRomCurve3[] = [];
  for (const node of chapter.mindMapNodes) {
    for (const targetId of node.connectedTo) {
      const target = nodeMap.get(targetId);
      if (!target) continue;
      const p0 = new THREE.Vector3(...node.position);
      const p2 = new THREE.Vector3(...target.position);
      const mid = p0.clone().lerp(p2, 0.5);
      mid.y += 0.32;
      const curve = new THREE.CatmullRomCurve3([p0, mid, p2]);
      curves.push(curve);

      const tube = new THREE.Mesh(
        new THREE.TubeGeometry(curve, 24, 0.02, 8, false),
        new THREE.MeshBasicMaterial({
          color: new THREE.Color(chapter.accentHex),
          transparent: true,
          opacity: 0.42,
        }),
      );
      root.add(tube);
    }
  }

  const pulseCount = Math.max(1, curves.length * 2);
  const pulseInst = new THREE.InstancedMesh(
    new THREE.SphereGeometry(0.05, 8, 8),
    new THREE.MeshBasicMaterial({ color: 0xf8fafc }),
    pulseCount,
  );
  pulseInst.frustumCulled = false;
  if (curves.length > 0) root.add(pulseInst);

  return {
    root,
    clickables,
    update: (delta, elapsed) => {
      for (const n of animNodes) {
        n.group.position.y = n.baseY + Math.sin(elapsed * 1.5 + n.phase) * 0.06;
        n.group.children[0].rotation.y += delta * 0.45;
        n.group.children[1].rotation.z -= delta * 0.35;
      }
      if (curves.length > 0) {
        for (let i = 0; i < pulseCount; i++) {
          const c = curves[i % curves.length];
          const t = (i / pulseCount + elapsed * 0.32) % 1;
          c.getPointAt(t, _vecA);
          _dummy.position.copy(_vecA);
          _dummy.scale.setScalar(0.85 + Math.sin(t * Math.PI) * 0.35);
          _dummy.updateMatrix();
          pulseInst.setMatrixAt(i, _dummy.matrix);
        }
        pulseInst.instanceMatrix.needsUpdate = true;
      }
    },
    setHighlight: (selectedId, hoveredId) => {
      applySelectionHighlight(meshGroups, selectedId, hoveredId, chapter.accentHex);
    },
    getAnchor: (id) => anchors[id] ?? null,
    dispose: () => disposeSceneResources(root, textures),
  };
}
