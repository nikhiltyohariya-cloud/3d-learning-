import * as THREE from 'three';
import { HistoryChapter } from '../types/cbse';

export interface SubjectDioramaMats {
  stoneMat: THREE.MeshStandardMaterial;
  warmMat: THREE.MeshStandardMaterial;
  darkWoodMat: THREE.MeshStandardMaterial;
  brassMat: THREE.MeshStandardMaterial;
}

export function buildGeneralMiniLandmark(
  chapter: HistoryChapter,
  primaryMat: THREE.MeshStandardMaterial,
  stoneMat: THREE.MeshStandardMaterial,
  darkMat: THREE.MeshStandardMaterial,
): THREE.Group | null {
  const g = new THREE.Group();
  switch (chapter.dioramaKind) {
    case 'bipolar-spheres': {
      const sL = new THREE.Mesh(new THREE.SphereGeometry(0.24, 14, 12), primaryMat);
      sL.position.set(-0.28, 0.56, 0);
      const sR = new THREE.Mesh(new THREE.SphereGeometry(0.22, 14, 12), stoneMat);
      sR.position.set(0.28, 0.56, 0);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.03, 8, 28), darkMat);
      ring.rotation.x = Math.PI / 2.6;
      ring.position.y = 0.56;
      g.add(sL, sR, ring);
      return g;
    }
    case 'regional-blocs': {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.04, 8, 24), primaryMat);
      ring.rotation.x = Math.PI / 2;
      ring.position.y = 0.45;
      g.add(ring);
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const node = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 0.36, 8), i % 2 ? stoneMat : primaryMat);
        node.position.set(Math.cos(a) * 0.34, 0.25, Math.sin(a) * 0.34);
        g.add(node);
      }
      return g;
    }
    case 'globe-council': {
      const globe = new THREE.Mesh(new THREE.IcosahedronGeometry(0.34, 1), primaryMat);
      globe.position.y = 0.58;
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.035, 8, 28), stoneMat);
      ring.position.y = 0.58;
      ring.rotation.y = Math.PI / 4;
      const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.3, 0.22, 14), darkMat);
      stand.position.y = 0.11;
      g.add(stand, globe, ring);
      return g;
    }
    case 'earth-canopy': {
      const soil = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.52, 0.16, 18), darkMat);
      soil.position.y = 0.08;
      const tree1 = new THREE.Mesh(new THREE.ConeGeometry(0.26, 0.65, 8), primaryMat);
      tree1.position.set(-0.15, 0.48, 0);
      const tree2 = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.5, 8), stoneMat);
      tree2.position.set(0.2, 0.4, 0.1);
      g.add(soil, tree1, tree2);
      return g;
    }
    case 'parliament-pillars': {
      const base = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.14, 0.65), darkMat);
      base.position.y = 0.07;
      for (let i = 0; i < 4; i++) {
        const col = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 0.55, 10), i === 0 ? primaryMat : stoneMat);
        col.position.set(-0.3 + i * 0.2, 0.42, 0);
        g.add(col);
      }
      const roof = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.1, 0.55), primaryMat);
      roof.position.y = 0.74;
      g.add(base, roof);
      return g;
    }
    case 'federal-mosaic': {
      const positions: [number, number, number][] = [
        [-0.22, 0.22, 0.18],
        [0.22, 0.22, 0.18],
        [-0.22, 0.22, -0.18],
        [0.22, 0.22, -0.18],
      ];
      positions.forEach(([px, py, pz], idx) => {
        const block = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.36 + idx * 0.08, 0.28), idx % 2 === 0 ? primaryMat : stoneMat);
        block.position.set(px, py + idx * 0.04, pz);
        g.add(block);
      });
      return g;
    }
    case 'demographic-terrain': {
      for (let i = 0; i < 4; i++) {
        const h = 0.24 + (i === 1 ? 0.65 : i === 2 ? 0.48 : 0.2);
        const bar = new THREE.Mesh(new THREE.BoxGeometry(0.18, h, 0.45), i % 2 ? stoneMat : primaryMat);
        bar.position.set(-0.33 + i * 0.22, h / 2, 0);
        g.add(bar);
      }
      return g;
    }
    case 'primary-terrace': {
      for (let t = 0; t < 3; t++) {
        const step = new THREE.Mesh(new THREE.BoxGeometry(0.9 - t * 0.22, 0.16, 0.72 - t * 0.16), t === 2 ? primaryMat : stoneMat);
        step.position.y = 0.08 + t * 0.16;
        g.add(step);
      }
      return g;
    }
    case 'industrial-hub': {
      const hall = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.35, 0.56), darkMat);
      hall.position.y = 0.175;
      const stack1 = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.11, 0.68, 12), primaryMat);
      stack1.position.set(-0.22, 0.52, 0);
      const stack2 = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.1, 0.55, 12), stoneMat);
      stack2.position.set(0.18, 0.45, 0);
      g.add(hall, stack1, stack2);
      return g;
    }
    case 'corridor-canal': {
      const bed = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.14, 0.68), darkMat);
      bed.position.y = 0.07;
      const water = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.08, 0.24), primaryMat);
      water.position.y = 0.16;
      const arch = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.045, 8, 20, Math.PI), stoneMat);
      arch.position.y = 0.2;
      g.add(bed, water, arch);
      return g;
    }
    case 'energy-grid': {
      const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.06, 0.86, 10), stoneMat);
      mast.position.y = 0.43;
      const hub = new THREE.Mesh(new THREE.SphereGeometry(0.09, 10, 10), primaryMat);
      hub.position.set(0, 0.86, 0.04);
      const panel = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.06, 0.34), primaryMat);
      panel.position.set(0.22, 0.22, 0.22);
      panel.rotation.x = 0.45;
      g.add(mast, hub, panel);
      return g;
    }
    case 'watershed-valley': {
      const hillL = new THREE.Mesh(new THREE.ConeGeometry(0.36, 0.62, 6), stoneMat);
      hillL.position.set(-0.28, 0.31, -0.1);
      const hillR = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.52, 6), stoneMat);
      hillR.position.set(0.28, 0.26, -0.1);
      const pool = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.12, 16), primaryMat);
      pool.position.set(0, 0.08, 0.22);
      g.add(hillL, hillR, pool);
      return g;
    }
    case 'literary-prism': {
      const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.34, 0.18, 12), darkMat);
      ped.position.y = 0.09;
      const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.34, 0), primaryMat);
      gem.position.y = 0.64;
      g.add(ped, gem);
      return g;
    }
    case 'poetic-sundial': {
      const dial = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.48, 0.1, 20), stoneMat);
      dial.position.y = 0.08;
      const sun = new THREE.Mesh(new THREE.SphereGeometry(0.22, 14, 12), primaryMat);
      sun.position.set(0, 0.65, 0);
      const pointer = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.5, 0.24), darkMat);
      pointer.position.set(0, 0.32, 0);
      pointer.rotation.z = 0.4;
      g.add(dial, sun, pointer);
      return g;
    }
    case 'xanadu-dome': {
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.52, 0.16, 20), darkMat);
      base.position.y = 0.08;
      const dome = new THREE.Mesh(new THREE.SphereGeometry(0.42, 18, 14, 0, Math.PI * 2, 0, Math.PI * 0.55), primaryMat);
      dome.position.y = 0.16;
      const spire = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.32, 6), stoneMat);
      spire.position.y = 0.68;
      g.add(base, dome, spire);
      return g;
    }
    case 'cinema-stage': {
      const screen = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.58, 0.08), darkMat);
      screen.position.y = 0.44;
      const frame = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.42, 0.1), primaryMat);
      frame.position.y = 0.44;
      const base = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.1, 0.35), stoneMat);
      base.position.y = 0.05;
      g.add(base, screen, frame);
      return g;
    }
    case 'dialogue-theatre': {
      const arc = new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.56, 0.26, 18, 1, false, 0, Math.PI), stoneMat);
      arc.rotation.y = -Math.PI / 2;
      arc.position.y = 0.13;
      const stageOrb = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.24, 0.44, 14), primaryMat);
      stageOrb.position.set(0, 0.22, 0.26);
      g.add(arc, stageOrb);
      return g;
    }
    default:
      return null;
  }
}

