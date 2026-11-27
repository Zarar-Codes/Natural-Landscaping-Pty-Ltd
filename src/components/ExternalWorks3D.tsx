import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { ChevronDown, ChevronUp, Layers, RotateCcw } from 'lucide-react';

export type TradeLayerId = 'all' | 'civil' | 'concrete' | 'landscape' | 'maintenance';
export type CameraPresetId = 'overview' | 'concrete' | 'civil' | 'frontage';

interface TradeMetadata {
  id: Exclude<TradeLayerId, 'all'>;
  label: string;
  accentHex: string;
  summary: string;
  deliverables: string;
}

const TRADE_METADATA: Record<Exclude<TradeLayerId, 'all'>, TradeMetadata> = {
  civil: {
    id: 'civil',
    label: 'Civil & Drainage',
    accentHex: '#879887',
    summary: 'Earthworks, retaining structures, kerb & gutter, and stormwater drainage.',
    deliverables: 'Subgrade prep · Sleeper retaining walls · Stormwater pit & swale · Streetscape verge',
  },
  concrete: {
    id: 'concrete',
    label: 'In-House Concrete',
    accentHex: '#D8D3C8',
    summary: 'Coordinated driveways, pedestrian footpaths, crossovers and entry slabs.',
    deliverables: 'Exposed aggregate driveways · Broom-finished paths · Kerb crossovers · Expansion joints',
  },
  landscape: {
    id: 'landscape',
    label: 'Landscape Construction',
    accentHex: '#3F624B',
    summary: 'Hard and soft landscape packages coordinated across adjoining residential lots.',
    deliverables: 'Boundary fencing · Timber deck & pavers · Buffalo turf · Street trees & native beds',
  },
  maintenance: {
    id: 'maintenance',
    label: 'Handover Maintenance',
    accentHex: '#A7BA9F',
    summary: 'Irrigation checks, pruned hedges and ongoing display/defects-period presentation.',
    deliverables: 'Drip irrigation lines · Hedging & edging · Mulch top-ups · Defects-period care',
  },
};

const CAMERA_PRESETS: Record<
  CameraPresetId,
  { label: string; position: [number, number, number]; target: [number, number, number] }
> = {
  overview: {
    label: 'Estate Overview',
    position: [15.5, 11.5, 17.5],
    target: [0, 1.2, 0.5],
  },
  concrete: {
    label: 'Concrete & Crossover',
    position: [8.5, 5.4, 13.5],
    target: [2.2, 0.4, 4.8],
  },
  civil: {
    label: 'Retaining & Civil',
    position: [-12.5, 7.2, 11.5],
    target: [-3.5, 0.9, -1.2],
  },
  frontage: {
    label: 'Display Frontage',
    position: [2.5, 4.6, 14.5],
    target: [-1.5, 1.4, 1.5],
  },
};

// Reusable scratch objects at module scope (zero GC inside animation loop)
const _v3 = new THREE.Vector3();
const _dummy = new THREE.Object3D();
const _color = new THREE.Color();

function createProceduralTexture(
  kind: 'concrete_agg' | 'concrete_broom' | 'turf' | 'asphalt' | 'timber',
  maxAnisotropy: number
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  if (kind === 'concrete_agg') {
    ctx.fillStyle = '#4c504d';
    ctx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 4200; i++) {
      const x = (i * 73) % 256;
      const y = (i * 137 + Math.floor(i / 40) * 19) % 256;
      const shade = 55 + ((i * 29) % 75);
      ctx.fillStyle = `rgb(${shade}, ${shade + 2}, ${shade - 1})`;
      ctx.fillRect(x, y, (i % 2) + 1, (i % 3 === 0 ? 2 : 1));
    }
    ctx.strokeStyle = 'rgba(30,33,31,0.45)';
    ctx.lineWidth = 2;
    ctx.strokeRect(1, 1, 254, 254);
  } else if (kind === 'concrete_broom') {
    ctx.fillStyle = '#d3cfc7';
    ctx.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y += 2) {
      const tone = 200 + ((y * 17) % 16);
      ctx.fillStyle = `rgba(${tone},${tone - 3},${tone - 9},0.45)`;
      ctx.fillRect(0, y, 256, 1);
    }
    ctx.strokeStyle = 'rgba(130,126,118,0.5)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, 128);
    ctx.lineTo(256, 128);
    ctx.stroke();
  } else if (kind === 'turf') {
    ctx.fillStyle = '#4f6d46';
    ctx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 3600; i++) {
      const x = (i * 61) % 256;
      const y = (i * 113) % 256;
      const g = 92 + ((i * 19) % 36);
      ctx.fillStyle = `rgb(${Math.floor(g * 0.68)}, ${g}, ${Math.floor(g * 0.56)})`;
      ctx.fillRect(x, y, 2, 3);
    }
  } else if (kind === 'asphalt') {
    ctx.fillStyle = '#363a38';
    ctx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 3500; i++) {
      const x = (i * 89) % 256;
      const y = (i * 149) % 256;
      const c = 46 + ((i * 23) % 26);
      ctx.fillStyle = `rgb(${c},${c + 1},${c})`;
      ctx.fillRect(x, y, 1, 1);
    }
  } else {
    ctx.fillStyle = '#7e5c3e';
    ctx.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y += 6) {
      ctx.fillStyle = y % 12 === 0 ? 'rgba(60,40,24,0.22)' : 'rgba(145,108,74,0.16)';
      ctx.fillRect(0, y, 256, 3);
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.anisotropy = maxAnisotropy;
  return texture;
}

