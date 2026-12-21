import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Briefcase, Monitor, Sparkles, Volume2, VolumeX, X } from 'lucide-react';
import { PORTFOLIO } from '../data/portfolioConfig';
import { PosterItem } from '../types';
import { synthEngine } from '../utils/synthEngine';

interface RoomSceneProps {
  companyName: string | null;
  secretsFound: string[];
  onDiscoverSecret: (secretId: string, label: string) => void;
  onEnterDesktop: () => void;
  onOpenRecruiter: () => void;
  onOpenResumeFromRoom: () => void;
}

function makePosterTexture(poster: PosterItem): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 680;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createLinearGradient(0, 0, 512, 680);
  grad.addColorStop(0, poster.palette[0]);
  grad.addColorStop(0.6, poster.palette[1]);
  grad.addColorStop(1, poster.palette[2]);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 680);

  // Subtle retro grid / sun motif
  ctx.fillStyle = 'rgba(255,255,255,0.16)';
  ctx.beginPath();
  ctx.arc(256, 250, 130, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = 'rgba(255,255,255,0.22)';
  ctx.lineWidth = 2;
  for (let y = 390; y < 640; y += 26) {
    ctx.beginPath();
    ctx.moveTo(40, y);
    ctx.lineTo(472, y);
    ctx.stroke();
  }

  // Border frame
  ctx.strokeStyle = 'rgba(255,255,255,0.75)';
  ctx.lineWidth = 10;
  ctx.strokeRect(20, 20, 472, 640);

  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 46px Inter, sans-serif';
  ctx.textAlign = 'center';
  const words = poster.title.split(' ');
  words.forEach((w, i) => ctx.fillText(w, 256, 170 + i * 54));

  ctx.font = '600 22px monospace';
  ctx.fillStyle = 'rgba(255,255,255,0.9)';
  ctx.fillText(poster.subtitle, 256, 560);
  ctx.fillText(poster.year, 256, 600);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeStickyNoteTexture(text: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#fef08a';
  ctx.fillRect(0, 0, 256, 256);
  ctx.fillStyle = '#fde047';
  ctx.fillRect(0, 0, 256, 36);

  ctx.fillStyle = '#1e293b';
  ctx.font = 'bold 26px sans-serif';
  ctx.textAlign = 'left';

  const words = text.split(' ');
  let line = '';
  let y = 84;
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > 212) {
      ctx.fillText(line, 22, y);
      line = word;
      y += 34;
    } else {
      line = test;
    }
  }
  if (line) ctx.fillText(line, 22, y);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeWindowSkyTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 384;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createLinearGradient(0, 0, 0, 384);
  grad.addColorStop(0, '#0f172a');
  grad.addColorStop(0.42, '#312e81');
  grad.addColorStop(0.75, '#be185d');
  grad.addColorStop(1, '#fb923c');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 384);

  // Stars
  ctx.fillStyle = '#ffffff';
  for (let i = 0; i < 48; i++) {
    const x = (i * 97) % 512;
    const y = (i * 53) % 180;
    const r = (i % 3) + 0.8;
    ctx.globalAlpha = 0.4 + (i % 5) * 0.12;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // Crescent moon
  ctx.fillStyle = '#fef3c7';
  ctx.beginPath();
  ctx.arc(380, 92, 30, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#1e1b4b';
  ctx.beginPath();
  ctx.arc(392, 86, 26, 0, Math.PI * 2);
  ctx.fill();

  // Distant skyline silhouette
  ctx.fillStyle = '#0f1024';
  const buildings = [
    [0, 290, 56, 94],
    [52, 262, 48, 122],
    [100, 304, 62, 80],
    [164, 248, 42, 136],
    [206, 286, 68, 98],
    [274, 268, 52, 116],
    [326, 296, 60, 88],
    [386, 256, 58, 128],
    [444, 282, 70, 102],
  ];
  buildings.forEach(([x, y, w, h]) => ctx.fillRect(x, y, w, h));

  // Tiny glowing apartment windows
  ctx.fillStyle = '#fde68a';
  for (let i = 0; i < 38; i++) {
    const bx = (i * 41) % 490;
    const by = 290 + ((i * 23) % 78);
    ctx.fillRect(bx, by, 4, 6);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeWoodTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#6b4226';
  ctx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 65; i++) {
    ctx.fillStyle = i % 2 === 0 ? 'rgba(40,20,8,0.16)' : 'rgba(180,120,70,0.09)';
    ctx.fillRect(0, i * 8, 512, 3 + (i % 4));
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

export const RoomScene: React.FC<RoomSceneProps> = ({
  companyName,
  secretsFound,
  onDiscoverSecret,
  onEnterDesktop,
  onOpenRecruiter,
  onOpenResumeFromRoom,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [lampOn, setLampOn] = useState(true);
  const [musicPlaying, setMusicPlaying] = useState(synthEngine.isPlaying());
  const [activePoster, setActivePoster] = useState<PosterItem | null>(null);
  const [zooming, setZooming] = useState(false);
  const [webglUnavailable, setWebglUnavailable] = useState(false);
  const [tooltip, setTooltip] = useState<{ label: string; x: number; y: number } | null>(null);

  const lampOnRef = useRef(lampOn);
  lampOnRef.current = lampOn;
  const zoomingRef = useRef(false);
  const musicPlayingRef = useRef(musicPlaying);
  musicPlayingRef.current = musicPlaying;

  useEffect(() => {
    return synthEngine.subscribe((s) => setMusicPlaying(s.playing));
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && activePoster) {
        setActivePoster(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activePoster]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    let renderer: THREE.WebGLRenderer;
    try {
      const testCanvas = document.createElement('canvas');
      const hasWebGL = !!(
        window.WebGLRenderingContext &&
        (testCanvas.getContext('webgl2') || testCanvas.getContext('webgl'))
      );
      if (!hasWebGL) {
        setWebglUnavailable(true);
        return;
      }
      renderer = new THREE.WebGLRenderer({ antialias: true });
    } catch {
      setWebglUnavailable(true);
      return;
    }

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#13142a');
    scene.fog = new THREE.Fog('#13142a', 8, 19);

    const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 40);
    const defaultCamPos = new THREE.Vector3(0.45, 2.05, 5.15);
    const defaultLookAt = new THREE.Vector3(0, 1.32, 0.1);
    camera.position.copy(defaultCamPos);
    camera.lookAt(defaultLookAt);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    container.appendChild(renderer.domElement);

    // Lights
    const ambient = new THREE.AmbientLight('#5b649c', 0.65);
    scene.add(ambient);

    const duskWindowLight = new THREE.DirectionalLight('#f472b6', 0.72);
    duskWindowLight.position.set(-4.2, 3.2, -1.2);
    duskWindowLight.castShadow = true;
    scene.add(duskWindowLight);

    const lampLight = new THREE.PointLight('#ffbf69', 5.2, 9.5, 1.7);
    lampLight.position.set(-1.35, 1.88, 0.35);
    lampLight.castShadow = true;
    scene.add(lampLight);

    const crtGlow = new THREE.PointLight('#55a6ff', 2.4, 5.5, 1.8);
    crtGlow.position.set(0, 1.56, 0.78);
    scene.add(crtGlow);

    // Interactive object registry
    const interactives: Array<{
      object: THREE.Object3D;
      kind: 'monitor' | 'lamp' | 'boombox' | 'lanyard' | 'mug' | 'poster';
      label: string;
      poster?: PosterItem;
    }> = [];

    const register = (
      object: THREE.Object3D,
      kind: 'monitor' | 'lamp' | 'boombox' | 'lanyard' | 'mug' | 'poster',
      label: string,
      poster?: PosterItem
    ) => {
      interactives.push({ object, kind, label, poster });
    };

    // Room floor & walls
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(14, 12),
      new THREE.MeshStandardMaterial({ color: '#261f2d', roughness: 0.9 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    scene.add(floor);

    const backWall = new THREE.Mesh(
      new THREE.PlaneGeometry(14, 7),
      new THREE.MeshStandardMaterial({ color: '#252443', roughness: 0.92 })
    );
    backWall.position.set(0, 3.5, -1.6);
    backWall.receiveShadow = true;
    scene.add(backWall);

    const leftWall = new THREE.Mesh(
      new THREE.PlaneGeometry(12, 7),
      new THREE.MeshStandardMaterial({ color: '#1f1f3a', roughness: 0.95 })
    );
    leftWall.rotation.y = Math.PI / 2;
    leftWall.position.set(-4.2, 3.5, 2.2);
    scene.add(leftWall);

    const rightWall = new THREE.Mesh(
      new THREE.PlaneGeometry(12, 7),
      new THREE.MeshStandardMaterial({ color: '#1c1d34', roughness: 0.95 })
    );
    rightWall.rotation.y = -Math.PI / 2;
    rightWall.position.set(4.2, 3.5, 2.2);
    scene.add(rightWall);

    // Subtle glowing floor rug
    const rug = new THREE.Mesh(
      new THREE.PlaneGeometry(4.4, 2.8),
      new THREE.MeshStandardMaterial({ color: '#3b2e5a', roughness: 1 })
    );
    rug.rotation.x = -Math.PI / 2;
    rug.position.set(0, 0.01, 1.4);
    scene.add(rug);

    // Dusk Window on left wall
    const windowFrame = new THREE.Mesh(
      new THREE.BoxGeometry(0.14, 2.3, 2.8),
      new THREE.MeshStandardMaterial({ color: '#16172b', roughness: 0.6 })
    );
    windowFrame.position.set(-4.12, 2.45, 0.2);
    scene.add(windowFrame);

    const windowSky = new THREE.Mesh(
      new THREE.PlaneGeometry(2.55, 2.05),
      new THREE.MeshBasicMaterial({ map: makeWindowSkyTexture() })
    );
    windowSky.rotation.y = Math.PI / 2;
    windowSky.position.set(-4.04, 2.45, 0.2);
    scene.add(windowSky);

    // Wooden Desk
    const woodTex = makeWoodTexture();
    const deskMat = new THREE.MeshStandardMaterial({ map: woodTex, roughness: 0.72 });
    const deskTop = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.12, 1.65), deskMat);
    deskTop.position.set(0, 0.94, 0.1);
    deskTop.castShadow = true;
    deskTop.receiveShadow = true;
    scene.add(deskTop);

    const legGeo = new THREE.BoxGeometry(0.12, 0.94, 0.12);
    [
      [-1.72, 0.47, -0.58],
      [1.72, 0.47, -0.58],
      [-1.72, 0.47, 0.78],
      [1.72, 0.47, 0.78],
    ].forEach(([x, y, z]) => {
      const leg = new THREE.Mesh(legGeo, new THREE.MeshStandardMaterial({ color: '#3b2416', roughness: 0.85 }));
      leg.position.set(x, y, z);
      leg.castShadow = true;
      scene.add(leg);
    });

    // CRT Monitor (Hero interactive object)
    const monitorGroup = new THREE.Group();
    monitorGroup.position.set(0, 1.0, -0.08);
    scene.add(monitorGroup);

    const beigeMat = new THREE.MeshStandardMaterial({ color: '#dcd5c4', roughness: 0.58 });
    const darkBeigeMat = new THREE.MeshStandardMaterial({ color: '#b7ae9a', roughness: 0.65 });

    // Stand base & neck
    const standBase = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.06, 0.56), darkBeigeMat);
    standBase.position.set(0, 0.03, 0);
    monitorGroup.add(standBase);

    const standNeck = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.1, 0.34), darkBeigeMat);
    standNeck.position.set(0, 0.1, -0.03);
    monitorGroup.add(standNeck);

    // Monitor body & deep CRT back
    const bezel = new THREE.Mesh(new THREE.BoxGeometry(1.36, 1.04, 0.32), beigeMat);
    bezel.position.set(0, 0.66, 0.08);
    bezel.castShadow = true;
    monitorGroup.add(bezel);

    const crtBack = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.82, 0.68), darkBeigeMat);
    crtBack.position.set(0, 0.68, -0.36);
    crtBack.castShadow = true;
    monitorGroup.add(crtBack);

    // Animated live CRT canvas screen
    const screenCanvas = document.createElement('canvas');
    screenCanvas.width = 512;
    screenCanvas.height = 384;
    const screenCtx = screenCanvas.getContext('2d')!;
    const screenTex = new THREE.CanvasTexture(screenCanvas);
    screenTex.colorSpace = THREE.SRGBColorSpace;

    const screenMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(1.12, 0.82),
      new THREE.MeshBasicMaterial({ map: screenTex })
    );
    screenMesh.position.set(0, 0.66, 0.246);
    monitorGroup.add(screenMesh);

    const drawCrtScreen = (time: number) => {
      const grad = screenCtx.createLinearGradient(0, 0, 0, 384);
      grad.addColorStop(0, '#1d6ce0');
      grad.addColorStop(0.65, '#6cb8ff');
      grad.addColorStop(0.66, '#4fa925');
      grad.addColorStop(1, '#2f7b16');
      screenCtx.fillStyle = grad;
      screenCtx.fillRect(0, 0, 512, 384);

      // Tiny desktop icons
      for (let i = 0; i < 4; i++) {
        screenCtx.fillStyle = 'rgba(255,255,255,0.85)';
        screenCtx.fillRect(22, 24 + i * 44, 24, 24);
      }

      // Centered XP window preview
      screenCtx.fillStyle = '#ece9d8';
      screenCtx.fillRect(108, 72, 300, 198);
      screenCtx.fillStyle = '#0054e3';
      screenCtx.fillRect(108, 72, 300, 28);
      screenCtx.fillStyle = '#ffffff';
      screenCtx.font = 'bold 15px Tahoma, sans-serif';
      screenCtx.fillText(`${PORTFOLIO.owner.computerName} — Ready`, 122, 91);

      screenCtx.fillStyle = '#0f172a';
      screenCtx.font = 'bold 20px Inter, sans-serif';
      screenCtx.textAlign = 'center';
      screenCtx.fillText(PORTFOLIO.owner.name, 258, 152);
      screenCtx.font = '14px monospace';
      screenCtx.fillStyle = '#334155';
      const blink = Math.floor(time * 2) % 2 === 0 ? '_' : ' ';
      screenCtx.fillText(`> Click to enter desktop${blink}`, 258, 196);
      screenCtx.textAlign = 'left';

      // Taskbar
      screenCtx.fillStyle = '#245edb';
      screenCtx.fillRect(0, 354, 512, 30);
      screenCtx.fillStyle = '#3ea03d';
      screenCtx.fillRect(0, 354, 78, 30);
      screenCtx.fillStyle = '#ffffff';
      screenCtx.font = 'bold italic 14px Tahoma, sans-serif';
      screenCtx.fillText('start', 18, 374);

      screenTex.needsUpdate = true;
    };

    drawCrtScreen(0);
    register(monitorGroup, 'monitor', `CRT Monitor — Boot ${PORTFOLIO.owner.computerName}`);

    // Sticky note on monitor bezel (supports /hi/<company>)
    const stickyText = companyName
      ? `Hi ${companyName}! Click the monitor :)`
      : PORTFOLIO.owner.stickyNoteDefault;
    const sticky = new THREE.Mesh(
      new THREE.PlaneGeometry(0.32, 0.32),
      new THREE.MeshBasicMaterial({ map: makeStickyNoteTexture(stickyText) })
    );
    sticky.position.set(0.56, 1.88, 0.175);
    sticky.rotation.z = -0.1;
    scene.add(sticky);

    // Keyboard & Mouse
    const keyboard = new THREE.Mesh(
      new THREE.BoxGeometry(1.16, 0.04, 0.38),
      new THREE.MeshStandardMaterial({ color: '#d4cebf', roughness: 0.65 })
    );
    keyboard.position.set(-0.04, 1.02, 0.54);
    keyboard.castShadow = true;
    scene.add(keyboard);

    const mousePad = new THREE.Mesh(
      new THREE.BoxGeometry(0.34, 0.012, 0.28),
      new THREE.MeshStandardMaterial({ color: '#1e3a8a', roughness: 0.9 })
    );
    mousePad.position.set(0.84, 1.006, 0.56);
    scene.add(mousePad);

    const mouse = new THREE.Mesh(
      new THREE.BoxGeometry(0.11, 0.045, 0.18),
      new THREE.MeshStandardMaterial({ color: '#e2dcd0', roughness: 0.5 })
    );
    mouse.position.set(0.84, 1.03, 0.56);
    scene.add(mouse);

    // Desk Lamp (left side, toggleable secret)
    const lampGroup = new THREE.Group();
    lampGroup.position.set(-1.35, 1.0, 0.22);
    scene.add(lampGroup);

    const lampBase = new THREE.Mesh(
      new THREE.CylinderGeometry(0.2, 0.24, 0.07, 20),
      new THREE.MeshStandardMaterial({ color: '#27272a', metalness: 0.6, roughness: 0.35 })
    );
    lampBase.position.y = 0.035;
    lampGroup.add(lampBase);

    const lampArm = new THREE.Mesh(
      new THREE.CylinderGeometry(0.025, 0.025, 0.85, 10),
      new THREE.MeshStandardMaterial({ color: '#3f3f46', metalness: 0.7, roughness: 0.3 })
    );
    lampArm.position.set(-0.04, 0.45, 0);
    lampArm.rotation.z = -0.18;
    lampGroup.add(lampArm);

    const lampShadeMat = new THREE.MeshStandardMaterial({
      color: '#fde68a',
      emissive: '#fbbf24',
      emissiveIntensity: 1.5,
      roughness: 0.4,
    });
    const lampShade = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.28, 18, 1, true), lampShadeMat);
    lampShade.position.set(0.08, 0.86, 0.05);
    lampShade.rotation.z = 0.32;
    lampGroup.add(lampShade);

    const bulbMat = new THREE.MeshBasicMaterial({ color: '#fffbeb' });
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.07, 12, 12), bulbMat);
    bulb.position.set(0.08, 0.78, 0.05);
    lampGroup.add(bulb);

    register(lampGroup, 'lamp', 'Desk Lamp — Toggle Light');

    // Coffee Mug (secret)
    const mugGroup = new THREE.Group();
    mugGroup.position.set(-0.88, 1.0, 0.46);
    const mugBody = new THREE.Mesh(
      new THREE.CylinderGeometry(0.085, 0.08, 0.16, 16),
      new THREE.MeshStandardMaterial({ color: '#e11d48', roughness: 0.38 })
    );
    mugBody.position.y = 0.08;
    mugGroup.add(mugBody);
    const coffeeTop = new THREE.Mesh(
      new THREE.CircleGeometry(0.072, 16),
      new THREE.MeshStandardMaterial({ color: '#3e2723', roughness: 0.2 })
    );
    coffeeTop.rotation.x = -Math.PI / 2;
    coffeeTop.position.y = 0.161;
    mugGroup.add(coffeeTop);
    scene.add(mugGroup);
    register(mugGroup, 'mug', 'Late-Night Coffee — Sip!');

    // Boombox (right side of desk, plays ambient synth!)
    const boomboxGroup = new THREE.Group();
    boomboxGroup.position.set(1.36, 1.18, -0.05);
    boomboxGroup.rotation.y = -0.34;
    const bbBody = new THREE.Mesh(
      new THREE.BoxGeometry(0.76, 0.34, 0.26),
      new THREE.MeshStandardMaterial({ color: '#1f2937', metalness: 0.35, roughness: 0.45 })
    );
    bbBody.castShadow = true;
    boomboxGroup.add(bbBody);

    const speakerMat = new THREE.MeshStandardMaterial({ color: '#0f172a', roughness: 0.6 });
    const leftSpeaker = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.04, 18), speakerMat);
    leftSpeaker.rotation.x = Math.PI / 2;
    leftSpeaker.position.set(-0.22, -0.02, 0.13);
    boomboxGroup.add(leftSpeaker);

    const rightSpeaker = leftSpeaker.clone();
    rightSpeaker.position.x = 0.22;
    boomboxGroup.add(rightSpeaker);

    const bbLed = new THREE.Mesh(
      new THREE.BoxGeometry(0.18, 0.06, 0.02),
      new THREE.MeshBasicMaterial({ color: '#22c55e' })
    );
    bbLed.position.set(0, 0.05, 0.132);
    boomboxGroup.add(bbLed);

    scene.add(boomboxGroup);
    register(boomboxGroup, 'boombox', 'Boombox — Play Lo-Fi Synth');

    // Hanging Lanyard / Résumé Badge on right side of back wall
    const lanyardGroup = new THREE.Group();
    lanyardGroup.position.set(2.38, 1.92, -1.48);
    const strap = new THREE.Mesh(
      new THREE.BoxGeometry(0.05, 0.56, 0.02),
      new THREE.MeshStandardMaterial({ color: '#2563eb', roughness: 0.7 })
    );
    strap.position.y = 0.28;
    lanyardGroup.add(strap);

    const badge = new THREE.Mesh(
      new THREE.BoxGeometry(0.34, 0.46, 0.03),
      new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.4 })
    );
    badge.position.y = -0.14;
    lanyardGroup.add(badge);

    const badgeStripe = new THREE.Mesh(
      new THREE.BoxGeometry(0.34, 0.1, 0.034),
      new THREE.MeshStandardMaterial({ color: '#2563eb', roughness: 0.4 })
    );
    badgeStripe.position.y = 0.02;
    lanyardGroup.add(badgeStripe);

    scene.add(lanyardGroup);
    register(lanyardGroup, 'lanyard', 'Conference Lanyard — Open Résumé');

    // 3 Wall Posters
    const posterPositions: Array<[number, number, number]> = [
      [-2.15, 2.55, -1.52],
      [0, 2.85, -1.52],
      [2.1, 2.75, -1.52],
    ];
    PORTFOLIO.posters.slice(0, 3).forEach((poster, idx) => {
      const [px, py, pz] = posterPositions[idx];
      const frame = new THREE.Mesh(
        new THREE.BoxGeometry(0.98, 1.28, 0.05),
        new THREE.MeshStandardMaterial({ color: '#111827', roughness: 0.7 })
      );
      frame.position.set(px, py, pz);
      const art = new THREE.Mesh(
        new THREE.PlaneGeometry(0.88, 1.18),
        new THREE.MeshBasicMaterial({ map: makePosterTexture(poster) })
      );
      art.position.z = 0.03;
      frame.add(art);
      scene.add(frame);
      register(frame, 'poster', `Poster — ${poster.title}`, poster);
    });

    // Floating dust motes
    const moteCount = 60;
    const motePositions = new Float32Array(moteCount * 3);
    for (let i = 0; i < moteCount; i++) {
      motePositions[i * 3] = (Math.random() - 0.5) * 7;
      motePositions[i * 3 + 1] = 0.8 + Math.random() * 3.1;
      motePositions[i * 3 + 2] = -1.2 + Math.random() * 4.5;
    }
    const moteGeo = new THREE.BufferGeometry();
    moteGeo.setAttribute('position', new THREE.BufferAttribute(motePositions, 3));
    const moteMat = new THREE.PointsMaterial({
      color: '#fde68a',
      size: 0.035,
      transparent: true,
      opacity: 0.55,
    });
    const motes = new THREE.Points(moteGeo, moteMat);
    scene.add(motes);

    // Raycaster & Mouse Parallax
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let targetMouseX = 0;
    let targetMouseY = 0;
    let hoveredItem: (typeof interactives)[number] | null = null;

    const findInteractive = (hitObject: THREE.Object3D | null) => {
      let cur = hitObject;
      while (cur) {
        const match = interactives.find((item) => item.object === cur);
        if (match) return match;
        cur = cur.parent;
      }
      return null;
    };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      targetMouseX = pointer.x * 0.42;
      targetMouseY = pointer.y * 0.18;

      if (zoomingRef.current) {
        setTooltip(null);
        return;
      }
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(
        interactives.map((i) => i.object),
        true
      );
      const found = hits.length ? findInteractive(hits[0].object) : null;
      hoveredItem = found;
      renderer.domElement.style.cursor = found ? 'pointer' : 'default';
      if (found) {
        setTooltip({ label: found.label, x: e.clientX, y: e.clientY });
      } else {
        setTooltip(null);
      }
    };

    const handleClick = () => {
      if (zoomingRef.current || !hoveredItem) return;
      switch (hoveredItem.kind) {
        case 'monitor': {
          synthEngine.playChime('boot');
          zoomingRef.current = true;
          setZooming(true);
          setTooltip(null);
          break;
        }
        case 'lamp': {
          setLampOn((prev) => !prev);
          synthEngine.playChime('click');
          onDiscoverSecret('lamp', 'Desk Lamp Toggled');
          break;
        }
        case 'boombox': {
          const current = synthEngine.getCurrentTrack() || PORTFOLIO.playlist[0];
          synthEngine.toggle(current);
          onDiscoverSecret('boombox', 'Boombox Lo-Fi Groove Found');
          break;
        }
        case 'lanyard': {
          synthEngine.playChime('click');
          onDiscoverSecret('lanyard', 'Conference Badge Inspected');
          onOpenResumeFromRoom();
          break;
        }
        case 'mug': {
          synthEngine.playChime('click');
          onDiscoverSecret('mug', 'Late-Night Fuel Discovered');
          break;
        }
        case 'poster': {
          if (hoveredItem.poster) {
            synthEngine.playChime('click');
            setActivePoster(hoveredItem.poster);
            onDiscoverSecret('poster', 'Wall Poster Story Unlocked');
          }
          break;
        }
      }
    };

    renderer.domElement.addEventListener('pointermove', handlePointerMove);
    renderer.domElement.addEventListener('click', handleClick);

    const handleResize = () => {
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    // Animation loop
    let animId = 0;
    let clock = 0;
    let lastCrtDraw = 0;
    let zoomProgress = 0;
    const zoomTargetPos = new THREE.Vector3(0, 1.66, 0.72);
    const zoomTargetLook = new THREE.Vector3(0, 1.66, 0.0);

    const animate = () => {
      animId = requestAnimationFrame(animate);
      clock += 0.016;

      // Update desk lamp glow smoothly
      const targetLamp = lampOnRef.current ? 5.2 : 0.0;
      lampLight.intensity += (targetLamp - lampLight.intensity) * 0.1;
      lampShadeMat.emissiveIntensity = lampOnRef.current ? 1.5 : 0.05;
      bulbMat.color.set(lampOnRef.current ? '#fffbeb' : '#52525b');

      // Pulse boombox speakers when playing
      const pulse = musicPlayingRef.current ? 1 + Math.sin(clock * 12) * 0.12 : 1;
      leftSpeaker.scale.set(pulse, pulse, 1);
      rightSpeaker.scale.set(pulse, pulse, 1);
      (bbLed.material as THREE.MeshBasicMaterial).color.set(
        musicPlayingRef.current ? '#22c55e' : '#ef4444'
      );

      // Float dust motes gently
      motes.position.y = Math.sin(clock * 0.35) * 0.08;
      motes.rotation.y = clock * 0.015;

      // Refresh CRT canvas ~4 times per second for crisp blink
      if (clock - lastCrtDraw > 0.25) {
        drawCrtScreen(clock);
        lastCrtDraw = clock;
      }

      if (zoomingRef.current) {
        const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
        if (prefersReduced) {
          onEnterDesktop();
          return;
        }
        zoomProgress = Math.min(1, zoomProgress + 0.022);
        const ease = 1 - Math.pow(1 - zoomProgress, 3);
        camera.position.lerpVectors(defaultCamPos, zoomTargetPos, ease);
        const look = new THREE.Vector3().lerpVectors(defaultLookAt, zoomTargetLook, ease);
        camera.lookAt(look);
        if (zoomProgress >= 1) {
          onEnterDesktop();
          return;
        }
      } else {
        camera.position.x += (defaultCamPos.x + targetMouseX - camera.position.x) * 0.05;
        camera.position.y += (defaultCamPos.y + targetMouseY - camera.position.y) * 0.05;
        camera.lookAt(defaultLookAt);
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      renderer.domElement.removeEventListener('pointermove', handlePointerMove);
      renderer.domElement.removeEventListener('click', handleClick);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [companyName, onDiscoverSecret, onEnterDesktop, onOpenResumeFromRoom]);

  const toggleMusic = () => {
    const track = synthEngine.getCurrentTrack() || PORTFOLIO.playlist[0];
    synthEngine.toggle(track);
  };

  return (
    <main
      aria-label={`Interactive 3D dusk bedroom portfolio for ${PORTFOLIO.owner.name}`}
      style={{
        position: 'fixed',
        inset: 0,
        background: lampOn
          ? 'radial-gradient(circle at 22% 45%, #3b2e5a 0%, #161830 55%, #0d1021 100%)'
          : 'radial-gradient(circle at 22% 45%, #1e1b33 0%, #0d1021 70%)',
      }}
    >
      <a href="#room-quick-actions" className="skip-link">
        Skip 3D room to accessible controls
      </a>

      {webglUnavailable ? (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 24,
            textAlign: 'center',
            gap: 16,
          }}
        >
          <div
            style={{
              maxWidth: 520,
              background: 'rgba(15, 20, 42, 0.85)',
              border: '1px solid rgba(255,255,255,0.16)',
              borderRadius: 16,
              padding: 28,
            }}
          >
            <h1 style={{ margin: '0 0 8px', fontSize: 26 }}>
              {PORTFOLIO.owner.name} — {PORTFOLIO.owner.computerName}
            </h1>
            <p style={{ margin: '0 0 18px', fontSize: 14, color: '#cbd5e1', lineHeight: 1.6 }}>
              {companyName ? `Hi ${companyName}! ` : ''}
              {PORTFOLIO.owner.summary}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'center' }}>
              <button
                className="room-hud-btn primary"
                onClick={() => {
                  synthEngine.playChime('boot');
                  onEnterDesktop();
                }}
              >
                <Monitor size={15} /> Open Windows XP Desktop
              </button>
              <button className="room-hud-btn" onClick={onOpenRecruiter}>
                <Briefcase size={15} /> Quick Recruiter View
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div
          ref={containerRef}
          aria-hidden="true"
          style={{ width: '100%', height: '100%' }}
        />
      )}

      {/* Top HUD */}
      <div className="room-hud-top" id="room-quick-actions">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          <div className="room-hud-pill" aria-live="polite">
            <Sparkles size={14} color="#fbbf24" aria-hidden="true" />
            <span>
              Secrets {secretsFound.length}/{PORTFOLIO.secretsTotal}
            </span>
          </div>
          <button
            className="room-hud-btn"
            onClick={() => {
              toggleMusic();
              onDiscoverSecret('boombox', 'Boombox Lo-Fi Groove Found');
            }}
            aria-pressed={musicPlaying}
            aria-label={musicPlaying ? 'Pause boombox lo-fi music' : 'Play boombox lo-fi music'}
          >
            {musicPlaying ? <Volume2 size={14} color="#4ade80" aria-hidden="true" /> : <VolumeX size={14} aria-hidden="true" />}
            <span>{musicPlaying ? 'Lo-Fi On' : 'Play Music'}</span>
          </button>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          <button
            className="room-hud-btn"
            onClick={() => {
              setLampOn((prev) => !prev);
              synthEngine.playChime('click');
              onDiscoverSecret('lamp', 'Desk Lamp Toggled');
            }}
            aria-pressed={lampOn}
            aria-label={lampOn ? 'Turn off desk lamp' : 'Turn on desk lamp'}
          >
            <span>{lampOn ? 'Lamp: On' : 'Lamp: Off'}</span>
          </button>
          <button
            className="room-hud-btn"
            onClick={() => {
              synthEngine.playChime('click');
              onDiscoverSecret('lanyard', 'Conference Badge Inspected');
              onOpenResumeFromRoom();
            }}
            aria-label="Open résumé"
          >
            <span>Résumé</span>
          </button>
          <button className="room-hud-btn" onClick={onOpenRecruiter} aria-label="Open quick recruiter view">
            <Briefcase size={14} aria-hidden="true" />
            <span>Recruiter View</span>
          </button>
          <button
            className="room-hud-btn primary"
            onClick={() => {
              synthEngine.playChime('boot');
              onEnterDesktop();
            }}
            aria-label={`Boot ${PORTFOLIO.owner.computerName} Windows XP desktop`}
          >
            <Monitor size={14} aria-hidden="true" />
            <span>Enter Desktop</span>
          </button>
        </div>
      </div>

      {/* Bottom hint bar */}
      {!zooming && !webglUnavailable && (
        <div className="room-hint-bar">
          <span>
            Click the <strong>CRT Monitor</strong> to boot {PORTFOLIO.owner.computerName} · Explore the{' '}
            <strong>lamp</strong>, <strong>boombox</strong>, <strong>posters</strong>, <strong>mug</strong> &{' '}
            <strong>lanyard</strong>
          </span>
        </div>
      )}

      {/* Hover Tooltip */}
      {tooltip && !zooming && (
        <div className="room-tooltip" role="tooltip" style={{ left: tooltip.x, top: tooltip.y }}>
          {tooltip.label}
        </div>
      )}

      {/* Poster Story Modal */}
      {activePoster && (
        <div
          className="overlay-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`Poster story: ${activePoster.title}`}
          onClick={() => setActivePoster(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: 'min(440px, 100%)',
              borderRadius: 16,
              overflow: 'hidden',
              background: '#0f172a',
              border: '1px solid rgba(255,255,255,0.16)',
              boxShadow: '0 24px 64px rgba(0,0,0,0.6)',
            }}
          >
            <div
              style={{
                padding: '44px 28px',
                background: `linear-gradient(135deg, ${activePoster.palette[0]}, ${activePoster.palette[1]}, ${activePoster.palette[2]})`,
                position: 'relative',
                textAlign: 'center',
              }}
            >
              <button
                onClick={() => setActivePoster(null)}
                aria-label="Close poster story"
                style={{
                  position: 'absolute',
                  top: 12,
                  right: 12,
                  width: 32,
                  height: 32,
                  borderRadius: '50%',
                  border: 'none',
                  background: 'rgba(0,0,0,0.4)',
                  color: '#fff',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <X size={16} aria-hidden="true" />
              </button>
              <div style={{ fontSize: 12, letterSpacing: 2, opacity: 0.9, marginBottom: 8 }}>
                {activePoster.subtitle}
              </div>
              <h2 style={{ margin: 0, fontSize: 28, fontWeight: 800, color: '#fff' }}>
                {activePoster.title}
              </h2>
            </div>
            <div style={{ padding: 24, color: '#e2e8f0', lineHeight: 1.6, fontSize: 14 }}>
              <p style={{ margin: '0 0 14px' }}>{activePoster.story}</p>
              <div style={{ fontSize: 12, color: '#94a3b8' }}>Edition Year: {activePoster.year}</div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};