export function buildGeneralDioramaGeometry(
  chapter: HistoryChapter,
  root: THREE.Group,
  regTopic: (obj: THREE.Object3D, topicId: string, anchorPos: [number, number, number]) => void,
  mats: SubjectDioramaMats,
): ((delta: number, elapsed: number) => void) | null {
  const { stoneMat, warmMat, darkWoodMat, brassMat } = mats;
  const t1 = chapter.topics[0];
  const t2 = chapter.topics[1] ?? chapter.topics[0];
  const cyanMat = new THREE.MeshStandardMaterial({ color: 0x06b6d4, emissive: 0x0e7490, emissiveIntensity: 0.32, roughness: 0.25 });
  const greenMat = new THREE.MeshStandardMaterial({ color: 0x10b981, roughness: 0.55, metalness: 0.12 });
  const violetMat = new THREE.MeshStandardMaterial({ color: 0xa78bfa, emissive: 0x5b21b6, emissiveIntensity: 0.28, roughness: 0.32 });
  const glassMat = new THREE.MeshPhysicalMaterial({ color: 0x7dd3fc, transparent: true, opacity: 0.42, roughness: 0.1, clearcoat: 0.9 });

  // Bespoke Chapter-Specific 3D Spotlight Scenes
  if (chapter.id === 'pol-04-un') {
    const leftGroup = new THREE.Group();
    leftGroup.position.set(-1.8, 0.24, 0.1);
    const core = new THREE.Mesh(new THREE.IcosahedronGeometry(0.75, 1), cyanMat);
    core.position.y = 1.45;
    const p5Ring = new THREE.Group();
    p5Ring.position.y = 1.45;
    p5Ring.add(new THREE.Mesh(new THREE.TorusGeometry(1.38, 0.04, 10, 42), stoneMat));
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      const vetoNode = new THREE.Mesh(new THREE.OctahedronGeometry(0.22, 0), brassMat);
      vetoNode.position.set(Math.cos(a) * 1.38, 0, Math.sin(a) * 1.38);
      p5Ring.add(vetoNode);
    }
    const gaArc = new THREE.Mesh(new THREE.CylinderGeometry(1.25, 1.35, 0.28, 22, 1, false, 0, Math.PI), warmMat);
    gaArc.rotation.y = -Math.PI / 2;
    gaArc.position.y = 0.14;
    leftGroup.add(core, p5Ring, gaArc);
    root.add(leftGroup);
    regTopic(leftGroup, t1.id, [-1.8, 2.35, 0.1]);

    const rightGroup = new THREE.Group();
    rightGroup.position.set(1.85, 0.24, -0.1);
    const secretariat = new THREE.Mesh(new THREE.BoxGeometry(0.65, 1.9, 0.35), glassMat);
    secretariat.position.set(-0.55, 0.95, -0.2);
    const icjBase = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.65, 0.22, 16), darkWoodMat);
    icjBase.position.set(0.55, 0.11, 0.25);
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 1.35, 10), brassMat);
    post.position.set(0.55, 0.78, 0.25);
    const beam = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.06, 0.08), brassMat);
    beam.position.set(0.55, 1.4, 0.25);
    rightGroup.add(secretariat, icjBase, post, beam);
    root.add(rightGroup);
    regTopic(rightGroup, t2.id, [1.85, 2.05, -0.1]);

    return (delta, elapsed) => {
      core.rotation.y += delta * 0.4;
      p5Ring.rotation.y -= delta * 0.45;
      beam.rotation.z = Math.sin(elapsed * 1.4) * 0.09;
    };
  }

  if (chapter.id === 'pol-05-security') {
    const leftGroup = new THREE.Group();
    leftGroup.position.set(-1.75, 0.24, 0.1);
    const globe = new THREE.Mesh(new THREE.SphereGeometry(0.86, 22, 18), cyanMat);
    globe.position.y = 1.35;
    const tradRing = new THREE.Mesh(new THREE.TorusGeometry(1.28, 0.075, 10, 40), stoneMat);
    tradRing.position.y = 1.35;
    tradRing.rotation.x = Math.PI / 2.2;
    const nonTradGroup = new THREE.Group();
    nonTradGroup.position.y = 1.35;
    nonTradGroup.add(new THREE.Mesh(new THREE.TorusGeometry(1.78, 0.045, 10, 44), brassMat));
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2;
      const orb = new THREE.Mesh(new THREE.SphereGeometry(0.18, 12, 10), i === 0 ? warmMat : i === 1 ? greenMat : violetMat);
      orb.position.set(Math.cos(a) * 1.78, 0, Math.sin(a) * 1.78);
      nonTradGroup.add(orb);
    }
    leftGroup.add(globe, tradRing, nonTradGroup);
    root.add(leftGroup);
    regTopic(leftGroup, t1.id, [-1.75, 2.4, 0.1]);

    const rightGroup = new THREE.Group();
    rightGroup.position.set(1.9, 0.24, -0.1);
    const ped = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 1.2, 0.24, 24), darkWoodMat);
    ped.position.y = 0.12;
    rightGroup.add(ped);
    for (let p = 0; p < 4; p++) {
      const ang = (p / 4) * Math.PI * 2 + Math.PI / 4;
      const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, 1.35, 12), p === 0 ? brassMat : stoneMat);
      pillar.position.set(Math.cos(ang) * 0.62, 0.9, Math.sin(ang) * 0.62);
      rightGroup.add(pillar);
    }
    const shield = new THREE.Mesh(new THREE.OctahedronGeometry(0.36, 0), cyanMat);
    shield.position.y = 1.78;
    rightGroup.add(shield);
    root.add(rightGroup);
    regTopic(rightGroup, t2.id, [1.9, 2.15, -0.1]);

    return (delta, elapsed) => {
      globe.rotation.y += delta * 0.35;
      nonTradGroup.rotation.y -= delta * 0.48;
      shield.position.y = 1.78 + Math.sin(elapsed * 2) * 0.08;
    };
  }

  if (chapter.id === 'geo-07-transport') {
    const leftGroup = new THREE.Group();
    leftGroup.position.set(-1.8, 0.24, 0.1);
    const globe = new THREE.Mesh(new THREE.SphereGeometry(1.08, 26, 20), darkWoodMat);
    globe.position.y = 1.32;
    leftGroup.add(globe);
    const arc1 = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(-1.05, 1.55, 0.55),
      new THREE.Vector3(0, 2.55, 1.25),
      new THREE.Vector3(1.05, 1.25, 0.6),
    );
    leftGroup.add(new THREE.Mesh(new THREE.TubeGeometry(arc1, 24, 0.04, 8, false), greenMat));
    const vessel1 = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.14, 0.36), brassMat);
    leftGroup.add(vessel1);
    root.add(leftGroup);
    regTopic(leftGroup, t1.id, [-1.8, 2.45, 0.1]);

    const rightGroup = new THREE.Group();
    rightGroup.position.set(1.85, 0.24, -0.1);
    const bankL = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.48, 0.52), stoneMat);
    bankL.position.set(0, 0.24, -0.78);
    const bankR = bankL.clone();
    bankR.position.set(0, 0.24, 0.78);
    const water = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.24, 0.98), cyanMat);
    water.position.y = 0.15;
    const lockGate = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.85, 1.1), brassMat);
    lockGate.position.set(-0.35, 0.48, 0);
    const ship = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.3, 0.34), warmMat);
    ship.position.set(0.45, 0.38, 0);
    rightGroup.add(bankL, bankR, water, lockGate, ship);
    root.add(rightGroup);
    regTopic(rightGroup, t2.id, [1.85, 1.6, -0.1]);

    return (_delta, elapsed) => {
      vessel1.position.copy(arc1.getPointAt((elapsed * 0.26) % 1));
      ship.position.x = 0.35 + Math.sin(elapsed * 1.1) * 0.38;
    };
  }

  if (chapter.id === 'geo-15-india-transport') {
    const leftGroup = new THREE.Group();
    leftGroup.position.set(-1.65, 0.24, 0.1);
    const mapSlab = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.22, 2.9), darkWoodMat);
    mapSlab.position.y = 0.11;
    leftGroup.add(mapSlab);
    // Delhi, Mumbai, Chennai, Kolkata on 3D India relief
    const gqCities: [number, number, number][] = [
      [-0.15, 0.42, -1.05], // Delhi
      [-0.9, 0.42, 0.05],   // Mumbai
      [0.15, 0.42, 1.05],   // Chennai
      [0.85, 0.42, -0.2],   // Kolkata
    ];
    const gqCurves: THREE.QuadraticBezierCurve3[] = [];
    const gqOrbs: THREE.Mesh[] = [];
    gqCities.forEach((pt, idx) => {
      const node = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, 0.55, 12), brassMat);
      node.position.set(pt[0], 0.45, pt[2]);
      leftGroup.add(node);
      const next = gqCities[(idx + 1) % gqCities.length];
      const curve = new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(...pt),
        new THREE.Vector3((pt[0] + next[0]) / 2, 0.95, (pt[2] + next[2]) / 2),
        new THREE.Vector3(...next),
      );
      gqCurves.push(curve);
      leftGroup.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 20, 0.045, 8, false), greenMat));
      const orb = new THREE.Mesh(new THREE.SphereGeometry(0.1, 10, 10), stoneMat);
      gqOrbs.push(orb);
      leftGroup.add(orb);
    });
    root.add(leftGroup);
    regTopic(leftGroup, t1.id, [-1.65, 1.8, 0.1]);

    const rightGroup = new THREE.Group();
    rightGroup.position.set(1.9, 0.24, -0.1);
    const river = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.18, 0.72), cyanMat);
    river.position.set(0, 0.1, 0.45);
    const barge = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.26, 0.34), warmMat);
    barge.position.set(0, 0.3, 0.45);
    const dish = new THREE.Mesh(new THREE.SphereGeometry(0.62, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.5), brassMat);
    dish.rotation.x = Math.PI * 0.78;
    dish.position.set(0, 1.25, -0.45);
    rightGroup.add(river, barge, dish);
    root.add(rightGroup);
    regTopic(rightGroup, t2.id, [1.9, 1.85, -0.1]);

    return (_delta, elapsed) => {
      gqOrbs.forEach((orb, idx) => {
        orb.position.copy(gqCurves[idx].getPointAt((elapsed * 0.28 + idx * 0.25) % 1));
      });
      barge.position.x = Math.sin(elapsed * 1.1) * 0.55;
    };
  }

  if (
    chapter.id === 'eng-01-sell-dreams' ||
    chapter.id === 'eng-02-eveline' ||
    chapter.id === 'eng-03-wedding-brownsville'
  ) {
    const leftGroup = new THREE.Group();
    leftGroup.position.set(-1.6, 0.24, 0.1);
    // 5-Stage Story Mountain: Exposition -> Rising Action -> Climax -> Falling Action -> Resolution
    const peaks = [0.55, 1.15, 1.95, 1.25, 0.7];
    peaks.forEach((h, idx) => {
      const m = new THREE.Mesh(new THREE.ConeGeometry(0.55, h, 5), idx === 2 ? violetMat : stoneMat);
      m.position.set(-1.2 + idx * 0.6, h / 2, 0);
      leftGroup.add(m);
    });
    const climaxRing = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.045, 10, 26), brassMat);
    climaxRing.position.set(0, 2.25, 0);
    leftGroup.add(climaxRing);
    root.add(leftGroup);
    regTopic(leftGroup, t1.id, [-1.6, 2.45, 0.1]);

    const rightGroup = new THREE.Group();
    rightGroup.position.set(1.9, 0.24, -0.1);
    const desk = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.36, 1.5), darkWoodMat);
    desk.position.y = 0.18;
    const prism = new THREE.Mesh(new THREE.OctahedronGeometry(0.58, 0), violetMat);
    prism.position.y = 1.28;
    const webRing = new THREE.Mesh(new THREE.TorusGeometry(0.92, 0.035, 10, 32), brassMat);
    webRing.position.y = 1.28;
    webRing.rotation.x = Math.PI / 2.4;
    rightGroup.add(desk, prism, webRing);
    root.add(rightGroup);
    regTopic(rightGroup, t2.id, [1.9, 2.15, -0.1]);

    return (delta, elapsed) => {
      climaxRing.rotation.y += delta * 0.7;
      prism.rotation.y += delta * 0.55;
      prism.position.y = 1.28 + Math.sin(elapsed * 1.8) * 0.09;
    };
  }

  switch (chapter.dioramaKind) {
    case 'bipolar-spheres': {
      const leftGroup = new THREE.Group();
      leftGroup.position.set(-1.9, 0.24, 0.1);
      const coreL = new THREE.Mesh(new THREE.SphereGeometry(0.76, 22, 16), warmMat);
      coreL.position.y = 1.25;
      coreL.castShadow = true;
      const orbitRing = new THREE.Mesh(new THREE.TorusGeometry(1.25, 0.035, 10, 36), brassMat);
      orbitRing.rotation.x = Math.PI / 2.3;
      orbitRing.position.y = 1.25;
      const sats: THREE.Mesh[] = [];
      for (let i = 0; i < 6; i++) {
        const sat = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 10), stoneMat);
        leftGroup.add(sat);
        sats.push(sat);
      }
      const wallSlab = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.45, 0.22), darkWoodMat);
      wallSlab.position.set(0, 0.225, 0.9);
      leftGroup.add(coreL, orbitRing, wallSlab);
      root.add(leftGroup);
      regTopic(leftGroup, t1.id, [-1.9, 2.2, 0.1]);

      const rightGroup = new THREE.Group();
      rightGroup.position.set(1.9, 0.24, -0.1);
      const coreR = new THREE.Mesh(new THREE.IcosahedronGeometry(0.84, 1), cyanMat);
      coreR.position.y = 1.25;
      coreR.castShadow = true;
      const pedR = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.95, 0.35, 20), stoneMat);
      pedR.position.y = 0.175;
      const haloR = new THREE.Mesh(new THREE.TorusGeometry(1.18, 0.04, 10, 36), brassMat);
      haloR.position.y = 1.25;
      rightGroup.add(pedR, coreR, haloR);
      root.add(rightGroup);
      regTopic(rightGroup, t2.id, [1.9, 2.25, -0.1]);

      const bridge = new THREE.Mesh(
        new THREE.CylinderGeometry(0.045, 0.045, 3.6, 8),
        brassMat,
      );
      bridge.rotation.z = Math.PI / 2;
      bridge.position.set(0, 1.48, 0);
      root.add(bridge);

      return (delta, elapsed) => {
        coreL.rotation.y += delta * 0.45;
        coreR.rotation.y -= delta * 0.38;
        haloR.rotation.y += delta * 0.5;
        sats.forEach((s, idx) => {
          const a = elapsed * 0.9 + (idx / sats.length) * Math.PI * 2;
          s.position.set(Math.cos(a) * 1.25, 1.25 + Math.sin(a * 2) * 0.18, Math.sin(a) * 1.12);
        });
      };
    }

    case 'regional-blocs': {
      const leftGroup = new THREE.Group();
      leftGroup.position.set(-1.85, 0.24, 0.1);
      const baseL = new THREE.Mesh(new THREE.CylinderGeometry(1.3, 1.45, 0.26, 28), stoneMat);
      baseL.position.y = 0.13;
      const euRing = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.055, 10, 36), cyanMat);
      euRing.rotation.x = Math.PI / 2;
      euRing.position.y = 1.1;
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 0.85, 10), i % 2 ? brassMat : stoneMat);
        pillar.position.set(Math.cos(a) * 0.95, 0.65, Math.sin(a) * 0.95);
        leftGroup.add(pillar);
      }
      leftGroup.add(baseL, euRing);
      root.add(leftGroup);
      regTopic(leftGroup, t1.id, [-1.85, 1.85, 0.1]);

      const rightGroup = new THREE.Group();
      rightGroup.position.set(1.85, 0.24, -0.1);
      for (let tier = 0; tier < 3; tier++) {
        const b = new THREE.Mesh(new THREE.BoxGeometry(2.1 - tier * 0.45, 0.34, 1.9 - tier * 0.4), tier === 2 ? warmMat : stoneMat);
        b.position.y = 0.17 + tier * 0.34;
        b.castShadow = true;
        rightGroup.add(b);
      }
      const spire = new THREE.Mesh(new THREE.ConeGeometry(0.55, 0.72, 6), brassMat);
      spire.position.y = 1.4;
      rightGroup.add(spire);
      root.add(rightGroup);
      regTopic(rightGroup, t2.id, [1.85, 1.9, -0.1]);

      return (delta) => {
        euRing.rotation.z += delta * 0.35;
      };
    }

    case 'globe-council': {
      const leftGroup = new THREE.Group();
      leftGroup.position.set(-1.8, 0.24, 0.1);
      const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.15, 0.28, 24), stoneMat);
      ped.position.y = 0.14;
      const globe = new THREE.Mesh(new THREE.IcosahedronGeometry(0.82, 1), cyanMat);
      globe.position.y = 1.32;
      const meridian = new THREE.Mesh(new THREE.TorusGeometry(1.06, 0.04, 10, 36), brassMat);
      meridian.position.y = 1.32;
      leftGroup.add(ped, globe, meridian);
      root.add(leftGroup);
      regTopic(leftGroup, t1.id, [-1.8, 2.35, 0.1]);

      const rightGroup = new THREE.Group();
      rightGroup.position.set(1.85, 0.24, -0.1);
      const arcBench = new THREE.Mesh(
        new THREE.CylinderGeometry(1.35, 1.45, 0.32, 24, 1, false, 0, Math.PI),
        warmMat,
      );
      arcBench.rotation.y = -Math.PI / 2;
      arcBench.position.y = 0.16;
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 1.4, 12), brassMat);
      post.position.set(0, 0.72, 0.3);
      const beam = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.07, 0.09), brassMat);
      beam.position.set(0, 1.4, 0.3);
      const panL = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.12, 0.14, 14), stoneMat);
      panL.position.set(-0.68, 1.1, 0.3);
      const panR = panL.clone();
      panR.position.set(0.68, 1.1, 0.3);
      rightGroup.add(arcBench, post, beam, panL, panR);
      root.add(rightGroup);
      regTopic(rightGroup, t2.id, [1.85, 1.85, -0.1]);

      return (delta, elapsed) => {
        globe.rotation.y += delta * 0.4;
        meridian.rotation.y -= delta * 0.25;
        beam.rotation.z = Math.sin(elapsed * 1.4) * 0.08;
      };
    }

    case 'earth-canopy': {
      const leftGroup = new THREE.Group();
      leftGroup.position.set(-1.85, 0.24, 0.1);
      const base = new THREE.Mesh(new THREE.CylinderGeometry(1.3, 1.45, 0.28, 24), darkWoodMat);
      base.position.y = 0.14;
      leftGroup.add(base);
      const coords: [number, number, number][] = [
        [-0.45, 1.35, -0.25],
        [0.45, 1.1, -0.3],
        [0, 1.55, 0.35],
        [-0.5, 0.9, 0.45],
      ];
      coords.forEach(([tx, th, tz], idx) => {
        const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.11, th * 0.45, 8), darkWoodMat);
        trunk.position.set(tx, 0.28 + th * 0.2, tz);
        const crown = new THREE.Mesh(new THREE.ConeGeometry(0.45, th * 0.72, 8), idx % 2 ? greenMat : warmMat);
        crown.position.set(tx, 0.28 + th * 0.6, tz);
        leftGroup.add(trunk, crown);
      });
      root.add(leftGroup);
      regTopic(leftGroup, t1.id, [-1.85, 2.05, 0.1]);

      const rightGroup = new THREE.Group();
      rightGroup.position.set(1.85, 0.24, -0.1);
      const core = new THREE.Mesh(new THREE.SphereGeometry(0.72, 22, 16), greenMat);
      core.position.y = 1.05;
      const ozoneDome = new THREE.Mesh(new THREE.SphereGeometry(1.18, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.58), glassMat);
      ozoneDome.position.y = 0.55;
      const ring = new THREE.Mesh(new THREE.TorusGeometry(1.25, 0.04, 10, 32), brassMat);
      ring.rotation.x = Math.PI / 2;
      ring.position.y = 0.2;
      rightGroup.add(core, ozoneDome, ring);
      root.add(rightGroup);
      regTopic(rightGroup, t2.id, [1.85, 2.0, -0.1]);

      return (delta) => {
        core.rotation.y += delta * 0.35;
      };
    }

    case 'parliament-pillars': {
      const leftGroup = new THREE.Group();
      leftGroup.position.set(-1.8, 0.24, 0.1);
      for (let t = 0; t < 3; t++) {
        const arc = new THREE.Mesh(
          new THREE.CylinderGeometry(1.3 - t * 0.28, 1.35 - t * 0.28, 0.24, 24, 1, false, 0, Math.PI),
          t === 2 ? warmMat : stoneMat,
        );
        arc.rotation.y = -Math.PI / 2;
        arc.position.y = 0.12 + t * 0.24;
        leftGroup.add(arc);
      }
      const podium = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.32, 0.72, 12), brassMat);
      podium.position.set(0, 0.36, 0.65);
      leftGroup.add(podium);
      root.add(leftGroup);
      regTopic(leftGroup, t1.id, [-1.8, 1.65, 0.1]);

      const rightGroup = new THREE.Group();
      rightGroup.position.set(1.85, 0.24, -0.1);
      const slab = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.22, 2.1), stoneMat);
      slab.position.y = 0.11;
      const cap = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.2, 1.95), warmMat);
      cap.position.y = 1.62;
      rightGroup.add(slab, cap);
      const pCoords: [number, number][] = [
        [-0.7, -0.6],
        [0.7, -0.6],
        [-0.7, 0.6],
        [0.7, 0.6],
      ];
      pCoords.forEach(([px, pz], idx) => {
        const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 1.3, 14), idx === 0 ? brassMat : stoneMat);
        pillar.position.set(px, 0.87, pz);
        pillar.castShadow = true;
        rightGroup.add(pillar);
      });
      root.add(rightGroup);
      regTopic(rightGroup, t2.id, [1.85, 2.0, -0.1]);
      return null;
    }

    case 'federal-mosaic': {
      const leftGroup = new THREE.Group();
      leftGroup.position.set(-1.8, 0.24, 0.1);
      const plinth = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.2, 2.2), darkWoodMat);
      plinth.position.y = 0.1;
      leftGroup.add(plinth);
      const blocks: [number, number, number][] = [
        [-0.65, 0.85, -0.55],
        [0.65, 1.05, -0.55],
        [-0.65, 0.72, 0.55],
        [0.65, 1.18, 0.55],
      ];
      blocks.forEach(([bx, bh, bz], idx) => {
        const m = new THREE.Mesh(new THREE.BoxGeometry(0.85, bh, 0.82), idx % 2 ? stoneMat : warmMat);
        m.position.set(bx, 0.2 + bh / 2, bz);
        m.castShadow = true;
        leftGroup.add(m);
      });
      root.add(leftGroup);
      regTopic(leftGroup, t1.id, [-1.8, 1.8, 0.1]);

      const rightGroup = new THREE.Group();
      rightGroup.position.set(1.85, 0.24, -0.1);
      const centreCol = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.52, 1.65, 16), brassMat);
      centreCol.position.y = 0.825;
      const halo = new THREE.Mesh(new THREE.TorusGeometry(1.05, 0.045, 10, 32), cyanMat);
      halo.rotation.x = Math.PI / 2;
      halo.position.y = 0.9;
      rightGroup.add(centreCol, halo);
      root.add(rightGroup);
      regTopic(rightGroup, t2.id, [1.85, 2.0, -0.1]);

      return (delta) => {
        halo.rotation.z += delta * 0.45;
      };
    }

    case 'demographic-terrain': {
      const leftGroup = new THREE.Group();
      leftGroup.position.set(-1.8, 0.24, 0.1);
      const deck = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.18, 2.1), stoneMat);
      deck.position.y = 0.09;
      leftGroup.add(deck);
      // 3 stages of demographic transition bars (Birth vs Death vs Net)
      const stageHeights: [number, number, number][] = [
        [1.45, 1.38, 0.35],
        [1.35, 0.45, 1.45],
        [0.42, 0.38, 0.95],
      ];
      stageHeights.forEach(([cbr, cdr, pop], idx) => {
        const sx = -0.78 + idx * 0.78;
        const b1 = new THREE.Mesh(new THREE.BoxGeometry(0.2, cbr, 0.38), warmMat);
        b1.position.set(sx - 0.2, 0.18 + cbr / 2, -0.35);
        const b2 = new THREE.Mesh(new THREE.BoxGeometry(0.2, cdr, 0.38), cyanMat);
        b2.position.set(sx + 0.06, 0.18 + cdr / 2, 0.05);
        const b3 = new THREE.Mesh(new THREE.BoxGeometry(0.2, pop, 0.38), brassMat);
        b3.position.set(sx, 0.18 + pop / 2, 0.55);
        leftGroup.add(b1, b2, b3);
      });
      root.add(leftGroup);
      regTopic(leftGroup, t1.id, [-1.8, 1.95, 0.1]);

      const rightGroup = new THREE.Group();
      rightGroup.position.set(1.85, 0.24, -0.1);
      for (let tier = 0; tier < 5; tier++) {
        const w = 1.9 - tier * 0.32;
        const bar = new THREE.Mesh(new THREE.BoxGeometry(w, 0.26, 1.6 - tier * 0.24), tier % 2 ? stoneMat : greenMat);
        bar.position.y = 0.13 + tier * 0.26;
        bar.castShadow = true;
        rightGroup.add(bar);
      }
      root.add(rightGroup);
      regTopic(rightGroup, t2.id, [1.85, 1.8, -0.1]);
      return null;
    }

    case 'primary-terrace': {
      const leftGroup = new THREE.Group();
      leftGroup.position.set(-1.8, 0.24, 0.1);
      for (let t = 0; t < 4; t++) {
        const step = new THREE.Mesh(new THREE.BoxGeometry(2.5 - t * 0.45, 0.24, 2.3 - t * 0.4), greenMat);
        step.position.y = 0.12 + t * 0.24;
        leftGroup.add(step);
      }
      const canal = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.12, 2.35), cyanMat);
      canal.position.set(0.85, 0.18, 0);
      leftGroup.add(canal);
      root.add(leftGroup);
      regTopic(leftGroup, t1.id, [-1.8, 1.55, 0.1]);

      const rightGroup = new THREE.Group();
      rightGroup.position.set(1.85, 0.24, -0.1);
      const silo = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 1.35, 18), stoneMat);
      silo.position.set(-0.45, 0.675, 0);
      const dome = new THREE.Mesh(new THREE.SphereGeometry(0.45, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.5), brassMat);
      dome.position.set(-0.45, 1.35, 0);
      const barn = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.72, 1.25), warmMat);
      barn.position.set(0.45, 0.36, 0.2);
      rightGroup.add(silo, dome, barn);
      root.add(rightGroup);
      regTopic(rightGroup, t2.id, [1.85, 1.85, -0.1]);
      return null;
    }

    case 'industrial-hub': {
      const leftGroup = new THREE.Group();
      leftGroup.position.set(-1.85, 0.24, 0.1);
      const factory = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.75, 1.8), stoneMat);
      factory.position.y = 0.375;
      const stack1 = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.32, 1.65, 16), darkWoodMat);
      stack1.position.set(-0.55, 0.95, -0.35);
      const stack2 = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.28, 1.4, 16), warmMat);
      stack2.position.set(0.45, 0.85, -0.35);
      leftGroup.add(factory, stack1, stack2);
      root.add(leftGroup);
      regTopic(leftGroup, t1.id, [-1.85, 1.95, 0.1]);

      const rightGroup = new THREE.Group();
      rightGroup.position.set(1.85, 0.24, -0.1);
      const campus = new THREE.Mesh(new THREE.CylinderGeometry(1.25, 1.35, 0.24, 24), greenMat);
      campus.position.y = 0.12;
      const techDome = new THREE.Mesh(new THREE.SphereGeometry(0.82, 22, 16, 0, Math.PI * 2, 0, Math.PI * 0.55), glassMat);
      techDome.position.y = 0.24;
      const ring = new THREE.Mesh(new THREE.TorusGeometry(1.05, 0.04, 10, 32), cyanMat);
      ring.rotation.x = Math.PI / 2;
      ring.position.y = 0.78;
      rightGroup.add(campus, techDome, ring);
      root.add(rightGroup);
      regTopic(rightGroup, t2.id, [1.85, 1.65, -0.1]);

      return (delta) => {
        ring.rotation.z -= delta * 0.5;
      };
    }

    case 'corridor-canal': {
      const leftGroup = new THREE.Group();
      leftGroup.position.set(-1.85, 0.24, 0.1);
      const trackBed = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.24, 1.7), stoneMat);
      trackBed.position.y = 0.12;
      const railL = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.06, 0.08), brassMat);
      railL.position.set(0, 0.27, -0.24);
      const railR = railL.clone();
      railR.position.set(0, 0.27, 0.24);
      const loco = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.58, 0.56), warmMat);
      loco.position.set(0, 0.58, 0);
      leftGroup.add(trackBed, railL, railR, loco);
      root.add(leftGroup);
      regTopic(leftGroup, t1.id, [-1.85, 1.45, 0.1]);

      const rightGroup = new THREE.Group();
      rightGroup.position.set(1.85, 0.24, -0.1);
      const bankL = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.45, 0.55), stoneMat);
      bankL.position.set(0, 0.225, -0.78);
      const bankR = bankL.clone();
      bankR.position.set(0, 0.225, 0.78);
      const water = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.22, 0.95), cyanMat);
      water.position.y = 0.14;
      const lockGate = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.78, 1.1), brassMat);
      lockGate.position.set(-0.35, 0.45, 0);
      const ship = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.3, 0.34), warmMat);
      ship.position.set(0.45, 0.35, 0);
      rightGroup.add(bankL, bankR, water, lockGate, ship);
      root.add(rightGroup);
      regTopic(rightGroup, t2.id, [1.85, 1.5, -0.1]);

      return (_delta, elapsed) => {
        ship.position.x = 0.35 + Math.sin(elapsed * 1.1) * 0.35;
      };
    }

    case 'energy-grid': {
      const leftGroup = new THREE.Group();
      leftGroup.position.set(-1.85, 0.24, 0.1);
      for (let i = 0; i < 3; i++) {
        const seam = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.26, 1.8), i === 1 ? darkWoodMat : stoneMat);
        seam.position.y = 0.13 + i * 0.26;
        leftGroup.add(seam);
      }
      const derrick = new THREE.Mesh(new THREE.ConeGeometry(0.46, 1.4, 4), brassMat);
      derrick.position.y = 1.48;
      leftGroup.add(derrick);
      root.add(leftGroup);
      regTopic(leftGroup, t1.id, [-1.85, 2.35, 0.1]);

      const rightGroup = new THREE.Group();
      rightGroup.position.set(1.85, 0.24, -0.1);
      const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.12, 1.85, 12), stoneMat);
      mast.position.set(-0.35, 0.925, 0);
      const rotor = new THREE.Group();
      rotor.position.set(-0.35, 1.82, 0.12);
      for (let b = 0; b < 3; b++) {
        const blade = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.78, 0.04), warmMat);
        blade.geometry.translate(0, 0.36, 0);
        blade.rotation.z = (b / 3) * Math.PI * 2;
        rotor.add(blade);
      }
      const solar = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.08, 0.85), cyanMat);
      solar.position.set(0.45, 0.45, 0.35);
      solar.rotation.x = 0.48;
      rightGroup.add(mast, rotor, solar);
      root.add(rightGroup);
      regTopic(rightGroup, t2.id, [1.85, 2.35, -0.1]);

      return (delta) => {
        rotor.rotation.z -= delta * 1.9;
      };
    }

    case 'watershed-valley': {
      const leftGroup = new THREE.Group();
      leftGroup.position.set(-1.8, 0.24, 0.1);
      const ridgeL = new THREE.Mesh(new THREE.ConeGeometry(1.05, 1.45, 6), greenMat);
      ridgeL.position.set(-0.35, 0.725, -0.3);
      const ridgeR = new THREE.Mesh(new THREE.ConeGeometry(0.9, 1.15, 6), greenMat);
      ridgeR.position.set(0.45, 0.575, 0.35);
      const checkDam = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.42, 0.24), stoneMat);
      checkDam.position.set(0.1, 0.21, 0.45);
      const pond = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.72, 0.16, 20), cyanMat);
      pond.position.set(0.15, 0.12, -0.1);
      leftGroup.add(ridgeL, ridgeR, checkDam, pond);
      root.add(leftGroup);
      regTopic(leftGroup, t1.id, [-1.8, 1.75, 0.1]);

      const rightGroup = new THREE.Group();
      rightGroup.position.set(1.85, 0.24, -0.1);
      const house = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.88, 1.3), stoneMat);
      house.position.y = 0.44;
      const roof = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.12, 1.42), warmMat);
      roof.position.y = 0.94;
      const tank = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.48, 0.72, 18), cyanMat);
      tank.position.set(0, 0.36, 1.02);
      rightGroup.add(house, roof, tank);
      root.add(rightGroup);
      regTopic(rightGroup, t2.id, [1.85, 1.5, -0.1]);
      return null;
    }

    case 'literary-prism': {
      const leftGroup = new THREE.Group();
      leftGroup.position.set(-1.8, 0.24, 0.1);
      const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.92, 0.45, 18), darkWoodMat);
      ped.position.y = 0.225;
      const prism = new THREE.Mesh(new THREE.OctahedronGeometry(0.78, 0), violetMat);
      prism.position.y = 1.38;
      const ring = new THREE.Mesh(new THREE.TorusGeometry(1.05, 0.035, 10, 36), brassMat);
      ring.rotation.x = Math.PI / 2.4;
      ring.position.y = 1.38;
      leftGroup.add(ped, prism, ring);
      root.add(leftGroup);
      regTopic(leftGroup, t1.id, [-1.8, 2.35, 0.1]);

      const rightGroup = new THREE.Group();
      rightGroup.position.set(1.85, 0.24, -0.1);
      const desk = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.42, 1.6), darkWoodMat);
      desk.position.y = 0.21;
      const folioL = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.1, 1.25), stoneMat);
      folioL.position.set(-0.46, 0.52, 0);
      folioL.rotation.z = -0.16;
      const folioR = folioL.clone();
      folioR.position.set(0.46, 0.52, 0);
      folioR.rotation.z = 0.16;
      rightGroup.add(desk, folioL, folioR);
      root.add(rightGroup);
      regTopic(rightGroup, t2.id, [1.85, 1.35, -0.1]);

      return (delta, elapsed) => {
        prism.rotation.y += delta * 0.6;
        prism.position.y = 1.38 + Math.sin(elapsed * 1.8) * 0.08;
        ring.rotation.z -= delta * 0.4;
      };
    }

    case 'poetic-sundial': {
      const leftGroup = new THREE.Group();
      leftGroup.position.set(-1.8, 0.24, 0.1);
      const dial = new THREE.Mesh(new THREE.CylinderGeometry(1.18, 1.25, 0.22, 32), stoneMat);
      dial.position.y = 0.11;
      const gnomon = new THREE.Mesh(new THREE.BoxGeometry(0.1, 1.15, 0.65), brassMat);
      gnomon.position.set(0, 0.68, 0);
      gnomon.rotation.x = 0.35;
      const sun = new THREE.Mesh(new THREE.SphereGeometry(0.32, 16, 12), warmMat);
      sun.position.set(0, 1.68, -0.2);
      leftGroup.add(dial, gnomon, sun);
      root.add(leftGroup);
      regTopic(leftGroup, t1.id, [-1.8, 2.15, 0.1]);

      const rightGroup = new THREE.Group();
      rightGroup.position.set(1.85, 0.24, -0.1);
      const base = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.2, 1.5), darkWoodMat);
      base.position.y = 0.1;
      const scalePost = new THREE.Mesh(new THREE.BoxGeometry(0.18, 1.65, 0.18), brassMat);
      scalePost.position.set(-0.55, 0.925, 0);
      const crossBar = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.12, 0.14), stoneMat);
      crossBar.position.set(-0.05, 1.5, 0);
      rightGroup.add(base, scalePost, crossBar);
      root.add(rightGroup);
      regTopic(rightGroup, t2.id, [1.85, 1.9, -0.1]);

      return (_delta, elapsed) => {
        sun.position.y = 1.68 + Math.sin(elapsed * 1.4) * 0.14;
      };
    }

    case 'xanadu-dome': {
      const leftGroup = new THREE.Group();
      leftGroup.position.set(-1.75, 0.24, 0.1);
      const plinth = new THREE.Mesh(new THREE.CylinderGeometry(1.32, 1.45, 0.28, 24), stoneMat);
      plinth.position.y = 0.14;
      const dome = new THREE.Mesh(new THREE.SphereGeometry(1.05, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.55), violetMat);
      dome.position.y = 0.28;
      const river = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.08, 2.4), cyanMat);
      river.position.set(0, 0.12, 0.3);
      leftGroup.add(plinth, dome, river);
      root.add(leftGroup);
      regTopic(leftGroup, t1.id, [-1.75, 1.75, 0.1]);

      const rightGroup = new THREE.Group();
      rightGroup.position.set(1.9, 0.24, -0.1);
      for (let i = 0; i < 4; i++) {
        const spire = new THREE.Mesh(new THREE.ConeGeometry(0.42, 1.2 + (i % 2) * 0.5, 5), glassMat);
        spire.position.set(-0.6 + i * 0.42, 0.72, (i % 2 === 0 ? -0.3 : 0.3));
        rightGroup.add(spire);
      }
      const harp = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.045, 10, 24), brassMat);
      harp.position.set(0, 1.55, 0);
      rightGroup.add(harp);
      root.add(rightGroup);
      regTopic(rightGroup, t2.id, [1.9, 2.15, -0.1]);

      return (delta) => {
        harp.rotation.y += delta * 0.55;
      };
    }

    case 'cinema-stage': {
      const leftGroup = new THREE.Group();
      leftGroup.position.set(-1.85, 0.24, 0.1);
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.72, 0.68), darkWoodMat);
      body.position.y = 0.62;
      const reelL = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 0.12, 20), brassMat);
      reelL.rotation.x = Math.PI / 2;
      reelL.position.set(-0.28, 1.28, 0);
      const reelR = reelL.clone();
      reelR.position.set(0.36, 1.28, 0);
      const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, 0.4, 14), stoneMat);
      lens.rotation.z = Math.PI / 2;
      lens.position.set(0.65, 0.62, 0);
      leftGroup.add(body, reelL, reelR, lens);
      root.add(leftGroup);
      regTopic(leftGroup, t1.id, [-1.85, 1.85, 0.1]);

      const rightGroup = new THREE.Group();
      rightGroup.position.set(1.85, 0.24, -0.1);
      const tvStand = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.18, 0.75), stoneMat);
      tvStand.position.y = 0.09;
      const frame = new THREE.Mesh(new THREE.BoxGeometry(1.95, 1.28, 0.14), darkWoodMat);
      frame.position.y = 0.92;
      const screen = new THREE.Mesh(new THREE.BoxGeometry(1.72, 1.05, 0.16), violetMat);
      screen.position.y = 0.92;
      rightGroup.add(tvStand, frame, screen);
      root.add(rightGroup);
      regTopic(rightGroup, t2.id, [1.85, 1.85, -0.1]);

      return (delta) => {
        reelL.rotation.y += delta * 1.4;
        reelR.rotation.y += delta * 1.4;
      };
    }

    case 'dialogue-theatre': {
      const leftGroup = new THREE.Group();
      leftGroup.position.set(-1.8, 0.24, 0.1);
      const wellWall = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.85, 0.75, 20), stoneMat);
      wellWall.position.y = 0.375;
      const water = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.08, 20), cyanMat);
      water.position.y = 0.76;
      const pitcher = new THREE.Mesh(new THREE.SphereGeometry(0.26, 14, 12), brassMat);
      pitcher.position.set(0.55, 0.95, 0.45);
      leftGroup.add(wellWall, water, pitcher);
      root.add(leftGroup);
      regTopic(leftGroup, t1.id, [-1.8, 1.45, 0.1]);

      const rightGroup = new THREE.Group();
      rightGroup.position.set(1.85, 0.24, -0.1);
      for (let t = 0; t < 3; t++) {
        const tier = new THREE.Mesh(
          new THREE.CylinderGeometry(1.25 - t * 0.26, 1.3 - t * 0.26, 0.22, 22, 1, false, 0, Math.PI),
          t === 2 ? warmMat : stoneMat,
        );
        tier.rotation.y = -Math.PI / 2;
        tier.position.y = 0.11 + t * 0.22;
        rightGroup.add(tier);
      }
      const mirror = new THREE.Mesh(new THREE.TorusGeometry(0.54, 0.055, 10, 28), brassMat);
      mirror.position.set(0, 1.15, 0.55);
      const glass = new THREE.Mesh(new THREE.CylinderGeometry(0.49, 0.49, 0.04, 24), glassMat);
      glass.rotation.x = Math.PI / 2;
      glass.position.set(0, 1.15, 0.55);
      rightGroup.add(mirror, glass);
      root.add(rightGroup);
      regTopic(rightGroup, t2.id, [1.85, 1.85, -0.1]);

      return null;
    }

    default:
      return null;
  }
}
