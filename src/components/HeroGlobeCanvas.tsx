import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Globe2 } from 'lucide-react';
import type { ActiveView } from './GriflanHeader';

export interface HeroModuleCluster {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  metric: string;
  targetView: ActiveView;
  tags: string[];
  tiles: [
    { bg: string; fg: string; k: string; v: string; sub: string; art?: 'wave' | 'bars' | 'radar' | 'grid' },
    { bg: string; fg: string; k: string; v: string; sub: string },
    { bg: string; fg: string; k: string; v: string; sub: string },
    { bg: string; fg: string; k: string; v: string; sub: string },
    { bg: string; fg: string; k: string; v: string; sub: string },
    { bg: string; fg: string; k: string; v: string; sub: string; art?: 'wave' | 'bars' | 'radar' | 'grid' },
  ];
}

const HERO_CLUSTERS: HeroModuleCluster[] = [
  {
    id: 'vernacular-ai',
    slug: 'vernacular-address-ai',
    title: 'Vernacular Address AI',
    subtitle: 'Tanglish · Hinglish · Telugu · Bengali',
    metric: '96.4% PARSE ACCURACY',
    targetView: 'scorer',
    tags: ['TANGLISH', 'HINGLISH', 'LANDMARK NER', 'ISO-IN NORMALIZER'],
    tiles: [
      { bg: '#0ea5e9', fg: '#060913', k: 'VERNACULAR NLP', v: 'Kovil pakathula', sub: '→ Near Temple, Madurai', art: 'wave' },
      { bg: '#7c3aed', fg: '#f8fafc', k: 'LANG', v: 'TA+EN', sub: 'Auto-detected' },
      { bg: '#10b981', fg: '#060913', k: 'QUALITY', v: '94/100', sub: 'Door verified' },
      { bg: '#1e293b', fg: '#22d3ee', k: 'HINGLISH', v: 'Ke Paas', sub: 'Normalized' },
      { bg: '#f1f5f9', fg: '#060913', k: 'LATENCY', v: '24ms', sub: 'Pre-dispatch' },
      { bg: '#0c1324', fg: '#f8fafc', k: 'STRUCTURED OUTPUT', v: 'Door 14, Anna Salai', sub: 'Madurai, TN · 625001', art: 'grid' },
    ],
  },
  {
    id: 'cod-risk-engine',
    slug: 'cod-risk-engine',
    title: 'Pre-Dispatch COD Scorer',
    subtitle: 'Cut 28–40% RTO Loss Before Shipping',
    metric: 'CUTS 28–40% RTO LOSS',
    targetView: 'scorer',
    tags: ['COD RISK 0-100', 'UPI NUDGE', 'WHATSAPP OTP', 'RTO DEFENSE'],
    tiles: [
      { bg: '#f1f5f9', fg: '#060913', k: 'COD RISK ENGINE', v: '84 / 100', sub: 'CRITICAL · BLOCK COD', art: 'bars' },
      { bg: '#f43f5e', fg: '#f8fafc', k: 'SAVED', v: '₹265', sub: 'Per parcel' },
      { bg: '#0c1324', fg: '#22d3ee', k: 'ACTION', v: 'UPI ₹199', sub: 'Partial prepay' },
      { bg: '#1e293b', fg: '#f8fafc', k: 'RTO DROP', v: '-34.2%', sub: 'Verified ROI' },
      { bg: '#22d3ee', fg: '#060913', k: 'SLA', v: '<48ms', sub: 'Real-time API' },
      { bg: '#6366f1', fg: '#f8fafc', k: 'PRE-DISPATCH GUARD', v: 'Intercept Before Label', sub: 'Zero hardware · Pure software', art: 'radar' },
    ],
  },
  {
    id: 'pincode-radar',
    slug: 'pincode-rto-radar',
    title: 'India Pincode RTO Matrix',
    subtitle: '18+ Metro, Tier-2 & Tier-3 Profiles',
    metric: 'LIVE SQL PINCODE MATRIX',
    targetView: 'security',
    tags: ['TIER-3 HEATMAP', 'ATTEMPT CURVE', 'NDR SIGNALS', 'DELIVERY INDEX'],
    tiles: [
      { bg: '#1e1b4b', fg: '#f8fafc', k: 'PINCODE HEATMAP', v: '800001 Patna', sub: '38.6% Historical COD RTO', art: 'radar' },
      { bg: '#10b981', fg: '#060913', k: 'METRO', v: '12.8%', sub: 'Bengaluru' },
      { bg: '#f43f5e', fg: '#f8fafc', k: 'TIER-3', v: '36.2%', sub: 'Kanpur UP' },
      { bg: '#0f172a', fg: '#22d3ee', k: 'TIER-2', v: '23.4%', sub: 'Madurai TN' },
      { bg: '#38bdf8', fg: '#060913', k: 'ZONES', v: '18 HUBS', sub: 'Indexed SQL' },
      { bg: '#f1f5f9', fg: '#060913', k: 'LIVE TELEMETRY', v: 'Vanta WebGL Radar', sub: 'Real-time RTO aggregations', art: 'bars' },
    ],
  },
  {
    id: 'backend-key-shield',
    slug: 'backend-api-shield',
    title: 'Sealed Backend API Proxy',
    subtitle: 'Server-Only .env Keys · Zero Client Exposure',
    metric: '0% CLIENT KEY EXPOSURE',
    targetView: 'security',
    tags: ['SERVER-ONLY .ENV', 'AES-256-GCM', 'HMAC-SHA256', 'DAILY CAP'],
    tiles: [
      { bg: '#0c1324', fg: '#22d3ee', k: 'BACKEND SEALED KEY', v: 'SERVER ONLY', sub: 'Never sent to browser bundle', art: 'grid' },
      { bg: '#7c3aed', fg: '#f8fafc', k: 'CIPHER', v: 'AES-256', sub: 'GCM at rest' },
      { bg: '#f1f5f9', fg: '#060913', k: 'LLM PROXY', v: 'ISOLATED', sub: 'Prompt guard' },
      { bg: '#1e293b', fg: '#f8fafc', k: 'QUOTA', v: '500/DAY', sub: 'Spend capped' },
      { bg: '#22d3ee', fg: '#060913', k: 'CLIENT', v: '0 KEYS', sub: 'Zero VITE_' },
      { bg: '#0ea5e9', fg: '#060913', k: 'EXPRESS 5 BACKEND', v: 'POST /api/v1/score', sub: 'Helmet + Zod + Rate Limiter', art: 'wave' },
    ],
  },
  {
    id: 'sql-ledger',
    slug: 'sql-order-ledger',
    title: 'Persistent Order Ledger',
    subtitle: 'WAL SQLite + Postgres Schema + Safe CSV',
    metric: 'PARAMETERIZED SQL DB',
    targetView: 'ledger',
    tags: ['NODE:SQLITE', 'WAL MODE', 'SAFE CSV', 'AUDIT TRAIL'],
    tiles: [
      { bg: '#f1f5f9', fg: '#060913', k: 'RELATIONAL LEDGER', v: '5 SQL Tables', sub: 'orders · pincodes · keys · audit', art: 'bars' },
      { bg: '#0284c7', fg: '#f8fafc', k: 'MODE', v: 'WAL', sub: 'ACID safe' },
      { bg: '#7c3aed', fg: '#f8fafc', k: 'TRIAGE', v: '4 STATES', sub: 'Live update' },
      { bg: '#0c1324', fg: '#10b981', k: 'SQLi', v: '0% RISK', sub: 'Bound params' },
      { bg: '#38bdf8', fg: '#060913', k: 'EXPORT', v: 'SAFE CSV', sub: 'Formula guard' },
      { bg: '#1e1b4b', fg: '#f8fafc', k: 'INSTANT AUDIT LOG', v: 'Every Decision Logged', sub: 'Searchable by pincode & tier', art: 'grid' },
    ],
  },
  {
    id: 'security-posture',
    slug: 'vibe-security-audit',
    title: 'Vibe-Security Guard',
    subtitle: '9/9 Hardened Checks · 10/10 Tests Pass',
    metric: '9/9 HARDENED CHECKS',
    targetView: 'security',
    tags: ['HELMET DENY', 'ZOD RUNTIME', 'XSS STRIP', '10/10 TESTS'],
    tiles: [
      { bg: '#10b981', fg: '#060913', k: 'SECURITY POSTURE', v: 'HARDENED', sub: '9/9 Vibe-Security Checks Pass', art: 'radar' },
      { bg: '#0c1324', fg: '#f8fafc', k: 'INPUTS', v: 'ZOD', sub: 'Strict schema' },
      { bg: '#f1f5f9', fg: '#060913', k: 'HEADERS', v: 'HELMET', sub: '64KB cap' },
      { bg: '#6366f1', fg: '#f8fafc', k: 'LLM', v: 'ISOLATED', sub: 'No injection' },
      { bg: '#1e293b', fg: '#22d3ee', k: 'PII', v: 'MASKED', sub: 'Phone hidden' },
      { bg: '#0f172a', fg: '#f8fafc', k: 'CONTINUOUS AUDIT', v: '10/10 Automated Tests', sub: 'Zero secrets in client bundle', art: 'wave' },
    ],
  },
];

