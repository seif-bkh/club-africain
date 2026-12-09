import { useEffect, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

export type CameraView = "front" | "back" | "iso" | "side" | "collar";
export type ViewerMode = "multiview" | "orbit";

const DIST = 2.52;

const VIEW_POS: Record<CameraView, { pos: [number, number, number]; target: [number, number, number] }> = {
  front: { pos: [0, 0.01, DIST], target: [0, -0.01, 0] },
  back: { pos: [0, 0.01, -DIST], target: [0, -0.01, 0] },
  iso: { pos: [DIST * Math.sin(0.56), 0.04, DIST * Math.cos(0.56)], target: [0, -0.01, 0] },
  side: { pos: [DIST, 0.01, 0], target: [0, -0.01, 0] },
  collar: { pos: [0.38, 0.42, 0.92], target: [0, 0.28, 0] },
};

const MULTI_PANELS: {
  id: CameraView;
  label: string;
  weight: number;
}[] = [
  { id: "front", label: "FRONT VIEW", weight: 0.275 },
  { id: "back", label: "BACK VIEW", weight: 0.275 },
  { id: "iso", label: "3/4 VIEW", weight: 0.265 },
  { id: "side", label: "SIDE VIEW", weight: 0.185 },
];

interface Props {
  glb: ArrayBuffer | null;
  mode: ViewerMode;
  view: CameraView;
  autoRotate: boolean;
  wireframe: boolean;
  /** Baked PBR set for the active kit; null = untextured clay preview. */
  textures?: FabricTextures | null;
  onSelectPanel?: (view: CameraView) => void;
  onProgress?: (msg: string) => void;
}

interface Ctx {
  renderer: THREE.WebGLRenderer;
  scene: THREE.Scene;
  orbitCam: THREE.PerspectiveCamera;
  panelCam: THREE.PerspectiveCamera;
  controls: OrbitControls;
  modelGroup: THREE.Group;
  model: THREE.Object3D | null;
  shadowTex: THREE.CanvasTexture;
}

function createSoftShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const g = canvas.getContext("2d")!;
  const grad = g.createRadialGradient(size / 2, size / 2, size * 0.04, size / 2, size / 2, size * 0.48);
  grad.addColorStop(0.0, "rgba(15, 23, 42, 0.34)");
  grad.addColorStop(0.38, "rgba(15, 23, 42, 0.19)");
  grad.addColorStop(0.72, "rgba(15, 23, 42, 0.05)");
  grad.addColorStop(1.0, "rgba(15, 23, 42, 0.0)");
  g.fillStyle = grad;
  g.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function attachCameraStudioRig(cam: THREE.Camera) {
  // Studio photoshoot softbox rig fixed relative to camera (equivalent to rotating garment on stand)
  const key = new THREE.DirectionalLight(0xffffff, 1.55);
  key.position.set(-1.5, 2.6, 1.9);
  cam.add(key);

  const fill = new THREE.DirectionalLight(0xf8fafc, 0.55);
  fill.position.set(2.1, 0.6, 1.6);
  cam.add(fill);

  const rim = new THREE.DirectionalLight(0xffffff, 0.75);
  rim.position.set(1.2, 2.2, -1.8);
  cam.add(rim);
}

function disposeObject(o: THREE.Object3D) {
  o.traverse((c) => {
    const mesh = c as THREE.Mesh;
    if (mesh.geometry) mesh.geometry.dispose();
    const mat = mesh.material as THREE.Material | THREE.Material[] | undefined;
    if (Array.isArray(mat)) mat.forEach((m) => m.dispose());
    else mat?.dispose();
  });
}

/**
 * Per-part fabric tuning. A jersey is one substrate (brushed polyester) with
 * three different trims, so the atlas is shared and only the surface response
 * changes: rib knit reads matte, the twill tape catches light, the body has a
 * faint satin sheen from the Kelme dry-brush finish.
 */
const FABRIC: Record<string, { roughness: number; sheen: number; sheenColor: number; clearcoat?: number }> = {
  collar_rib: { roughness: 0.92, sheen: 0.55, sheenColor: 0xdfe3e8 },
  neck_tape: { roughness: 0.86, sheen: 0.45, sheenColor: 0xe7e2d6 },
  torso: { roughness: 0.62, sheen: 0.42, sheenColor: 0xffffff, clearcoat: 0.06 },
  sleeve_l: { roughness: 0.64, sheen: 0.42, sheenColor: 0xffffff, clearcoat: 0.06 },
  sleeve_r: { roughness: 0.64, sheen: 0.42, sheenColor: 0xffffff, clearcoat: 0.06 },
};

function fabricFor(name: string) {
  const key = Object.keys(FABRIC).find((k) => name.includes(k));
  return FABRIC[key ?? "torso"] ?? FABRIC.torso;
}

export interface FabricTextures {
  albedo: THREE.Texture;
  normal: THREE.Texture;
  roughness: THREE.Texture;
}

/**
 * Texture-aware material factory. Every mesh keeps its own material instance so
 * the collar can stay matte while the body picks up sheen, but all of them
 * sample the same baked atlas — the UV islands in `kitUV.ts` are what separate
 * the parts, not the material.
 */
function applyFabricMaterial(
  root: THREE.Object3D,
  wireframe: boolean,
  maps: FabricTextures | null
) {
  root.traverse((c) => {
    const mesh = c as THREE.Mesh;
    if (!mesh.isMesh) return;
    const tune = fabricFor(mesh.name);
    const oldMat = mesh.material as THREE.Material | THREE.Material[] | undefined;
    if (Array.isArray(oldMat)) oldMat.forEach((m) => m.dispose());
    else oldMat?.dispose();

    mesh.material = new THREE.MeshPhysicalMaterial({
      color: maps ? 0xffffff : 0xf7f7f9,
      map: maps?.albedo ?? null,
      normalMap: maps?.normal ?? null,
      normalScale: new THREE.Vector2(0.55, 0.55),
      roughnessMap: maps?.roughness ?? null,
      roughness: tune.roughness,
      metalness: 0.0,
      sheen: tune.sheen,
      sheenRoughness: 0.72,
      sheenColor: new THREE.Color(tune.sheenColor),
      clearcoat: tune.clearcoat ?? 0.0,
      clearcoatRoughness: 0.55,
      side: THREE.DoubleSide,
      wireframe,
    });
  });
}

export default function ShirtViewer({ glb, mode, view, autoRotate, wireframe, textures = null, onSelectPanel }: Props) {
  const mountRef = useRef<HTMLDivElement>(null);
  const ctxRef = useRef<Ctx | null>(null);
  const modeRef = useRef<ViewerMode>(mode);
  const texRef = useRef<FabricTextures | null>(textures);
  texRef.current = textures;
  modeRef.current = mode;

  useEffect(() => {
    const mount = mountRef.current!;
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.04;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environmentIntensity = 0.42;

    const hemi = new THREE.HemisphereLight(0xffffff, 0xdbe0e8, 0.45);
    scene.add(hemi);

    const orbitCam = new THREE.PerspectiveCamera(20, 1, 0.05, 30);
    orbitCam.position.set(...VIEW_POS.iso.pos);
    attachCameraStudioRig(orbitCam);
    scene.add(orbitCam);

    const panelCam = new THREE.PerspectiveCamera(20, 1, 0.05, 30);
    attachCameraStudioRig(panelCam);
    scene.add(panelCam);

    const controls = new OrbitControls(orbitCam, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.minDistance = 0.65;
    controls.maxDistance = 5.0;
    controls.target.set(...VIEW_POS.iso.target);
    controls.autoRotateSpeed = 1.5;

    const modelGroup = new THREE.Group();
    scene.add(modelGroup);

    // Floating studio contact shadow beneath the garment
    const shadowTex = createSoftShadowTexture();
    const shadowGeo = new THREE.PlaneGeometry(0.46, 0.29);
    shadowGeo.rotateX(-Math.PI / 2);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
    });
    const shadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
    shadowMesh.position.set(0, -0.43, 0);
    scene.add(shadowMesh);

    let width = 1;
    let height = 1;
    const resize = () => {
      width = Math.max(1, mount.clientWidth);
      height = Math.max(1, mount.clientHeight);
      renderer.setSize(width, height, false);
      orbitCam.aspect = width / height;
      orbitCam.updateProjectionMatrix();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(mount);
    resize();

    let raf = 0;
    const tick = () => {
      if (modeRef.current === "multiview" && width >= 640) {
        renderer.setScissorTest(true);
        // Reserve bottom 54px for typographic view captions
        const viewH = Math.max(1, height - 54);
        let xCursor = 0;
        for (const p of MULTI_PANELS) {
          const subW = Math.max(1, Math.round(width * p.weight));
          const cfg = VIEW_POS[p.id];
          panelCam.aspect = subW / viewH;
          panelCam.position.set(...cfg.pos);
          panelCam.lookAt(...cfg.target);
          panelCam.updateProjectionMatrix();
          panelCam.updateMatrixWorld();

          renderer.setViewport(xCursor, 54, subW, viewH);
          renderer.setScissor(xCursor, 54, subW, viewH);
          renderer.render(scene, panelCam);
          xCursor += subW;
        }
        renderer.setScissorTest(false);
      } else {
        renderer.setScissorTest(false);
        renderer.setViewport(0, 0, width, height);
        orbitCam.aspect = width / height;
        orbitCam.updateProjectionMatrix();
        controls.update();
        renderer.render(scene, orbitCam);
      }
      raf = requestAnimationFrame(tick);
    };
    tick();

    ctxRef.current = {
      renderer,
      scene,
      orbitCam,
      panelCam,
      controls,
      modelGroup,
      model: null,
      shadowTex,
    };

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      controls.dispose();
      if (ctxRef.current?.model) {
        modelGroup.remove(ctxRef.current.model);
        disposeObject(ctxRef.current.model);
      }
      shadowGeo.dispose();
      shadowMat.dispose();
      shadowTex.dispose();
      pmrem.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement);
      ctxRef.current = null;
    };
  }, []);

  // Parse new GLB scene whenever forma-3d rebuilds
  useEffect(() => {
    const cur = ctxRef.current;
    if (!cur || !glb) return;
    let cancelled = false;
    new GLTFLoader().parse(
      glb,
      "",
      (gltf) => {
        if (cancelled || !ctxRef.current) return;
        const obj = gltf.scene;
        applyFabricMaterial(obj, wireframe, texRef.current);
        const box = new THREE.Box3().setFromObject(obj);
        const center = box.getCenter(new THREE.Vector3());
        obj.position.sub(center);

        const c = ctxRef.current;
        if (c.model) {
          c.modelGroup.remove(c.model);
          disposeObject(c.model);
        }
        c.modelGroup.add(obj);
        c.model = obj;
      },
      (err) => console.error("GLB parse error:", err)
    );
    return () => {
      cancelled = true;
    };
  }, [glb]);

  // Toggle wireframe / swap texture set without reloading GLB
  useEffect(() => {
    const cur = ctxRef.current;
    if (cur?.model) applyFabricMaterial(cur.model, wireframe, textures);
  }, [wireframe, textures]);

  // Apply orbit camera preset
  useEffect(() => {
    const cur = ctxRef.current;
    if (!cur) return;
    const cfg = VIEW_POS[view];
    cur.orbitCam.position.set(...cfg.pos);
    cur.controls.target.set(...cfg.target);
    cur.controls.update();
  }, [view]);

  // Turntable toggle in orbit mode
  useEffect(() => {
    const cur = ctxRef.current;
    if (cur) cur.controls.autoRotate = mode === "orbit" && autoRotate;
  }, [autoRotate, mode]);

  return (
    <div
      className="relative h-full w-full select-none overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse at 50% 42%, #f4f5f7 0%, #e9ebee 58%, #dcdfe4 100%)",
      }}
    >
      <div ref={mountRef} className="h-full w-full" />

      {/* Multi-View Prototype Captions & Click-to-Inspect Hotspots */}
      {mode === "multiview" && (
        <>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-[58px] flex-col justify-end pb-2.5 md:flex">
            <div className="flex w-full items-center text-center text-[11px] font-semibold tracking-[0.12em] text-neutral-800">
              {MULTI_PANELS.map((p) => (
                <div key={p.id} style={{ width: `${p.weight * 100}%` }}>
                  {p.label}
                </div>
              ))}
            </div>
            <div className="mt-1.5 text-center text-[10px] font-medium tracking-[0.16em] text-neutral-600">
              3D PRINT MODEL — MULTI-VIEW PROTOTYPE (FORMA-3D MANIFOLD ENGINE)
            </div>
          </div>

          {onSelectPanel && (
            <div className="absolute inset-x-0 top-0 bottom-[58px] hidden md:flex">
              {MULTI_PANELS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  title={`Click to inspect ${p.label} in Interactive 3D Orbit`}
                  onClick={() => onSelectPanel(p.id)}
                  style={{ width: `${p.weight * 100}%` }}
                  className="group relative h-full cursor-zoom-in focus:outline-none"
                >
                  <span className="pointer-events-none absolute top-3 left-1/2 -translate-x-1/2 rounded-full bg-neutral-900/75 px-2.5 py-1 text-[10px] font-medium tracking-wide text-white opacity-0 transition group-hover:opacity-100">
                    Orbit {p.label}
                  </span>
                </button>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
