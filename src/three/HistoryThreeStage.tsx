import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { HistoryChapter, ViewMode } from '../types/cbse';
import {
  buildChapterDioramaScene,
  buildFullTimelineScene,
  buildHistoryBookScene,
  buildHistoryMindMapScene,
  getTimelineStationTransform,
  HistorySceneController,
  InteractiveMeshMeta,
} from './historyScenes';

interface HistoryThreeStageProps {
  allChapters: HistoryChapter[];
  chapter: HistoryChapter;
  activeThemeIndex: number;
  viewMode: ViewMode;
  selectedTopicId: string | null;
  selectedMindMapNodeId: string | null;
  onSelectObject: (meta: InteractiveMeshMeta | null) => void;
  showLabels?: boolean;
  cameraRequest: { position: [number, number, number]; target: [number, number, number]; nonce: number } | null;
}

function detectSoftwareWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(128, 128, 12, 128, 128, 124);
  grad.addColorStop(0, 'rgba(0, 0, 0, 0.58)');
  grad.addColorStop(0.55, 'rgba(0, 0, 0, 0.22)');
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export default function HistoryThreeStage({
  allChapters,
  chapter,
  activeThemeIndex,
  viewMode,
  selectedTopicId,
  selectedMindMapNodeId,
  onSelectObject,
  cameraRequest,
}: HistoryThreeStageProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [contextLost, setContextLost] = useState(false);
  const hoveredIdRef = useRef<string | null>(null);
  const prevViewModeRef = useRef<ViewMode | null>(null);
  const prevChapterIdRef = useRef<string | null>(null);
  const prevSubjectKeyRef = useRef<string | null>(null);

  const stateRef = useRef({
    allChapters,
    chapter,
    activeThemeIndex,
    viewMode,
    selectedTopicId,
    selectedMindMapNodeId,
    onSelectObject,
  });
  stateRef.current = {
    allChapters,
    chapter,
    activeThemeIndex,
    viewMode,
    selectedTopicId,
    selectedMindMapNodeId,
    onSelectObject,
  };

  const sceneApiRef = useRef<{
    scene: THREE.Scene;
    camera: THREE.PerspectiveCamera;
    controls: OrbitControls;
    controller: HistorySceneController | null;
    camTargetPos: THREE.Vector3;
    camTargetLook: THREE.Vector3;
    camTransitionActive: boolean;
    rebuild: (snapCamera?: boolean) => void;
    updateHighlight: () => void;
  } | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();
    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.setSize(container.clientWidth || 800, container.clientHeight || 600);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x090d16);
    scene.fog = new THREE.FogExp2(0x090d16, 0.022);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTex = pmremGenerator.fromScene(roomEnv, 0.04).texture;
    scene.environment = envTex;
    roomEnv.dispose();
    pmremGenerator.dispose();

    const initialTransform = (() => {
      const st = stateRef.current;
      if (st.viewMode === 'timeline') {
        const tr = getTimelineStationTransform(st.activeThemeIndex, st.allChapters.length);
        return { pos: tr.cameraPosition, target: tr.cameraTarget };
      }
      if (st.viewMode === 'book') {
        return { pos: [0, 4.4, 4.6] as [number, number, number], target: [0, 1.05, 0.1] as [number, number, number] };
      }
      if (st.viewMode === 'mindmap') {
        return { pos: [0.3, 4.6, 6.8] as [number, number, number], target: [0, 1.45, 0] as [number, number, number] };
      }
      return {
        pos: st.chapter.defaultCamera.position,
        target: st.chapter.defaultCamera.target,
      };
    })();

    const camera = new THREE.PerspectiveCamera(
      42,
      (container.clientWidth || 800) / Math.max(1, container.clientHeight || 600),
      0.1,
      120,
    );
    camera.position.set(...initialTransform.pos);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.enablePan = true;
    controls.minDistance = 2.6;
    controls.maxDistance = 28;
    controls.maxPolarAngle = Math.PI * 0.49;
    controls.target.set(...initialTransform.target);
    controls.update();

    const hemiLight = new THREE.HemisphereLight(0xfef3c7, 0x0f172a, 0.9);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff4e0, 2.0);
    keyLight.position.set(8, 12, 8);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 36;
    const sd = 12;
    keyLight.shadow.camera.left = -sd;
    keyLight.shadow.camera.right = sd;
    keyLight.shadow.camera.top = sd;
    keyLight.shadow.camera.bottom = -sd;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xf59e0b, 0.72);
    rimLight.position.set(-7, 5, -6);
    scene.add(rimLight);

    const shadowTex = createContactShadowTexture();
    const contactPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(48, 14),
      new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false, opacity: 0.65 }),
    );
    contactPlane.rotation.x = -Math.PI / 2;
    contactPlane.position.y = 0.01;
    scene.add(contactPlane);

    const gridHelper = new THREE.GridHelper(48, 48, 0x334155, 0x1e293b);
    gridHelper.position.y = 0.012;
    const gMat = gridHelper.material as THREE.Material;
    gMat.transparent = true;
    gMat.opacity = 0.24;
    scene.add(gridHelper);

    const floorDisc = new THREE.Mesh(
      new THREE.CircleGeometry(34, 64),
      new THREE.MeshStandardMaterial({ color: 0x0b101b, roughness: 0.92, metalness: 0.08 }),
    );
    floorDisc.rotation.x = -Math.PI / 2;
    floorDisc.receiveShadow = true;
    scene.add(floorDisc);

    const api = {
      scene,
      camera,
      controls,
      controller: null as HistorySceneController | null,
      camTargetPos: new THREE.Vector3(...initialTransform.pos),
      camTargetLook: new THREE.Vector3(...initialTransform.target),
      camTransitionActive: false,
      updateHighlight: () => {
        if (!api.controller) return;
        const st = stateRef.current;
        const selId =
          st.viewMode === 'timeline' || st.viewMode === 'book'
            ? st.chapter.id
            : st.viewMode === 'mindmap'
              ? st.selectedMindMapNodeId
              : st.selectedTopicId;
        api.controller.setHighlight(selId, hoveredIdRef.current);
      },
      rebuild: (snapCamera = false) => {
        if (api.controller) {
          scene.remove(api.controller.root);
          api.controller.dispose();
          api.controller = null;
        }
        const st = stateRef.current;
        let nextCtrl: HistorySceneController;

        if (st.viewMode === 'timeline') {
          nextCtrl = buildFullTimelineScene(st.allChapters);
          const tr = getTimelineStationTransform(st.activeThemeIndex, st.allChapters.length);
          api.camTargetPos.set(...tr.cameraPosition);
          api.camTargetLook.set(...tr.cameraTarget);
        } else if (st.viewMode === 'book') {
          nextCtrl = buildHistoryBookScene(st.allChapters, maxAnisotropy);
          api.camTargetPos.set(0, 4.4, 4.6);
          api.camTargetLook.set(0, 1.05, 0.1);
        } else if (st.viewMode === 'mindmap') {
          nextCtrl = buildHistoryMindMapScene(st.chapter);
          api.camTargetPos.set(0.3, 4.6, 6.8);
          api.camTargetLook.set(0, 1.45, 0);
        } else {
          nextCtrl = buildChapterDioramaScene(st.chapter, maxAnisotropy);
          api.camTargetPos.set(...st.chapter.defaultCamera.position);
          api.camTargetLook.set(...st.chapter.defaultCamera.target);
        }

        api.controller = nextCtrl;
        rimLight.color.set(st.chapter.accentHex);
        scene.add(nextCtrl.root);
        if (snapCamera) {
          camera.position.copy(api.camTargetPos);
          controls.target.copy(api.camTargetLook);
          controls.update();
          api.camTransitionActive = false;
        } else {
          api.camTransitionActive = true;
        }
        api.updateHighlight();
      },
    };
    sceneApiRef.current = api;
    prevViewModeRef.current = stateRef.current.viewMode;
    prevChapterIdRef.current = stateRef.current.chapter.id;
    prevSubjectKeyRef.current = stateRef.current.chapter.subject ?? 'history';
    api.rebuild(true);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const onControlStart = () => {
      api.camTransitionActive = false;
    };
    controls.addEventListener('start', onControlStart);

    const raycaster = new THREE.Raycaster();
    raycaster.layers.set(1);
    const pointer = new THREE.Vector2();
    let downPos = { x: 0, y: 0 };
    let lastHoverTs = 0;

    const updatePointer = (ev: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((ev.clientY - rect.top) / rect.height) * 2 + 1;
    };

    const onPointerDown = (ev: PointerEvent) => {
      downPos = { x: ev.clientX, y: ev.clientY };
    };

    const onPointerMove = (ev: PointerEvent) => {
      const now = performance.now();
      if (now - lastHoverTs < 45) return;
      lastHoverTs = now;
      if (!api.controller) return;

      updatePointer(ev);
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(api.controller.clickables, false);
      if (hits.length > 0) {
        const meta = hits[0].object.userData.meta as InteractiveMeshMeta | undefined;
        if (meta) {
          renderer.domElement.style.cursor = 'pointer';
          if (hoveredIdRef.current !== meta.targetId) {
            hoveredIdRef.current = meta.targetId;
            api.updateHighlight();
          }
          return;
        }
      }

      renderer.domElement.style.cursor = 'grab';
      if (hoveredIdRef.current !== null) {
        hoveredIdRef.current = null;
        api.updateHighlight();
      }
    };

    const onPointerLeave = () => {
      hoveredIdRef.current = null;
      api.updateHighlight();
    };

    const onPointerUp = (ev: PointerEvent) => {
      const dist = Math.hypot(ev.clientX - downPos.x, ev.clientY - downPos.y);
      if (dist > 6 || !api.controller) return;

      updatePointer(ev);
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(api.controller.clickables, false);
      if (hits.length > 0) {
        const meta = hits[0].object.userData.meta as InteractiveMeshMeta | undefined;
        if (meta) {
          stateRef.current.onSelectObject(meta);
          return;
        }
      }
      stateRef.current.onSelectObject(null);
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('pointerleave', onPointerLeave);
    renderer.domElement.addEventListener('pointerup', onPointerUp);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
    };
    const onContextRestored = () => setContextLost(false);
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(1, Math.floor(entry.contentRect.width));
        const h = Math.max(1, Math.floor(entry.contentRect.height));
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
        renderer.render(scene, camera);
      }
    });
    resizeObserver.observe(container);

    let disposed = false;
    let frameId = 0;
    let lastTime = performance.now();
    let elapsed = 0;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const status = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (status === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick() {
      if (disposed) return;
      const now = performance.now();
      const delta = Math.min((now - lastTime) / 1000, 0.08);
      lastTime = now;
      elapsed += delta;
      const st = stateRef.current;

      if (api.camTransitionActive) {
        camera.position.x = THREE.MathUtils.damp(camera.position.x, api.camTargetPos.x, 7.5, delta);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, api.camTargetPos.y, 7.5, delta);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, api.camTargetPos.z, 7.5, delta);

        controls.target.x = THREE.MathUtils.damp(controls.target.x, api.camTargetLook.x, 7.5, delta);
        controls.target.y = THREE.MathUtils.damp(controls.target.y, api.camTargetLook.y, 7.5, delta);
        controls.target.z = THREE.MathUtils.damp(controls.target.z, api.camTargetLook.z, 7.5, delta);

        if (
          camera.position.distanceTo(api.camTargetPos) < 0.02 &&
          controls.target.distanceTo(api.camTargetLook) < 0.02
        ) {
          api.camTransitionActive = false;
        }
      }

      if (api.controller) {
        api.controller.update(delta, elapsed, st.activeThemeIndex);
      }

      controls.update();
      renderer.render(scene, camera);

      if (isSoftwareGl) afterDraw(tick);
      else frameId = requestAnimationFrame(tick);
    }

    if (isSoftwareGl) {
      renderer.render(scene, camera);
      afterDraw(tick);
    } else {
      frameId = requestAnimationFrame(tick);
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      controls.removeEventListener('start', onControlStart);
      controls.dispose();
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerleave', onPointerLeave);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);
      api.controller?.dispose();
      shadowTex.dispose();
      contactPlane.geometry.dispose();
      (contactPlane.material as THREE.Material).dispose();
      gridHelper.geometry.dispose();
      (gridHelper.material as THREE.Material).dispose();
      floorDisc.geometry.dispose();
      (floorDisc.material as THREE.Material).dispose();
      envTex.dispose();
      renderer.dispose();
    };
  }, []);

  // Smart rebuild vs smooth timeline glide
  useEffect(() => {
    const api = sceneApiRef.current;
    if (!api) return;

    const subjectKey = chapter.subject ?? 'history';
    const modeChanged = prevViewModeRef.current !== viewMode;
    const chapterChanged = prevChapterIdRef.current !== chapter.id;
    const subjectChanged = prevSubjectKeyRef.current !== subjectKey;
    prevViewModeRef.current = viewMode;
    prevChapterIdRef.current = chapter.id;
    prevSubjectKeyRef.current = subjectKey;

    if (modeChanged || subjectChanged || (chapterChanged && (viewMode === 'chapter' || viewMode === 'mindmap'))) {
      api.rebuild();
    } else if (chapterChanged && viewMode === 'timeline') {
      const tr = getTimelineStationTransform(activeThemeIndex, allChapters.length);
      api.camTargetPos.set(...tr.cameraPosition);
      api.camTargetLook.set(...tr.cameraTarget);
      api.camTransitionActive = true;
      api.updateHighlight();
    } else if (chapterChanged && viewMode === 'book') {
      api.updateHighlight();
    }
  }, [chapter.id, chapter.subject, viewMode, activeThemeIndex, allChapters.length]);

  useEffect(() => {
    sceneApiRef.current?.updateHighlight();
  }, [selectedTopicId, selectedMindMapNodeId, chapter.id, viewMode]);

  useEffect(() => {
    if (!cameraRequest || !sceneApiRef.current) return;
    sceneApiRef.current.camTargetPos.set(...cameraRequest.position);
    sceneApiRef.current.camTargetLook.set(...cameraRequest.target);
    sceneApiRef.current.camTransitionActive = true;
  }, [cameraRequest]);

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#090d16] select-none">
      <div ref={containerRef} className="w-full h-full" />

      {contextLost && (
        <div className="absolute inset-0 flex items-center justify-center bg-[#090d16] p-6 text-center">
          <div className="max-w-sm rounded-xl border border-white/10 bg-[#111722] p-6">
            <h3 className="font-display text-base font-semibold text-slate-100">WebGL Context Suspended</h3>
            <p className="mt-1.5 text-xs text-slate-400">
              Hardware rendering was paused by the browser. Reload the tab to restore the 3D scene.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