function createBentoClusterTexture(cluster: HeroModuleCluster): THREE.CanvasTexture {
  const w = 1024;
  const h = 560;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#060913';
  ctx.fillRect(0, 0, w, h);

  const gap = 10;
  const rowH = (h - gap * 3) / 2;
  const unitW = (w - gap * 5) / 4;

  const rects = [
    { x: gap, y: gap, w: unitW * 2 + gap, h: rowH },
    { x: gap * 3 + unitW * 2, y: gap, w: unitW, h: rowH },
    { x: gap * 4 + unitW * 3, y: gap, w: unitW, h: rowH },
    { x: gap, y: gap * 2 + rowH, w: unitW, h: rowH },
    { x: gap * 2 + unitW, y: gap * 2 + rowH, w: unitW, h: rowH },
    { x: gap * 3 + unitW * 2, y: gap * 2 + rowH, w: unitW * 2 + gap, h: rowH },
  ];

  const drawRoundedRect = (x: number, y: number, rw: number, rh: number, r: number) => {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + rw - r, y);
    ctx.quadraticCurveTo(x + rw, y, x + rw, y + r);
    ctx.lineTo(x + rw, y + rh - r);
    ctx.quadraticCurveTo(x + rw, y + rh, x + rw - r, y + rh);
    ctx.lineTo(x + r, y + rh);
    ctx.quadraticCurveTo(x, y + rh, x, y + rh - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  };

  rects.forEach((rect, i) => {
    const tile = cluster.tiles[i];
    ctx.save();
    drawRoundedRect(rect.x, rect.y, rect.w, rect.h, 10);
    ctx.fillStyle = tile.bg;
    ctx.fill();
    ctx.clip();

    // Subtle graphic vector artwork inside wide tiles (gives rich visual depth like labs.griflan.com)
    const art = 'art' in tile ? tile.art : undefined;
    if (art === 'radar') {
      ctx.strokeStyle = tile.fg;
      ctx.globalAlpha = 0.14;
      ctx.lineWidth = 2;
      for (let rad = 28; rad <= 120; rad += 28) {
        ctx.beginPath();
        ctx.arc(rect.x + rect.w - 70, rect.y + 70, rad, 0, Math.PI * 2);
        ctx.stroke();
      }
    } else if (art === 'bars') {
      ctx.fillStyle = tile.fg;
      ctx.globalAlpha = 0.14;
      const heights = [42, 76, 54, 108, 92, 130, 68];
      heights.forEach((bh, bi) => {
        ctx.fillRect(rect.x + rect.w - 175 + bi * 22, rect.y + rect.h - bh - 18, 14, bh);
      });
    } else if (art === 'wave') {
      ctx.strokeStyle = tile.fg;
      ctx.globalAlpha = 0.16;
      ctx.lineWidth = 3;
      ctx.beginPath();
      for (let wx = 0; wx <= rect.w; wx += 14) {
        const wy = rect.y + 72 + Math.sin(wx * 0.045) * 26;
        if (wx === 0) ctx.moveTo(rect.x + wx, wy);
        else ctx.lineTo(rect.x + wx, wy);
      }
      ctx.stroke();
    } else if (art === 'grid') {
      ctx.strokeStyle = tile.fg;
      ctx.globalAlpha = 0.1;
      ctx.lineWidth = 1;
      for (let gx = rect.x + 28; gx < rect.x + rect.w; gx += 32) {
        ctx.beginPath();
        ctx.moveTo(gx, rect.y);
        ctx.lineTo(gx, rect.y + rect.h);
        ctx.stroke();
      }
    }

    ctx.globalAlpha = 0.78;
    ctx.fillStyle = tile.fg;
    ctx.font = '600 16px "JetBrains Mono", monospace';
    ctx.fillText(tile.k, rect.x + 22, rect.y + 38);

    ctx.globalAlpha = 1;
    const isWide = rect.w > unitW * 1.5;
    ctx.font = isWide ? '800 36px "Orbitron", sans-serif' : '800 28px "Orbitron", sans-serif';
    ctx.fillText(tile.v, rect.x + 22, rect.y + rect.h - 60, rect.w - 40);

    ctx.globalAlpha = 0.86;
    ctx.font = '500 19px "Exo 2", sans-serif';
    ctx.fillText(tile.sub, rect.x + 22, rect.y + rect.h - 24, rect.w - 40);
    ctx.restore();

    drawRoundedRect(rect.x, rect.y, rect.w, rect.h, 10);
    ctx.strokeStyle = 'rgba(34, 211, 238, 0.24)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 8;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

// True Griflan Labs Convex Spherical Dome Vertex Shader (steep horizon roll-off + velocity warp)
const CARD_VERTEX_SHADER = `
  uniform vec2 uOffset;
  uniform vec2 uVelocity;
  uniform float uHover;
  uniform float uIntro;
  varying vec2 vUv;
  varying float vDist;
  varying float vHover;

  void main() {
    vUv = uv;
    vHover = uHover;

    vec3 pos = position;
    pos.x *= (1.0 + uHover * 0.05);
    pos.z *= (1.0 + uHover * 0.05);

    float wx = pos.x + uOffset.x;
    float wz = pos.z + uOffset.y;

    float speed = length(uVelocity);
    float curveBoost = 1.0 + min(speed * 0.45, 0.32);

    // Exact convex sphere dome roll-off matching labs.griflan.com
    float domeY = -(wx * wx * 0.0175 + wz * wz * 0.022) * curveBoost;
    float wave = sin(wx * 0.22 + wz * 0.22) * min(speed * 0.14, 0.24);

    vec3 curved = vec3(
      wx,
      domeY + 0.06 + uHover * 0.48 + wave - (1.0 - uIntro) * 3.0,
      wz
    );

    vDist = length(vec2(wx * 0.044, wz * 0.054));
    gl_Position = projectionMatrix * modelViewMatrix * vec4(curved, 1.0);
  }
`;

const CARD_FRAGMENT_SHADER = `
  uniform sampler2D uTexture;
  uniform float uHover;
  uniform float uDim;
  uniform float uIntro;
  uniform float uTime;
  varying vec2 vUv;
  varying float vDist;
  varying float vHover;

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  void main() {
    vec4 tex = texture2D(uTexture, vUv);

    // Sweeping holographic glitter sheen + twinkling sparkles
    float sweep = sin((vUv.x * 4.5 + vUv.y * 2.2) - uTime * 2.4);
    float glintBand = smoothstep(0.86, 1.0, sweep);
    vec2 cell = floor(vUv * vec2(72.0, 38.0));
    float rnd = hash21(cell);
    float twinkle = pow(max(0.0, sin(uTime * 5.0 + rnd * 24.0)), 6.0);
    float sparkle = step(0.92, rnd) * twinkle * (0.45 + vHover * 0.55);

    float edgeX = min(vUv.x, 1.0 - vUv.x);
    float edgeY = min(vUv.y, 1.0 - vUv.y);
    float edge = 1.0 - smoothstep(0.0, 0.024, min(edgeX, edgeY));
    vec3 rimColor = mix(vec3(0.133, 0.827, 0.933), vec3(0.85, 0.35, 0.98), vUv.x);

    vec3 color = tex.rgb;
    color *= mix(1.0 - uDim * 0.25, 1.15, vHover);
    color += vec3(0.65, 0.95, 1.0) * (glintBand * 0.13 + sparkle * 0.65);
    color = mix(color, rimColor, edge * vHover * 0.92);

    vec3 fogColor = vec3(0.0235, 0.0353, 0.0745);
    float fogFactor = smoothstep(0.58, 1.36, vDist);
    color = mix(color, fogColor, fogFactor);

    gl_FragColor = vec4(color, uIntro);
  }
`;

function domeY(x: number, z: number): number {
  return -(x * x * 0.0175 + z * z * 0.022);
}

interface HeroGlobeCanvasProps {
  isActive: boolean;
  onOpenView: (view: ActiveView) => void;
}

export const HeroGlobeCanvas: React.FC<HeroGlobeCanvasProps> = ({ isActive, onOpenView }) => {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const [coords, setCoords] = useState({ lat: 3.978734, lng: -34.278709 });
  const [hoveredTitle, setHoveredTitle] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [selectedCluster, setSelectedCluster] = useState<HeroModuleCluster | null>(null);
  const activeRef = useRef(isActive);
  activeRef.current = isActive;

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x060913);
    scene.fog = new THREE.FogExp2(0x060913, 0.034);

    // Exact Griflan Labs low-angle wide perspective looking across the curved spherical floor
    // Adapts smoothly for portrait mobile screens so 3D bento clusters stay readable & swipeable
    const isPortrait = host.clientWidth < 768;
    const baseCamY = isPortrait ? 9.6 : 7.4;
    const baseCamZ = isPortrait ? 14.8 : 12.2;
    const baseFov = isPortrait ? 56 : 48;

    const camera = new THREE.PerspectiveCamera(baseFov, host.clientWidth / host.clientHeight, 0.1, 140);
    const camState = { y: baseCamY + 6.4, z: baseCamZ + 6.3, fov: baseFov + 8, intro: 0 };
    camera.position.set(0, camState.y, camState.z);
    camera.lookAt(0, -1.9, -3.2);

    const introTween = gsap.to(camState, {
      y: baseCamY,
      z: baseCamZ,
      fov: baseFov,
      intro: 1,
      duration: 1.45,
      ease: 'expo.out',
    });

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(host.clientWidth, host.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    host.appendChild(renderer.domElement);

    // 1. Tight Architectural Curved Grid Dome (matching labs.griflan.com cell proportions)
    const gridGroup = new THREE.Group();
    const gridMat = new THREE.LineBasicMaterial({
      color: 0x1e2e4a,
      transparent: true,
      opacity: 0.9,
    });

    const gridCols = 42;
    const gridRows = 34;
    const gridW = 56;
    const gridD = 46;

    for (let i = 0; i <= gridCols; i++) {
      const x = (i / gridCols - 0.5) * gridW;
      const pts: THREE.Vector3[] = [];
      for (let j = 0; j <= gridRows; j++) {
        const z = (j / gridRows - 0.5) * gridD;
        pts.push(new THREE.Vector3(x, domeY(x, z), z));
      }
      gridGroup.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), gridMat));
    }
    for (let j = 0; j <= gridRows; j++) {
      const z = (j / gridRows - 0.5) * gridD;
      const pts: THREE.Vector3[] = [];
      for (let i = 0; i <= gridCols; i++) {
        const x = (i / gridCols - 0.5) * gridW;
        pts.push(new THREE.Vector3(x, domeY(x, z), z));
      }
      gridGroup.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), gridMat));
    }
    scene.add(gridGroup);

    // 2. 12 Infinite Wrapping GLSL Curved 2x3 Bento Clusters (exact 3-visible-cols x 3-rows feel)
    const textures = HERO_CLUSTERS.map(createBentoClusterTexture);
    let disposed = false;
    if (typeof document !== 'undefined' && document.fonts) {
      document.fonts.ready.then(() => {
        if (disposed) return;
        HERO_CLUSTERS.forEach((cluster, idx) => {
          const fresh = createBentoClusterTexture(cluster);
          textures[idx].image = fresh.image;
          textures[idx].needsUpdate = true;
          fresh.dispose();
        });
      });
    }

    const tileCols = 4;
    const tileRows = 3;
    const spacingX = 11.2;
    const spacingZ = 8.0;
    const wrapW = tileCols * spacingX;
    const wrapD = tileRows * spacingZ;
    const cardW = 7.6;
    const cardH = 4.15;

    const sharedGeom = new THREE.PlaneGeometry(cardW, cardH, 24, 14);
    sharedGeom.rotateX(-Math.PI / 2);

    interface ShaderCardItem {
      mesh: THREE.Mesh;
      hitProxy: THREE.Mesh;
      material: THREE.ShaderMaterial;
      baseX: number;
      baseZ: number;
      cluster: HeroModuleCluster;
      hoverValue: number;
    }

    const cards: ShaderCardItem[] = [];
    const hitProxies: THREE.Mesh[] = [];
    const hitGeom = new THREE.PlaneGeometry(cardW, cardH, 4, 4);
    hitGeom.rotateX(-Math.PI / 2);
    const hitMat = new THREE.MeshBasicMaterial({ visible: false });

    for (let r = 0; r < tileRows; r++) {
      for (let c = 0; c < tileCols; c++) {
        const clusterIdx = (r * tileCols + c) % HERO_CLUSTERS.length;
        const cluster = HERO_CLUSTERS[clusterIdx];
        const baseX = (c - (tileCols - 1) / 2) * spacingX;
        const baseZ = (r - (tileRows - 1) / 2) * spacingZ;

        const material = new THREE.ShaderMaterial({
          vertexShader: CARD_VERTEX_SHADER,
          fragmentShader: CARD_FRAGMENT_SHADER,
          transparent: true,
          side: THREE.DoubleSide,
          uniforms: {
            uTexture: { value: textures[clusterIdx] },
            uOffset: { value: new THREE.Vector2(baseX, baseZ) },
            uVelocity: { value: new THREE.Vector2(0, 0) },
            uHover: { value: 0 },
            uDim: { value: 0 },
            uIntro: { value: 0 },
            uTime: { value: 0 },
          },
        });

        const mesh = new THREE.Mesh(sharedGeom, material);
        mesh.frustumCulled = false;
        scene.add(mesh);

        const hitProxy = new THREE.Mesh(hitGeom, hitMat);
        hitProxy.userData = { cardIndex: cards.length };
        scene.add(hitProxy);

        cards.push({ mesh, hitProxy, material, baseX, baseZ, cluster, hoverValue: 0 });
        hitProxies.push(hitProxy);
      }
    }

    // 3. Exact labs.griflan.com Wheel + Pointer Drag Omnidirectional Infinite Glide
    const scrollCurrent = { x: 0, z: 0 };
    const scrollTarget = { x: 0, z: 0 };
    const smoothVel = { x: 0, z: 0 };
    const pointerNdc = new THREE.Vector2(-99, -99);
    const raycaster = new THREE.Raycaster();

    let dragging = false;
    let dragDistance = 0;
    let lastX = 0;
    let lastY = 0;
    let hoveredCardIdx = -1;

    const wrapCoord = (val: number, span: number) =>
      ((((val + span / 2) % span) + span) % span) - span / 2;

    const onWheel = (e: WheelEvent) => {
      if (!activeRef.current) return;
      e.preventDefault();
      // Wheel smoothly glides the curved 3D globe forward/backward & sideways (exact labs.griflan.com!)
      scrollTarget.x -= e.deltaX * 0.018;
      scrollTarget.z -= e.deltaY * 0.018;
    };

    const onPointerDown = (e: PointerEvent) => {
      if (!activeRef.current) return;
      dragging = true;
      dragDistance = 0;
      lastX = e.clientX;
      lastY = e.clientY;
      setIsDragging(true);
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      if (dragging) {
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        dragDistance += Math.hypot(dx, dy);
        lastX = e.clientX;
        lastY = e.clientY;

        const gain = e.pointerType === 'touch' ? 0.058 : 0.04;
        scrollTarget.x += dx * gain;
        scrollTarget.z += dy * gain;
      }
    };

    // Dedicated mobile touch-swipe + pinch-zoom momentum scrolling (prevents browser overscroll hijack)
    let touchLastX = 0;
    let touchLastY = 0;
    let touchDragDist = 0;
    let pinchStartDist = 0;
    let pinchZoomOffset = 0;

    const onTouchStart = (e: TouchEvent) => {
      if (!activeRef.current) return;
      if (e.touches.length === 1) {
        touchLastX = e.touches[0].clientX;
        touchLastY = e.touches[0].clientY;
        touchDragDist = 0;
        dragging = true;
        setIsDragging(true);
      } else if (e.touches.length === 2) {
        pinchStartDist = Math.hypot(
          e.touches[0].clientX - e.touches[1].clientX,
          e.touches[0].clientY - e.touches[1].clientY
        );
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      if (!activeRef.current) return;
      e.preventDefault();
      if (e.touches.length === 1) {
        const t = e.touches[0];
        const dx = t.clientX - touchLastX;
        const dy = t.clientY - touchLastY;
        touchDragDist += Math.hypot(dx, dy);
        touchLastX = t.clientX;
        touchLastY = t.clientY;

        scrollTarget.x += dx * 0.062;
        scrollTarget.z += dy * 0.062;

        const rect = renderer.domElement.getBoundingClientRect();
        pointerNdc.x = ((t.clientX - rect.left) / rect.width) * 2 - 1;
        pointerNdc.y = -((t.clientY - rect.top) / rect.height) * 2 + 1;
      } else if (e.touches.length === 2 && pinchStartDist > 0) {
        const curDist = Math.hypot(
          e.touches[0].clientX - e.touches[1].clientX,
          e.touches[0].clientY - e.touches[1].clientY
        );
        const delta = (pinchStartDist - curDist) * 0.02;
        pinchZoomOffset = Math.max(-2.5, Math.min(4.5, pinchZoomOffset + delta));
        pinchStartDist = curDist;
      }
    };

    const onTouchEnd = (e: TouchEvent) => {
      if (e.touches.length === 0) {
        if (touchDragDist < 10 && activeRef.current) {
          raycaster.setFromCamera(pointerNdc, camera);
          const hits = raycaster.intersectObjects(hitProxies, false);
          if (hits.length > 0) {
            const idx = hits[0].object.userData.cardIndex as number;
            setSelectedCluster(cards[idx].cluster);
          }
        }
        dragging = false;
        pinchStartDist = 0;
        setIsDragging(false);
      }
    };

    const onPointerUp = () => {
      if (dragging && dragDistance < 7 && hoveredCardIdx >= 0 && activeRef.current) {
        setSelectedCluster(cards[hoveredCardIdx].cluster);
      }
      dragging = false;
      setIsDragging(false);
    };

    const onPointerLeave = () => {
      dragging = false;
      setIsDragging(false);
      pointerNdc.set(-99, -99);
    };

    const domEl = renderer.domElement;
    domEl.style.touchAction = 'none';
    domEl.addEventListener('wheel', onWheel, { passive: false });
    domEl.addEventListener('pointerdown', onPointerDown);
    domEl.addEventListener('touchstart', onTouchStart, { passive: false });
    domEl.addEventListener('touchmove', onTouchMove, { passive: false });
    domEl.addEventListener('touchend', onTouchEnd, { passive: true });
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    domEl.addEventListener('pointerleave', onPointerLeave);

    let rafId = 0;
    let frameCount = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      frameCount++;

      if (!dragging) {
        scrollTarget.x += 0.011;
        scrollTarget.z += 0.0055;
      }

      const prevX = scrollCurrent.x;
      const prevZ = scrollCurrent.z;
      scrollCurrent.x += (scrollTarget.x - scrollCurrent.x) * 0.08;
      scrollCurrent.z += (scrollTarget.z - scrollCurrent.z) * 0.08;

      const vx = scrollCurrent.x - prevX;
      const vz = scrollCurrent.z - prevZ;
      smoothVel.x += (vx - smoothVel.x) * 0.14;
      smoothVel.z += (vz - smoothVel.z) * 0.14;

      const speed = Math.hypot(smoothVel.x, smoothVel.z);

      const targetCamX = pointerNdc.x * 0.55 - smoothVel.x * 4.5;
      const targetCamY = camState.y + Math.min(speed * 2.6, 1.7) + pinchZoomOffset * 0.45;
      const targetCamZ = camState.z + Math.min(speed * 3.8, 2.4) + pinchZoomOffset;

      camera.position.x += (targetCamX - camera.position.x) * 0.07;
      camera.position.y += (targetCamY - camera.position.y) * 0.08;
      camera.position.z += (targetCamZ - camera.position.z) * 0.08;
      camera.fov = camState.fov + Math.min(speed * 7.5, 4.2);
      camera.updateProjectionMatrix();
      camera.lookAt(0, -1.9, -3.2);

      if (activeRef.current) {
        raycaster.setFromCamera(pointerNdc, camera);
        const hits = raycaster.intersectObjects(hitProxies, false);
        const nextHovered = hits.length > 0 ? (hits[0].object.userData.cardIndex as number) : -1;
        if (nextHovered !== hoveredCardIdx) {
          hoveredCardIdx = nextHovered;
          setHoveredTitle(hoveredCardIdx >= 0 ? cards[hoveredCardIdx].cluster.title : null);
        }
      } else {
        hoveredCardIdx = -1;
      }

      const anyHovered = hoveredCardIdx >= 0 ? 1 : 0;

      for (let i = 0; i < cards.length; i++) {
        const card = cards[i];
        const cx = wrapCoord(card.baseX + scrollCurrent.x, wrapW);
        const cz = wrapCoord(card.baseZ + scrollCurrent.z, wrapD);

        const targetHover = i === hoveredCardIdx ? 1 : 0;
        card.hoverValue += (targetHover - card.hoverValue) * 0.14;

        card.material.uniforms.uOffset.value.set(cx, cz);
        card.material.uniforms.uVelocity.value.set(smoothVel.x * 6.0, smoothVel.z * 6.0);
        card.material.uniforms.uHover.value = card.hoverValue;
        card.material.uniforms.uDim.value += (anyHovered - card.material.uniforms.uDim.value) * 0.1;
        card.material.uniforms.uIntro.value = camState.intro;
        card.material.uniforms.uTime.value = frameCount * 0.016;

        card.hitProxy.position.set(cx, domeY(cx, cz) + 0.1, cz);
      }

      if (frameCount % 4 === 0) {
        setCoords({
          lat: Number((3.978734 + scrollCurrent.z * 0.41).toFixed(6)),
          lng: Number((-34.278709 + scrollCurrent.x * 0.47).toFixed(6)),
        });
      }

      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!host) return;
      camera.aspect = host.clientWidth / host.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(host.clientWidth, host.clientHeight);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      disposed = true;
      introTween.kill();
      cancelAnimationFrame(rafId);
      domEl.removeEventListener('wheel', onWheel);
      domEl.removeEventListener('pointerdown', onPointerDown);
      domEl.removeEventListener('touchstart', onTouchStart);
      domEl.removeEventListener('touchmove', onTouchMove);
      domEl.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      domEl.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('resize', handleResize);
      textures.forEach((t) => t.dispose());
      cards.forEach((c) => c.material.dispose());
      sharedGeom.dispose();
      hitGeom.dispose();
      hitMat.dispose();
      gridMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <section
      id="hero-stage"
      className="fixed inset-0 w-screen h-screen pt-[116px] overflow-hidden bg-obsidian select-none"
    >
      {/* Full-Viewport 3D Curved WebGL Globe */}
      <div
        ref={hostRef}
        className={`absolute inset-0 z-0 touch-none ${
          isDragging ? 'cursor-grabbing' : hoveredTitle ? 'cursor-pointer' : 'cursor-grab'
        }`}
      />

      {/* Exact labs.griflan.com Left & Right Horizon Telemetry Coordinates */}
      <div className="relative z-10 flex items-center justify-between px-6 lg:px-10 pt-5 pointer-events-none">
        <div className="type-micro text-[11px] text-cyan-300/45 tabular-nums">
          {coords.lat.toFixed(6)}
        </div>
        <div className="hidden md:flex items-center gap-2 type-micro text-[10px] text-cream/55">
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-vermilion animate-pulse" />
          {hoveredTitle ? (
            <span className="text-vermilion neon-cyan">CLICK TO OPEN · {hoveredTitle.toUpperCase()}</span>
          ) : (
            <span>SCROLL WHEEL OR DRAG TO GLIDE 3D GLOBE · CLICK ANY CLUSTER</span>
          )}
        </div>
        <div className="type-micro text-[11px] text-cyan-300/45 tabular-nums">
          {coords.lng.toFixed(6)}
        </div>
      </div>

      {/* Floating Feature Dock + Bottom Frosted-Glass Marquee Pill */}
      <div className="absolute bottom-5 inset-x-0 z-20 flex flex-col items-center gap-2.5 px-4 pointer-events-none">
        <div className="pointer-events-auto glass-pill rounded-full px-2 py-1.5 flex flex-wrap items-center justify-center gap-1.5">
          <button
            type="button"
            onClick={() => onOpenView('scorer')}
            className="type-micro text-[10px] px-3 py-1.5 rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 text-obsidian font-bold hover:brightness-110 transition-all"
          >
            SCORE ORDER
          </button>
          <button
            type="button"
            onClick={() => onOpenView('calculator')}
            className="type-micro text-[10px] px-3 py-1.5 rounded-full text-cream/85 hover:text-vermilion hover:bg-white/5 transition-colors"
          >
            RTO CALCULATOR
          </button>
          <button
            type="button"
            onClick={() => onOpenView('ledger')}
            className="type-micro text-[10px] px-3 py-1.5 rounded-full text-cream/85 hover:text-vermilion hover:bg-white/5 transition-colors"
          >
            SQL ORDER DB
          </button>
          <button
            type="button"
            onClick={() => onOpenView('security')}
            className="type-micro text-[10px] px-3 py-1.5 rounded-full text-cream/85 hover:text-vermilion hover:bg-white/5 transition-colors"
          >
            ANALYTICS &amp; SECURITY
          </button>
          <button
            type="button"
            onClick={() => onOpenView('about')}
            className="type-micro text-[10px] px-3 py-1.5 rounded-full text-cream/85 hover:text-vermilion hover:bg-white/5 transition-colors"
          >
            ABOUT
          </button>
        </div>

        <div className="pointer-events-auto glass-pill rounded-[10px] h-10 w-full max-w-[560px] flex items-center overflow-hidden marquee-mask px-3">
          <div className="animate-marquee type-micro text-[11px] text-cream whitespace-nowrap">
            <span className="mx-3">
              • VERNACULAR INDIAN ADDRESS AI • CUTTING 28–40% COD RTO LOSS • BACKEND-SEALED API PROXY • HINGLISH + TAMIL + TELUGU PARSER • PRE-DISPATCH RISK SCORING &lt; 48MS • HARMONIA27 TRACK 04
            </span>
            <span className="mx-3">
              • VERNACULAR INDIAN ADDRESS AI • CUTTING 28–40% COD RTO LOSS • BACKEND-SEALED API PROXY • HINGLISH + TAMIL + TELUGU PARSER • PRE-DISPATCH RISK SCORING &lt; 48MS • HARMONIA27 TRACK 04
            </span>
          </div>
        </div>
      </div>

      {/* Flattened Bento Showcase Overlay (exact labs.griflan.com /projects/<slug>) */}
      <AnimatePresence>
        {selectedCluster && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            className="fixed inset-0 z-50 bg-obsidian/92 backdrop-blur-xl flex items-center justify-center p-5 lg:p-10"
            onClick={() => setSelectedCluster(null)}
          >
            <motion.div
              initial={{ scale: 0.88, y: 28, rotateX: 14 }}
              animate={{ scale: 1, y: 0, rotateX: 0 }}
              exit={{ scale: 0.92, y: 18, opacity: 0 }}
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl rounded-xl bg-surface border border-hairline p-6 lg:p-8 shadow-[0_30px_90px_rgba(0,0,0,0.75)]"
            >
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-hairline pb-5 mb-6">
                <div>
                  <span className="type-micro text-[11px] text-vermilion">{selectedCluster.metric}</span>
                  <h2 className="type-display text-2xl lg:text-4xl mt-1">{selectedCluster.title}</h2>
                  <p className="text-cream/65 text-sm mt-1">{selectedCluster.subtitle}</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const target = selectedCluster.targetView;
                    setSelectedCluster(null);
                    onOpenView(target);
                  }}
                  className="px-5 py-2.5 rounded-lg bg-gradient-to-r from-cyan-400 to-violet-500 text-[#060913] font-display font-bold text-xs uppercase tracking-wider flex items-center gap-2 hover:brightness-110 transition-all"
                >
                  Open Live Tool
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-4 gap-2.5 mb-6">
                {selectedCluster.tiles.map((tile, i) => {
                  const wide = i === 0 || i === 5;
                  return (
                    <div
                      key={i}
                      style={{ backgroundColor: tile.bg, color: tile.fg }}
                      className={`${
                        wide ? 'col-span-4 sm:col-span-2' : 'col-span-2 sm:col-span-1'
                      } rounded-lg p-4 min-h-[120px] flex flex-col justify-between border border-cyan-400/15`}
                    >
                      <span className="type-micro text-[10px] opacity-75">{tile.k}</span>
                      <div>
                        <div className="font-display font-extrabold text-lg lg:text-xl leading-tight">
                          {tile.v}
                        </div>
                        <div className="text-xs opacity-85 mt-1">{tile.sub}</div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-hairline">
                <button
                  type="button"
                  onClick={() => setSelectedCluster(null)}
                  className="glass-pill rounded-full px-4 py-2 flex items-center gap-2 type-micro text-[11px] text-cream hover:border-vermilion transition-colors"
                >
                  <Globe2 className="w-4 h-4 text-vermilion" />
                  Back to the Globe
                </button>
                <div className="flex flex-wrap gap-2">
                  {selectedCluster.tags.map((tag) => (
                    <span
                      key={tag}
                      className="type-micro text-[10px] px-2.5 py-1 rounded bg-obsidian border border-hairline text-cream/75"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