export default function ExternalWorks3D() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [activeTrade, setActiveTrade] = useState<TradeLayerId>('all');
  const [explodePercent, setExplodePercent] = useState<number>(0);
  const [activePreset, setActivePreset] = useState<CameraPresetId>('overview');
  const [dockCollapsed, setDockCollapsed] = useState<boolean>(false);
  const [webglUnavailable, setWebglUnavailable] = useState<boolean>(false);

  const stateRef = useRef({
    activeTrade: 'all' as TradeLayerId,
    targetExplode: 0,
    presetGoal: null as { pos: THREE.Vector3; target: THREE.Vector3 } | null,
    requestRender: () => {},
  });

  useEffect(() => {
    stateRef.current.activeTrade = activeTrade;
    stateRef.current.requestRender();
  }, [activeTrade]);

  useEffect(() => {
    stateRef.current.targetExplode = explodePercent / 100;
    stateRef.current.requestRender();
  }, [explodePercent]);

  const selectPreset = (presetId: CameraPresetId) => {
    setActivePreset(presetId);
    const p = CAMERA_PRESETS[presetId];
    stateRef.current.presetGoal = {
      pos: new THREE.Vector3(...p.position),
      target: new THREE.Vector3(...p.target),
    };
    stateRef.current.requestRender();
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Probe WebGL2 & detect software renderer strictly from renderer string
    let isSoftwareGl = false;
    try {
      const probeCanvas = document.createElement('canvas');
      const probeGl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
      if (!probeGl) {
        setWebglUnavailable(true);
        return;
      }
      const ext = probeGl.getExtension('WEBGL_debug_renderer_info');
      const param = ext ? ext.UNMASKED_RENDERER_WEBGL : probeGl.RENDERER;
      const gpu = String(probeGl.getParameter(param) || '');
      probeGl.getExtension('WEBGL_lose_context')?.loseContext();
      isSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    } catch {
      setWebglUnavailable(true);
      return;
    }

    const width = container.clientWidth || 960;
    const height = container.clientHeight || 540;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglUnavailable(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xe8e5dd);
    scene.fog = new THREE.Fog(0xe8e5dd, 34, 78);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 160);
    camera.position.set(...CAMERA_PRESETS.overview.position);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(...CAMERA_PRESETS.overview.target);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.07;
    controls.minDistance = 8;
    controls.maxDistance = 36;
    controls.minPolarAngle = 0.25;
    controls.maxPolarAngle = Math.PI / 2 - 0.06;
    controls.update();

    // Lighting rig: warm key sun + cool HemisphereLight + subtle rim fill
    const hemiLight = new THREE.HemisphereLight(0xd9e8f5, 0x5c5346, 0.78);
    hemiLight.position.set(0, 30, 0);
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight(0xfff1d6, 1.75);
    sunLight.position.set(16, 22, 14);
    sunLight.castShadow = !isSoftwareGl;
    sunLight.shadow.mapSize.width = 1024;
    sunLight.shadow.mapSize.height = 1024;
    sunLight.shadow.camera.near = 2;
    sunLight.shadow.camera.far = 55;
    const d = 17;
    sunLight.shadow.camera.left = -d;
    sunLight.shadow.camera.right = d;
    sunLight.shadow.camera.top = d;
    sunLight.shadow.camera.bottom = -d;
    sunLight.shadow.bias = -0.0005;
    sunLight.shadow.normalBias = 0.02;
    scene.add(sunLight);

    const rimLight = new THREE.DirectionalLight(0xc8d9ea, 0.45);
    rimLight.position.set(-14, 10, -14);
    scene.add(rimLight);

    // Procedural Textures
    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const texAgg = createProceduralTexture('concrete_agg', maxAniso);
    texAgg.repeat.set(3, 5);
    const texBroom = createProceduralTexture('concrete_broom', maxAniso);
    texBroom.repeat.set(8, 2);
    const texTurf = createProceduralTexture('turf', maxAniso);
    texTurf.repeat.set(10, 8);
    const texAsphalt = createProceduralTexture('asphalt', maxAniso);
    texAsphalt.repeat.set(12, 4);
    const texTimber = createProceduralTexture('timber', maxAniso);
    texTimber.repeat.set(2, 2);

    // Shared PBR Material Library
    const matGroundPerimeter = new THREE.MeshStandardMaterial({
      color: 0xd9d5ca,
      roughness: 0.95,
      metalness: 0.0,
    });
    const matAsphalt = new THREE.MeshStandardMaterial({
      map: texAsphalt,
      roughness: 0.9,
      metalness: 0.02,
    });
    const matKerb = new THREE.MeshStandardMaterial({
      color: 0xd0ccc2,
      roughness: 0.85,
      metalness: 0.02,
    });
    const matConcreteAgg = new THREE.MeshStandardMaterial({
      map: texAgg,
      roughness: 0.78,
      metalness: 0.04,
    });
    const matConcreteBroom = new THREE.MeshStandardMaterial({
      map: texBroom,
      roughness: 0.82,
      metalness: 0.02,
    });
    const matSleeper = new THREE.MeshStandardMaterial({
      color: 0x9b9890,
      roughness: 0.88,
      metalness: 0.04,
    });
    const matSteelPost = new THREE.MeshStandardMaterial({
      color: 0x252a27,
      roughness: 0.38,
      metalness: 0.75,
    });
    const matTurf = new THREE.MeshStandardMaterial({
      map: texTurf,
      roughness: 0.92,
      metalness: 0.0,
    });
    const matMulch = new THREE.MeshStandardMaterial({
      color: 0x453528,
      roughness: 0.96,
      metalness: 0.0,
    });
    const matTimber = new THREE.MeshStandardMaterial({
      map: texTimber,
      roughness: 0.72,
      metalness: 0.02,
    });
    const matFencePanel = new THREE.MeshStandardMaterial({
      color: 0x3b403d,
      roughness: 0.55,
      metalness: 0.35,
    });
    const matBuildingRender = new THREE.MeshStandardMaterial({
      color: 0xf0eee8,
      roughness: 0.82,
      metalness: 0.02,
    });
    const matBuildingBrick = new THREE.MeshStandardMaterial({
      color: 0x70665b,
      roughness: 0.88,
      metalness: 0.02,
    });
    const matRoof = new THREE.MeshStandardMaterial({
      color: 0x2c322f,
      roughness: 0.45,
      metalness: 0.45,
    });
    const matGlass = new THREE.MeshPhysicalMaterial({
      color: 0x4f6875,
      roughness: 0.12,
      metalness: 0.1,
      clearcoat: 0.9,
      clearcoatRoughness: 0.1,
    });
    const matIrrigation = new THREE.MeshStandardMaterial({
      color: 0x1b211e,
      roughness: 0.4,
      metalness: 0.15,
    });
    const matHedge = new THREE.MeshStandardMaterial({
      color: 0x34553d,
      roughness: 0.86,
      metalness: 0.0,
    });

    const disposables: { dispose: () => void }[] = [
      texAgg,
      texBroom,
      texTurf,
      texAsphalt,
      texTimber,
      matGroundPerimeter,
      matAsphalt,
      matKerb,
      matConcreteAgg,
      matConcreteBroom,
      matSleeper,
      matSteelPost,
      matTurf,
      matMulch,
      matTimber,
      matFencePanel,
      matBuildingRender,
      matBuildingBrick,
      matRoof,
      matGlass,
      matIrrigation,
      matHedge,
    ];

    const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
      disposables.push(g);
      return g;
    };

    // Extended Horizon Terrain (never a floating slab in an empty void)
    const outerTerrain = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(160, 160)), matGroundPerimeter);
    outerTerrain.rotation.x = -Math.PI / 2;
    outerTerrain.position.y = -0.04;
    outerTerrain.receiveShadow = true;
    scene.add(outerTerrain);

    // Architectural Context Homes (2 Multi-Lot Dwellings, 8-10 parts each)
    const contextGroup = new THREE.Group();
    scene.add(contextGroup);

    const buildModernHome = (xOffset: number, mirrorTimber: boolean) => {
      const home = new THREE.Group();
      home.position.set(xOffset, 0, -2.8);

      // 1. Slab plinth
      const slab = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(7.2, 0.22, 6.2)), matKerb);
      slab.position.set(0, 0.11, 0);
      slab.receiveShadow = true;
      slab.castShadow = true;
      home.add(slab);

      // 2. Ground floor masonry body
      const lowerBody = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(7.0, 2.7, 5.8)), matBuildingBrick);
      lowerBody.position.set(0, 1.57, 0);
      lowerBody.castShadow = true;
      lowerBody.receiveShadow = true;
      home.add(lowerBody);

      // 3. Double garage door with horizontal ribs
      const garageSide = mirrorTimber ? -1.45 : 1.45;
      const garageDoor = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(3.4, 2.15, 0.14)), matRoof);
      garageDoor.position.set(garageSide, 1.28, 2.91);
      garageDoor.castShadow = true;
      home.add(garageDoor);

      // 4. Entry portico frame & glazed door
      const entrySide = mirrorTimber ? 1.8 : -1.8;
      const porticoFrame = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(2.1, 2.6, 0.6)), matBuildingRender);
      porticoFrame.position.set(entrySide, 1.52, 3.0);
      porticoFrame.castShadow = true;
      home.add(porticoFrame);

      const entryGlass = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.3, 2.1, 0.12)), matGlass);
      entryGlass.position.set(entrySide, 1.35, 3.26);
      home.add(entryGlass);

      // 5. Upper storey render volume
      const upperBody = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(6.6, 2.5, 5.2)), matBuildingRender);
      upperBody.position.set(0, 4.15, -0.2);
      upperBody.castShadow = true;
      upperBody.receiveShadow = true;
      home.add(upperBody);

      // 6. Upper architectural timber cladding accent
      const timberAccent = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(2.6, 2.45, 0.18)), matTimber);
      timberAccent.position.set(entrySide, 4.15, 2.42);
      timberAccent.castShadow = true;
      home.add(timberAccent);

      // 7. Upper recessed windows
      const upperWin = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(2.8, 1.25, 0.12)), matGlass);
      upperWin.position.set(garageSide, 4.2, 2.41);
      home.add(upperWin);

      // 8. Pitched / skillion architectural roof + fascia eaves
      const roof = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(7.3, 0.28, 6.1)), matRoof);
      roof.position.set(0, 5.55, -0.15);
      roof.rotation.x = 0.06;
      roof.castShadow = true;
      home.add(roof);

      const fascia = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(7.45, 0.16, 6.25)), matSteelPost);
      fascia.position.set(0, 5.44, -0.15);
      fascia.rotation.x = 0.06;
      home.add(fascia);

      return home;
    };

    contextGroup.add(buildModernHome(-4.5, false));
    contextGroup.add(buildModernHome(4.5, true));

    // =====================================================
    // TRADE LAYER GROUPS (Interactive + Explodable Strata)
    // =====================================================
    const tradeGroups: Record<Exclude<TradeLayerId, 'all'>, THREE.Group> = {
      civil: new THREE.Group(),
      concrete: new THREE.Group(),
      landscape: new THREE.Group(),
      maintenance: new THREE.Group(),
    };

    const baseElevations: Record<Exclude<TradeLayerId, 'all'>, number> = {
      civil: 0,
      concrete: 0,
      landscape: 0,
      maintenance: 0,
    };

    const explodeOffsets: Record<Exclude<TradeLayerId, 'all'>, number> = {
      civil: 0.0,
      concrete: 1.4,
      landscape: 2.8,
      maintenance: 4.1,
    };

    Object.entries(tradeGroups).forEach(([id, group]) => {
      group.userData.tradeId = id;
      scene.add(group);
    });

    // --- 1. CIVIL & DRAINAGE LAYER ---
    const roadMesh = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(26, 0.12, 4.6)), matAsphalt);
    roadMesh.position.set(0, 0.02, 8.2);
    roadMesh.receiveShadow = true;
    tradeGroups.civil.add(roadMesh);

    const kerbLine = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(26, 0.22, 0.42)), matKerb);
    kerbLine.position.set(0, 0.09, 5.8);
    kerbLine.castShadow = true;
    kerbLine.receiveShadow = true;
    tradeGroups.civil.add(kerbLine);

    // Stormwater kerb lintel & grated drainage channel
    const stormGrate = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.4, 0.08, 0.55)), matSteelPost);
    stormGrate.position.set(-0.2, 0.16, 5.95);
    tradeGroups.civil.add(stormGrate);

    // Swale drainage corridor on left boundary
    const swaleBase = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(3.2, 0.06, 12.2)), matSleeper);
    swaleBase.position.set(-10.6, 0.03, -0.4);
    swaleBase.receiveShadow = true;
    tradeGroups.civil.add(swaleBase);

    // Engineered concrete sleeper retaining wall (tiered along left side)
    const wallSleeperCount = 4;
    for (let s = 0; s < wallSleeperCount; s++) {
      const sleeper = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.22, 0.28, 9.6)), matSleeper);
      sleeper.position.set(-8.8, 0.15 + s * 0.29, -1.6);
      sleeper.castShadow = true;
      sleeper.receiveShadow = true;
      tradeGroups.civil.add(sleeper);
    }
    // Steel H-posts for retaining wall
    for (let p = 0; p < 6; p++) {
      const post = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.14, 1.32, 0.14)), matSteelPost);
      post.position.set(-8.8, 0.66, -6.2 + p * 1.85);
      post.castShadow = true;
      tradeGroups.civil.add(post);
    }

    // --- 2. CONCRETE WORKS LAYER ---
    // Continuous council-style broom-finished footpath
    const footpath = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(26, 0.1, 1.55)), matConcreteBroom);
    footpath.position.set(0, 0.1, 4.15);
    footpath.receiveShadow = true;
    footpath.castShadow = true;
    tradeGroups.concrete.add(footpath);

    // Two Exposed Aggregate Driveways + Kerb Crossovers
    [-3.05, 3.05].forEach((dx) => {
      const driveway = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(3.5, 0.12, 3.4)), matConcreteAgg);
      driveway.position.set(dx, 0.12, 1.7);
      driveway.receiveShadow = true;
      driveway.castShadow = true;
      tradeGroups.concrete.add(driveway);

      const crossover = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(3.5, 0.13, 1.05)), matConcreteAgg);
      crossover.position.set(dx, 0.1, 5.45);
      crossover.rotation.x = 0.07;
      crossover.receiveShadow = true;
      crossover.castShadow = true;
      tradeGroups.concrete.add(crossover);
    });

    // Entry paths & outdoor patio slabs
    [-6.3, 6.3].forEach((px) => {
      const entryPath = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.3, 0.12, 3.4)), matConcreteBroom);
      entryPath.position.set(px, 0.12, 1.7);
      entryPath.receiveShadow = true;
      entryPath.castShadow = true;
      tradeGroups.concrete.add(entryPath);
    });

    // --- 3. LANDSCAPE CONSTRUCTION LAYER ---
    // Front lawns & nature strip verges (turf raised slightly above terrain to prevent z-fighting)
    const vergeLeft = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(7.2, 0.08, 0.9)), matTurf);
    vergeLeft.position.set(-8.6, 0.08, 5.38);
    vergeLeft.receiveShadow = true;
    tradeGroups.landscape.add(vergeLeft);

    const vergeCenter = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(2.5, 0.08, 0.9)), matTurf);
    vergeCenter.position.set(0, 0.08, 5.38);
    vergeCenter.receiveShadow = true;
    tradeGroups.landscape.add(vergeCenter);

    const vergeRight = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(7.2, 0.08, 0.9)), matTurf);
    vergeRight.position.set(8.6, 0.08, 5.38);
    vergeRight.receiveShadow = true;
    tradeGroups.landscape.add(vergeRight);

    // Front Lot Lawn Pads
    [-6.3, 0, 6.3].forEach((lx, idx) => {
      const w = idx === 1 ? 2.4 : 2.5;
      const lawn = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(w, 0.08, 2.2)), matTurf);
      lawn.position.set(lx, 0.09, 2.3);
      lawn.receiveShadow = true;
      tradeGroups.landscape.add(lawn);
    });

    // Mulched Garden Beds
    [-6.4, 0, 6.4].forEach((bx, idx) => {
      const w = idx === 1 ? 2.4 : 2.3;
      const bed = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(w, 0.12, 1.1)), matMulch);
      bed.position.set(bx, 0.1, 0.65);
      bed.receiveShadow = true;
      tradeGroups.landscape.add(bed);
    });

    // Hardwood Timber Entry Deck Platform (left lot detail)
    const deck = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(2.2, 0.16, 1.4)), matTimber);
    deck.position.set(-6.4, 0.14, 0.0);
    deck.castShadow = true;
    deck.receiveShadow = true;
    tradeGroups.landscape.add(deck);

    // Instanced Boundary Fence Panels & Posts (between lots and perimeter)
    const fencePanelGeo = trackGeo(new THREE.BoxGeometry(0.08, 1.65, 1.8));
    const fencePostGeo = trackGeo(new THREE.BoxGeometry(0.11, 1.75, 0.11));
    const fenceCoords: [number, number][] = [];
    for (let z = -5.5; z <= 0.5; z += 1.9) {
      fenceCoords.push([0, z]);
      fenceCoords.push([8.9, z]);
    }
    const instPanels = new THREE.InstancedMesh(fencePanelGeo, matFencePanel, fenceCoords.length);
    const instPosts = new THREE.InstancedMesh(fencePostGeo, matSteelPost, fenceCoords.length + 2);
    instPanels.castShadow = true;
    instPanels.receiveShadow = true;
    instPosts.castShadow = true;

    fenceCoords.forEach(([fx, fz], i) => {
      _dummy.position.set(fx, 0.85, fz);
      _dummy.rotation.set(0, 0, 0);
      _dummy.scale.set(1, 1, 1);
      _dummy.updateMatrix();
      instPanels.setMatrixAt(i, _dummy.matrix);

      _dummy.position.set(fx, 0.9, fz - 0.95);
      _dummy.updateMatrix();
      instPosts.setMatrixAt(i, _dummy.matrix);
    });
    _dummy.position.set(0, 0.9, 1.45);
    _dummy.updateMatrix();
    instPosts.setMatrixAt(fenceCoords.length, _dummy.matrix);
    _dummy.position.set(8.9, 0.9, 1.45);
    _dummy.updateMatrix();
    instPosts.setMatrixAt(fenceCoords.length + 1, _dummy.matrix);
    instPanels.instanceMatrix.needsUpdate = true;
    instPosts.instanceMatrix.needsUpdate = true;
    instPanels.computeBoundingSphere();
    instPosts.computeBoundingSphere();
    tradeGroups.landscape.add(instPanels, instPosts);

    // Composite Multi-Part Australian Street Trees (Trunk + Timber Tree Guard + Multi-Cluster Canopy)
    const buildStreetTree = (tx: number, tz: number, scaleFactor: number) => {
      const tree = new THREE.Group();
      tree.position.set(tx, 0.08, tz);

      // Trunk via LatheGeometry (tapered natural trunk)
      const trunkPts = [
        new THREE.Vector2(0.0, 0.0),
        new THREE.Vector2(0.11 * scaleFactor, 0.0),
        new THREE.Vector2(0.08 * scaleFactor, 1.4 * scaleFactor),
        new THREE.Vector2(0.04 * scaleFactor, 2.4 * scaleFactor),
      ];
      const trunk = new THREE.Mesh(trackGeo(new THREE.LatheGeometry(trunkPts, 10)), matTimber);
      trunk.castShadow = true;
      tree.add(trunk);

      // Timber Tree-Guard Stakes (3-part perimeter)
      for (let g = 0; g < 3; g++) {
        const ang = (g / 3) * Math.PI * 2;
        const stake = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.05, 0.95, 0.05)), matTimber);
        stake.position.set(Math.cos(ang) * 0.28, 0.47, Math.sin(ang) * 0.28);
        stake.castShadow = true;
        tree.add(stake);
      }

      // Canopy cluster (3 overlapping dodecahedron lobes)
      const canopyMat = new THREE.MeshStandardMaterial({
        color: 0x456947,
        roughness: 0.88,
        metalness: 0.0,
      });
      disposables.push(canopyMat);

      const lobes: [number, number, number, number][] = [
        [0, 2.55 * scaleFactor, 0, 0.72 * scaleFactor],
        [0.32 * scaleFactor, 2.25 * scaleFactor, 0.22 * scaleFactor, 0.52 * scaleFactor],
        [-0.28 * scaleFactor, 2.35 * scaleFactor, -0.2 * scaleFactor, 0.56 * scaleFactor],
      ];
      lobes.forEach(([lx, ly, lz, r]) => {
        const lobe = new THREE.Mesh(trackGeo(new THREE.DodecahedronGeometry(r, 1)), canopyMat);
        lobe.position.set(lx, ly, lz);
        lobe.castShadow = true;
        lobe.receiveShadow = true;
        tree.add(lobe);
      });

      return tree;
    };

    [
      [-7.6, 5.38, 1.05],
      [0, 5.38, 0.98],
      [7.6, 5.38, 1.08],
      [-10.2, 1.6, 1.15],
      [-10.2, -3.5, 1.05],
    ].forEach(([tx, tz, sc]) => {
      tradeGroups.landscape.add(buildStreetTree(tx, tz, sc));
    });

    // Instanced Native Grass & Shrub Accents in Garden Beds
    const shrubGeo = trackGeo(new THREE.IcosahedronGeometry(0.22, 1));
    const shrubMat = new THREE.MeshStandardMaterial({ color: 0x5c7d53, roughness: 0.88 });
    disposables.push(shrubMat);
    const shrubPositions: [number, number][] = [
      [-7.0, 0.65], [-6.4, 0.7], [-5.8, 0.62],
      [-0.7, 0.68], [0.0, 0.65], [0.7, 0.68],
      [5.8, 0.62], [6.4, 0.7], [7.0, 0.65],
    ];
    const instShrubs = new THREE.InstancedMesh(shrubGeo, shrubMat, shrubPositions.length);
    instShrubs.castShadow = true;
    shrubPositions.forEach(([sx, sz], i) => {
      _dummy.position.set(sx, 0.28, sz);
      const s = 0.85 + (i % 3) * 0.18;
      _dummy.scale.set(s, s * 0.9, s);
      _dummy.rotation.y = i * 0.9;
      _dummy.updateMatrix();
      instShrubs.setMatrixAt(i, _dummy.matrix);
      _color.setHSL(0.28 + (i % 3) * 0.02, 0.24, 0.36 + (i % 2) * 0.05);
      instShrubs.setColorAt(i, _color);
    });
    instShrubs.instanceMatrix.needsUpdate = true;
    if (instShrubs.instanceColor) instShrubs.instanceColor.needsUpdate = true;
    instShrubs.computeBoundingSphere();
    tradeGroups.landscape.add(instShrubs);

    // --- 4. MAINTENANCE & HANDOVER LAYER ---
    // Pruned display boundary hedges along garden edge
    [-6.4, 0, 6.4].forEach((hx, idx) => {
      const w = idx === 1 ? 2.1 : 1.9;
      const hedge = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(w, 0.42, 0.36)), matHedge);
      hedge.position.set(hx, 0.36, 1.02);
      hedge.castShadow = true;
      hedge.receiveShadow = true;
      tradeGroups.maintenance.add(hedge);
    });

    // Drip irrigation manifold lines (TubeGeometry)
    const dripCurveLeft = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-7.4, 0.17, 0.65),
      new THREE.Vector3(-6.4, 0.17, 0.68),
      new THREE.Vector3(-5.4, 0.17, 0.65),
    ]);
    const dripCurveRight = new THREE.CatmullRomCurve3([
      new THREE.Vector3(5.4, 0.17, 0.65),
      new THREE.Vector3(6.4, 0.17, 0.68),
      new THREE.Vector3(7.4, 0.17, 0.65),
    ]);
    [dripCurveLeft, dripCurveRight].forEach((curve) => {
      const tube = new THREE.Mesh(trackGeo(new THREE.TubeGeometry(curve, 16, 0.03, 6, false)), matIrrigation);
      tradeGroups.maintenance.add(tube);
    });

    // Display village architectural plinth markers
    [-5.3, 5.3].forEach((mx) => {
      const markerBase = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.45, 0.95, 0.14)), matSteelPost);
      markerBase.position.set(mx, 0.56, 2.8);
      markerBase.castShadow = true;
      tradeGroups.maintenance.add(markerBase);
    });

    // Pre-warm shaders on GPU devices
    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Raycasting for direct 3D click selection
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let pointerDownPos = { x: 0, y: 0 };

    const onPointerDown = (ev: PointerEvent) => {
      pointerDownPos = { x: ev.clientX, y: ev.clientY };
    };

    const onPointerUp = (ev: PointerEvent) => {
      const dist = Math.hypot(ev.clientX - pointerDownPos.x, ev.clientY - pointerDownPos.y);
      if (dist > 6) return; // Ignore drag orbits

      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((ev.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(pointer, camera);
      const targets = [
        tradeGroups.civil,
        tradeGroups.concrete,
        tradeGroups.landscape,
        tradeGroups.maintenance,
      ];
      const hits = raycaster.intersectObjects(targets, true);
      if (hits.length > 0) {
        let obj: THREE.Object3D | null = hits[0].object;
        while (obj && !obj.userData.tradeId) {
          obj = obj.parent;
        }
        if (obj?.userData.tradeId) {
          setActiveTrade(obj.userData.tradeId as TradeLayerId);
        }
      }
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointerup', onPointerUp);

    // Cancel scripted camera transition immediately when user manually orbits
    const onControlsStart = () => {
      stateRef.current.presetGoal = null;
    };
    controls.addEventListener('start', onControlsStart);

    // Coalesced On-Demand Render Loop + Software WebGL Fence Pacing
    let frameId = 0;
    let renderBusy = false;
    let renderDirty = false;
    let currentExplode = 0;
    let lastTime = performance.now();
    let disposed = false;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl.fenceSync) {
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

    function applyTradeVisibility() {
      const active = stateRef.current.activeTrade;
      (Object.keys(tradeGroups) as Exclude<TradeLayerId, 'all'>[]).forEach((key) => {
        const grp = tradeGroups[key];
        grp.visible = active === 'all' || active === key;
      });
    }

    function requestRender() {
      if (disposed) return;
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      frameId = requestAnimationFrame((now) => {
        if (disposed) return;
        renderDirty = false;
        const dt = Math.min((now - lastTime) / 1000, 0.1);
        lastTime = now;

        let needsMoreFrames = false;

        // Smooth explode layer damping
        const targetExp = stateRef.current.targetExplode;
        if (Math.abs(currentExplode - targetExp) > 0.002) {
          currentExplode = THREE.MathUtils.damp(currentExplode, targetExp, 7.5, dt);
          needsMoreFrames = true;
        } else {
          currentExplode = targetExp;
        }

        (Object.keys(tradeGroups) as Exclude<TradeLayerId, 'all'>[]).forEach((key) => {
          tradeGroups[key].position.y = baseElevations[key] + currentExplode * explodeOffsets[key];
        });

        // Smooth camera preset damping
        const goal = stateRef.current.presetGoal;
        if (goal) {
          const factor = 1 - Math.exp(-6.5 * dt);
          camera.position.lerp(goal.pos, factor);
          controls.target.lerp(goal.target, factor);
          if (
            camera.position.distanceTo(goal.pos) < 0.04 &&
            controls.target.distanceTo(goal.target) < 0.04
          ) {
            camera.position.copy(goal.pos);
            controls.target.copy(goal.target);
            stateRef.current.presetGoal = null;
          } else {
            needsMoreFrames = true;
          }
        }

        applyTradeVisibility();
        const dampingActive = controls.update();
        if (dampingActive && controls.enableDamping) {
          needsMoreFrames = true;
        }

        renderer.render(scene, camera);

        const done = () => {
          renderBusy = false;
          if (renderDirty || needsMoreFrames) {
            requestRender();
          }
        };

        if (isSoftwareGl) {
          afterDraw(done);
        } else {
          done();
        }
      });
    }

    stateRef.current.requestRender = requestRender;
    controls.addEventListener('change', requestRender);

    const onResize = () => {
      if (!container || disposed) return;
      const w = container.clientWidth || 960;
      const h = container.clientHeight || 540;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      requestRender();
    };
    window.addEventListener('resize', onResize);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setWebglUnavailable(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);

    // Initial render
    requestRender();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('resize', onResize);
      controls.removeEventListener('change', requestRender);
      controls.removeEventListener('start', onControlsStart);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      controls.dispose();
      envTarget.dispose();
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
    };
  }, []);

  const selectedMeta = activeTrade !== 'all' ? TRADE_METADATA[activeTrade] : null;

  return (
    <div className="relative w-full h-[540px] lg:h-[620px] bg-[#E8E5DD] border border-[#252A27]/12 overflow-hidden select-none">
      {webglUnavailable ? (
        <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-[#E8E5DD] text-[#252A27]">
          <Layers className="w-8 h-8 text-[#243D32] mb-3" />
          <p className="font-display text-lg font-semibold">Interactive 3D Site Coordination Model</p>
          <p className="text-sm text-[#252A27]/75 max-w-md mt-2">
            WebGL hardware acceleration is unavailable in this browser context. All external trades — Civil &amp;
            Drainage, In-House Concrete, Landscape Construction and Handover Maintenance — are delivered under one
            accountable scope.
          </p>
        </div>
      ) : (
        <div
          ref={mountRef}
          className="w-full h-full cursor-grab active:cursor-grabbing"
          aria-label="Interactive 3D Multi-Lot External Works Model"
        />
      )}

      {/* Minimal Top-Left Specification Overlay (Non-occluding, no backdrop-filter over WebGL) */}
      <div className="pointer-events-none absolute top-4 left-4 z-10 max-w-sm">
        <div className="bg-[#252A27]/92 text-white px-4 py-3 border border-white/10">
          <div className="font-tech text-[11px] tracking-[0.12em] uppercase text-[#A7BA9F]">
            Interactive 3D Site Model · Click Trade or Drag to Orbit
          </div>
          <p className="text-xs text-white/85 mt-1 leading-relaxed">
            {selectedMeta
              ? `${selectedMeta.label}: ${selectedMeta.summary}`
              : 'All 4 external trades integrated across adjoining residential lots under one contractor.'}
          </p>
          {selectedMeta && (
            <p className="font-tech text-[11px] text-white/70 mt-1.5 border-t border-white/10 pt-1.5">
              {selectedMeta.deliverables}
            </p>
          )}
        </div>
      </div>

      {/* Collapsible Bottom Control Dock (Compact <=15% footprint, solid/rgba surface without backdrop-filter) */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 w-[min(900px,96%)] flex flex-col items-center">
        <button
          type="button"
          onClick={() => setDockCollapsed((v) => !v)}
          className="mb-1.5 inline-flex items-center gap-1.5 px-3 py-1 bg-[#252A27]/94 text-white text-[11px] font-tech tracking-wider uppercase border border-white/15 hover:bg-[#243D32] transition-colors whitespace-nowrap shrink-0"
        >
          {dockCollapsed ? (
            <>
              <ChevronUp className="w-3.5 h-3.5" />
              Show 3D Controls
            </>
          ) : (
            <>
              <ChevronDown className="w-3.5 h-3.5" />
              Hide Controls
            </>
          )}
        </button>

        {!dockCollapsed && (
          <div className="w-full bg-[#252A27]/94 text-white border border-white/15 px-3.5 py-2.5 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
            {/* Trade Filter Tabs */}
            <div className="flex flex-wrap items-center gap-1">
              {(
                [
                  { id: 'all', label: 'All Trades' },
                  { id: 'civil', label: 'Civil' },
                  { id: 'concrete', label: 'Concrete' },
                  { id: 'landscape', label: 'Landscape' },
                  { id: 'maintenance', label: 'Maintenance' },
                ] as { id: TradeLayerId; label: string }[]
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTrade(item.id)}
                  className={`px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    activeTrade === item.id
                      ? 'bg-[#3F624B] text-white'
                      : 'bg-white/5 text-white/80 hover:bg-white/12 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Explode Trade Layers Slider */}
            <div className="flex items-center gap-2.5 shrink-0">
              <label
                htmlFor="explode-layers-slider"
                className="font-tech text-[11px] uppercase tracking-wider text-white/75 whitespace-nowrap"
              >
                Separate Layers
              </label>
              <input
                id="explode-layers-slider"
                type="range"
                min={0}
                max={100}
                value={explodePercent}
                onChange={(e) => setExplodePercent(Number(e.target.value))}
                className="w-24 accent-[#879887] cursor-pointer"
              />
              <span className="font-tech text-xs w-8 text-right tabular-nums text-white/90">
                {explodePercent}%
              </span>
            </div>

            {/* Camera Presets + Reset */}
            <div className="flex items-center gap-1 overflow-x-auto">
              {(Object.keys(CAMERA_PRESETS) as CameraPresetId[]).map((presetKey) => (
                <button
                  key={presetKey}
                  type="button"
                  onClick={() => selectPreset(presetKey)}
                  className={`px-2 py-1.5 text-[11px] font-tech transition-colors whitespace-nowrap shrink-0 ${
                    activePreset === presetKey
                      ? 'bg-white text-[#252A27] font-semibold'
                      : 'bg-white/8 text-white/80 hover:bg-white/15'
                  }`}
                >
                  {CAMERA_PRESETS[presetKey].label}
                </button>
              ))}
              <button
                type="button"
                aria-label="Reset 3D view"
                onClick={() => {
                  setActiveTrade('all');
                  setExplodePercent(0);
                  selectPreset('overview');
                }}
                className="p-1.5 bg-white/8 text-white/80 hover:bg-white/15 hover:text-white transition-colors shrink-0"
                title="Reset 3D view"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
