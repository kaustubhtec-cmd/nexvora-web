"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

export type RobotState =
  | "idle"
  | "listening"
  | "thinking"
  | "speaking"
  | "happy"
  | "error";

export type RobotFaceMood =
  | "normal"
  | "happy"
  | "angry"
  | "sad"
  | "cool"
  | "wink"
  | "laugh";
export type RobotTheme = "silver" | "gold" | "dark" | "pink" | "green";

export interface RobotActionTrigger {
  type: "flip" | "spin" | "dance" | "slap-left" | "slap-right" | "punch";
  id: number;
}

interface NexvoraRobot3DProps {
  state: RobotState;
  size?: number;
  hologramMode?: boolean;
  faceMood?: RobotFaceMood;
  robotTheme?: RobotTheme;
  actionTrigger?: RobotActionTrigger | null;
  className?: string;
}

const THEME_PALETTES: Record<
  RobotTheme,
  { body: number; crest: number; glow: number; ring: number }
> = {
  silver: { body: 0xe8eef8, crest: 0x1d4ed8, glow: 0x00c8ff, ring: 0x00e5ff },
  gold: { body: 0xf5c542, crest: 0xb91c1c, glow: 0x38bdf8, ring: 0xfacc15 },
  dark: { body: 0x262f42, crest: 0x7c3aed, glow: 0xa855f7, ring: 0xc084fc },
  pink: { body: 0xf9d5e5, crest: 0xdb2777, glow: 0xf472b6, ring: 0xf472b6 },
  green: { body: 0xd1fae5, crest: 0x059669, glow: 0x10b981, ring: 0x34d399 },
};

export function NexvoraRobot3D({
  state,
  size = 88,
  hologramMode = false,
  faceMood = "normal",
  robotTheme = "silver",
  actionTrigger = null,
  className = "",
}: NexvoraRobot3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const stateRef = useRef<RobotState>(state);
  const faceMoodRef = useRef<RobotFaceMood>(faceMood);
  const themeRef = useRef<RobotTheme>(robotTheme);
  const activeActionRef = useRef<{
    type: RobotActionTrigger["type"];
    startTime: number;
    duration: number;
  } | null>(null);
  const clockTimeRef = useRef(0);

  useEffect(() => {
    stateRef.current = state;
  }, [state]);

  useEffect(() => {
    faceMoodRef.current = faceMood;
  }, [faceMood]);

  useEffect(() => {
    themeRef.current = robotTheme;
  }, [robotTheme]);

  useEffect(() => {
    if (!actionTrigger) return;
    const duration =
      actionTrigger.type === "dance"
        ? 2.4
        : actionTrigger.type === "punch"
        ? 1.55
        : actionTrigger.type === "slap-left" ||
          actionTrigger.type === "slap-right"
        ? 1.75
        : 1.15;
    activeActionRef.current = {
      type: actionTrigger.type,
      startTime: clockTimeRef.current,
      duration,
    };
  }, [actionTrigger]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let rafId = 0;
    let renderer: THREE.WebGLRenderer | null = null;

    try {
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(
        hologramMode ? 36 : 34,
        1,
        0.1,
        50
      );
      camera.position.set(
        0,
        hologramMode ? -0.15 : 0.15,
        hologramMode ? 5.65 : 4.15
      );

      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(size, size);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.3;

      container.innerHTML = "";
      container.appendChild(renderer.domElement);

      // Studio + Holographic lighting
      scene.add(new THREE.AmbientLight(0xdbeafe, 1.0));
      const keyLight = new THREE.DirectionalLight(0xffffff, 2.4);
      keyLight.position.set(3, 4.5, 4);
      scene.add(keyLight);

      const blueRim = new THREE.PointLight(0x00aaff, 5.2, 12);
      blueRim.position.set(-2.6, 1.2, 2.8);
      scene.add(blueRim);

      const violetUnder = new THREE.PointLight(
        hologramMode ? 0x8b5cf6 : 0x00e5ff,
        4.0,
        10
      );
      violetUnder.position.set(2.2, -2.2, 2.2);
      scene.add(violetUnder);

      const cyanProjectorLight = new THREE.PointLight(0x00e5ff, 4.5, 10);
      cyanProjectorLight.position.set(0, -2.6, 1.4);
      scene.add(cyanProjectorLight);

      const robotGroup = new THREE.Group();
      scene.add(robotGroup);

      // Materials
      const silverMetal = new THREE.MeshStandardMaterial({
        color: 0xe8eef8,
        metalness: 0.8,
        roughness: 0.18,
      });

      const darkTrim = new THREE.MeshStandardMaterial({
        color: 0x1e293b,
        metalness: 0.85,
        roughness: 0.28,
      });

      const crestBlueMetal = new THREE.MeshStandardMaterial({
        color: 0x1d4ed8,
        emissive: 0x0a2e8a,
        emissiveIntensity: 0.55,
        metalness: 0.82,
        roughness: 0.22,
      });

      const visorMat = new THREE.MeshStandardMaterial({
        color: 0x04070f,
        metalness: 0.92,
        roughness: 0.08,
      });

      const eyeMat = new THREE.MeshStandardMaterial({
        color: 0x00e5ff,
        emissive: 0x00c8ff,
        emissiveIntensity: 2.5,
        roughness: 0.1,
      });

      const earGlowMat = new THREE.MeshStandardMaterial({
        color: 0x00c8ff,
        emissive: 0x00aaff,
        emissiveIntensity: 2.2,
        roughness: 0.15,
      });

      const mouthMat = new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        emissive: 0x00d4ff,
        emissiveIntensity: 2.2,
        roughness: 0.15,
      });

      const coolShadesMat = new THREE.MeshStandardMaterial({
        color: 0x020617,
        emissive: 0x00e5ff,
        emissiveIntensity: 0.75,
        metalness: 0.95,
        roughness: 0.05,
      });

      const starMat = new THREE.MeshStandardMaterial({
        color: 0xfef08a,
        emissive: 0xfacc15,
        emissiveIntensity: 2.6,
        roughness: 0.15,
      });

      const holoRingMat = new THREE.MeshBasicMaterial({
        color: 0x00e5ff,
        transparent: true,
        opacity: 0.55,
      });

      // Head group
      const headGroup = new THREE.Group();
      robotGroup.add(headGroup);

      const helmet = new THREE.Mesh(
        new THREE.SphereGeometry(0.95, 40, 40),
        silverMetal
      );
      helmet.scale.set(1.06, 0.96, 0.96);
      headGroup.add(helmet);

      const crest = new THREE.Mesh(
        new THREE.TorusGeometry(0.56, 0.11, 16, 32, Math.PI * 0.72),
        crestBlueMetal
      );
      crest.rotation.y = Math.PI / 2;
      crest.rotation.z = Math.PI * 0.14;
      crest.position.set(0, 0.56, -0.02);
      headGroup.add(crest);

      const visor = new THREE.Mesh(
        new THREE.SphereGeometry(0.84, 36, 36),
        visorMat
      );
      visor.scale.set(0.96, 0.74, 0.44);
      visor.position.set(0, -0.02, 0.62);
      headGroup.add(visor);

      const visorRim = new THREE.Mesh(
        new THREE.TorusGeometry(0.74, 0.032, 16, 48),
        darkTrim
      );
      visorRim.scale.set(1.06, 0.84, 1);
      visorRim.position.set(0, -0.02, 0.84);
      headGroup.add(visorRim);

      // LED Pixel-Art Emoji Face Display mounted inside the obsidian visor!
      const faceCanvas = document.createElement("canvas");
      faceCanvas.width = 256;
      faceCanvas.height = 192;
      const faceCtx = faceCanvas.getContext("2d");
      const faceTexture = new THREE.CanvasTexture(faceCanvas);
      faceTexture.magFilter = THREE.NearestFilter;
      faceTexture.minFilter = THREE.NearestFilter;

      const faceMat = new THREE.MeshBasicMaterial({
        map: faceTexture,
        transparent: true,
        toneMapped: false,
      });
      const faceScreen = new THREE.Mesh(
        new THREE.PlaneGeometry(1.16, 0.86),
        faceMat
      );
      faceScreen.position.set(0, -0.02, 0.99);
      headGroup.add(faceScreen);

      const drawPixelGrid = (
        rows: string[],
        palette: Record<string, string>,
        glowColor: string
      ) => {
        if (!faceCtx) return;
        faceCtx.clearRect(0, 0, 256, 192);
        const cols = 16;
        const rowCount = 12;
        const pxW = 256 / cols;
        const pxH = 192 / rowCount;
        faceCtx.shadowColor = glowColor;
        faceCtx.shadowBlur = 10;
        for (let r = 0; r < Math.min(rowCount, rows.length); r++) {
          const line = rows[r];
          for (let c = 0; c < Math.min(cols, line.length); c++) {
            const ch = line[c];
            const color = palette[ch];
            if (!color) continue;
            faceCtx.fillStyle = color;
            faceCtx.fillRect(
              Math.floor(c * pxW) + 2,
              Math.floor(r * pxH) + 2,
              Math.ceil(pxW) - 4,
              Math.ceil(pxH) - 4
            );
          }
        }
        faceTexture.needsUpdate = true;
      };

      const renderPixelFace = (
        mood: RobotFaceMood,
        mode: RobotState,
        isBlinking: boolean,
        isSlapped: boolean,
        isPunching: boolean,
        t: number
      ) => {
        const speakOpen = mode === "speaking" && Math.sin(t * 16) > 0;
        const tearTick = Math.floor(t * 4) % 2;

        if (isSlapped) {
          drawPixelGrid(
            [
              "................",
              "..YY........YY..",
              ".Y..Y......Y..Y.",
              "..YY........YY..",
              "................",
              "......OOOO......",
              ".....O....O.....",
              ".....O....O.....",
              "......OOOO......",
              "................",
              "................",
              "................",
            ],
            { Y: "#FACC15", O: "#FF6B35" },
            "#FACC15"
          );
          return;
        }

        if (isPunching || mood === "angry") {
          drawPixelGrid(
            [
              "................",
              "..RR........RR..",
              "...RR......RR...",
              "..RRR......RRR..",
              "..RRR......RRR..",
              "................",
              "................",
              ".....RRRRRR.....",
              "....RR....RR....",
              "....R......R....",
              "................",
              "................",
            ],
            { R: "#FF3B30" },
            "#FF3B30"
          );
          return;
        }

        if (mood === "happy") {
          drawPixelGrid(
            [
              "................",
              "................",
              "...CC......CC...",
              "..C..C....C..C..",
              "................",
              ".PP..........PP.",
              ".PP..........PP.",
              "....CC....CC....",
              ".....CCCCCC.....",
              speakOpen ? "......WWWW......" : "................",
              "................",
              "................",
            ],
            { C: "#00E5FF", P: "#FF66B2", W: "#FFFFFF" },
            "#00E5FF"
          );
          return;
        }

        if (mood === "sad") {
          drawPixelGrid(
            [
              "................",
              "................",
              "...BB......BB...",
              "..BBB......BBB..",
              "..BBB......BBB..",
              tearTick ? "..TT........TT.." : "................",
              tearTick ? "..TT........TT.." : "..TT........TT..",
              ".....BBBBBB.....",
              "....BB....BB....",
              "...B........B...",
              "................",
              "................",
            ],
            { B: "#60A5FA", T: "#00E5FF" },
            "#3B82F6"
          );
          return;
        }

        if (mood === "cool") {
          drawPixelGrid(
            [
              "................",
              "................",
              ".CCCCCCCCCCCCCC.",
              ".CGGGGC..CGGGGC.",
              ".CGGGGC..CGGGGC.",
              "..CCCC....CCCC..",
              "................",
              ".........CCC....",
              ".....CCCCC......",
              speakOpen ? "......CCC......." : "................",
              "................",
              "................",
            ],
            { C: "#00E5FF", G: "#0F172A" },
            "#00E5FF"
          );
          return;
        }

        if (mood === "wink") {
          drawPixelGrid(
            [
              "................",
              "................",
              "...CC........... ",
              "..CCCC....CCCC..",
              "..CCCC..........",
              "................",
              "....CCCCCCCC....",
              ".....CCPPCC.....",
              "......PPPP......",
              "......PPPP......",
              "................",
              "................",
            ],
            { C: "#00E5FF", P: "#FF5C8A" },
            "#00E5FF"
          );
          return;
        }

        if (mood === "laugh") {
          drawPixelGrid(
            [
              "................",
              "..CC........CC..",
              "...CC......CC...",
              "..CC........CC..",
              "................",
              ".TT..WWWWWW..TT.",
              ".TT.WWRRRRWW.TT.",
              "....WWRRRRWW....",
              ".....WWWWWW.....",
              "................",
              "................",
              "................",
            ],
            { C: "#00E5FF", T: "#38BDF8", W: "#FFFFFF", R: "#FF5C8A" },
            "#00E5FF"
          );
          return;
        }

        // Default Normal LED Cyber Face (with blinking + speaking lip-sync!)
        if (isBlinking) {
          drawPixelGrid(
            [
              "................",
              "................",
              "................",
              "..CCCC....CCCC..",
              "................",
              "................",
              "................",
              speakOpen ? ".....CCCCCC....." : ".....CC..CC.....",
              speakOpen ? ".....CCCCCC....." : "......CCCC......",
              "................",
              "................",
              "................",
            ],
            { C: "#00E5FF" },
            "#00E5FF"
          );
        } else {
          drawPixelGrid(
            [
              "................",
              "................",
              "...CC......CC...",
              "..CCCC....CCCC..",
              "..CCCC....CCCC..",
              "...CC......CC...",
              "................",
              speakOpen ? "....CCCCCCCC...." : "................",
              speakOpen ? ".....CCCCCC....." : "......CCCC......",
              "................",
              "................",
              "................",
            ],
            { C: "#00E5FF" },
            "#00E5FF"
          );
        }
      };

      // Keep dummy refs for compatibility with existing animation block
      const eyeGeo = new THREE.BoxGeometry(0.001, 0.001, 0.001);
      const leftEye = new THREE.Mesh(eyeGeo, eyeMat);
      leftEye.visible = false;
      const rightEye = new THREE.Mesh(eyeGeo, eyeMat);
      rightEye.visible = false;
      const leftBrow = new THREE.Mesh(eyeGeo, eyeMat);
      leftBrow.visible = false;
      const rightBrow = new THREE.Mesh(eyeGeo, eyeMat);
      rightBrow.visible = false;
      const coolShades = new THREE.Mesh(eyeGeo, coolShadesMat);
      coolShades.visible = false;

      // Talking Tom dizzy stars orbiting above head when slapped!
      const dizzyStarsGroup = new THREE.Group();
      dizzyStarsGroup.position.set(0, 1.08, 0);
      dizzyStarsGroup.visible = false;
      const starGeo = new THREE.OctahedronGeometry(0.1, 0);
      for (let i = 0; i < 5; i++) {
        const a = (i / 5) * Math.PI * 2;
        const star = new THREE.Mesh(starGeo, starMat);
        star.position.set(Math.cos(a) * 0.72, 0, Math.sin(a) * 0.72);
        dizzyStarsGroup.add(star);
      }
      headGroup.add(dizzyStarsGroup);

      const mouthGroup = new THREE.Group();
      mouthGroup.visible = false;
      const mouthBars: THREE.Mesh[] = [];

      // Earpods
      for (const side of [-1, 1]) {
        const earBase = new THREE.Mesh(
          new THREE.CylinderGeometry(0.26, 0.3, 0.18, 28),
          darkTrim
        );
        earBase.rotation.z = Math.PI / 2;
        earBase.position.set(side * 1.0, -0.02, 0.02);
        headGroup.add(earBase);

        const earRing = new THREE.Mesh(
          new THREE.TorusGeometry(0.18, 0.032, 14, 32),
          earGlowMat
        );
        earRing.rotation.y = Math.PI / 2;
        earRing.position.set(side * 1.09, -0.02, 0.02);
        headGroup.add(earRing);

        const earCore = new THREE.Mesh(
          new THREE.SphereGeometry(0.075, 16, 16),
          earGlowMat
        );
        earCore.position.set(side * 1.08, -0.02, 0.02);
        headGroup.add(earCore);
      }

      // Full Hologram Body
      let leftArm: THREE.Mesh | null = null;
      let rightArm: THREE.Mesh | null = null;
      let chestCore: THREE.Mesh | null = null;
      let holoRingsGroup: THREE.Group | null = null;
      const holoParticles: THREE.Mesh[] = [];

      if (hologramMode) {
        const neck = new THREE.Mesh(
          new THREE.CylinderGeometry(0.22, 0.26, 0.24, 24),
          darkTrim
        );
        neck.position.set(0, -0.96, 0);
        robotGroup.add(neck);

        const torso = new THREE.Mesh(
          new THREE.CylinderGeometry(0.64, 0.34, 1.02, 32),
          silverMetal
        );
        torso.position.set(0, -1.52, 0);
        robotGroup.add(torso);

        const torsoBottom = new THREE.Mesh(
          new THREE.SphereGeometry(0.34, 24, 16),
          darkTrim
        );
        torsoBottom.position.set(0, -2.02, 0);
        robotGroup.add(torsoBottom);

        const chestTrim = new THREE.Mesh(
          new THREE.TorusGeometry(0.21, 0.032, 14, 32),
          darkTrim
        );
        chestTrim.position.set(0, -1.46, 0.56);
        robotGroup.add(chestTrim);

        chestCore = new THREE.Mesh(
          new THREE.SphereGeometry(0.16, 24, 24),
          eyeMat
        );
        chestCore.scale.set(1, 1, 0.5);
        chestCore.position.set(0, -1.46, 0.55);
        robotGroup.add(chestCore);

        const armGeo = new THREE.CapsuleGeometry(0.13, 0.56, 12, 20);
        leftArm = new THREE.Mesh(armGeo, silverMetal);
        leftArm.position.set(-0.92, -1.54, 0.06);
        leftArm.rotation.z = -0.34;
        robotGroup.add(leftArm);

        rightArm = new THREE.Mesh(armGeo, silverMetal);
        rightArm.position.set(0.92, -1.54, 0.06);
        rightArm.rotation.z = 0.34;
        robotGroup.add(rightArm);

        holoRingsGroup = new THREE.Group();
        holoRingsGroup.position.set(0, -1.35, 0);
        holoRingsGroup.rotation.x = 0.28;
        robotGroup.add(holoRingsGroup);

        const r1 = new THREE.Mesh(
          new THREE.TorusGeometry(1.52, 0.018, 12, 64),
          holoRingMat
        );
        r1.rotation.x = Math.PI / 2;
        holoRingsGroup.add(r1);

        const r2 = new THREE.Mesh(
          new THREE.TorusGeometry(1.88, 0.014, 12, 64, Math.PI * 1.45),
          holoRingMat
        );
        r2.rotation.x = Math.PI / 2;
        r2.position.y = -0.18;
        holoRingsGroup.add(r2);

        const pGeo = new THREE.SphereGeometry(0.032, 8, 8);
        for (let i = 0; i < 18; i++) {
          const p = new THREE.Mesh(pGeo, earGlowMat);
          const angle = (i / 18) * Math.PI * 2;
          const radius = 1.15 + (i % 3) * 0.36;
          p.position.set(
            Math.cos(angle) * radius,
            -2.1 + (i % 5) * 0.65,
            Math.sin(angle) * radius
          );
          p.userData = { angle, radius, speed: 0.45 + (i % 4) * 0.18 };
          robotGroup.add(p);
          holoParticles.push(p);
        }
      }

      // Orbit ring
      const orbitGroup = new THREE.Group();
      orbitGroup.position.set(0, hologramMode ? -1.4 : -0.18, 0);
      orbitGroup.rotation.x = 0.32;
      robotGroup.add(orbitGroup);

      const dotCount = 34;
      const dotGeo = new THREE.SphereGeometry(0.028, 8, 8);
      for (let i = 0; i < dotCount; i++) {
        const angle = (i / dotCount) * Math.PI * 2;
        const radius = hologramMode ? 1.65 : 1.48;
        const dot = new THREE.Mesh(dotGeo, earGlowMat);
        dot.position.set(Math.cos(angle) * radius, 0, Math.sin(angle) * radius);
        orbitGroup.add(dot);
      }

      // Full-range smooth cursor tracking!
      let targetLookX = 0;
      let targetLookY = 0;
      const onPointerMove = (e: PointerEvent) => {
        const nx = (e.clientX / window.innerWidth) * 2 - 1;
        const ny = (e.clientY / window.innerHeight) * 2 - 1;
        targetLookX = Math.max(-0.55, Math.min(0.55, nx * 0.52));
        targetLookY = Math.max(-0.32, Math.min(0.32, ny * 0.32));
      };
      window.addEventListener("pointermove", onPointerMove, { passive: true });

      const clock = new THREE.Clock();
      let nextBlinkAt = 2.4;

      const animate = () => {
        rafId = requestAnimationFrame(animate);
        const t = clock.getElapsedTime();
        clockTimeRef.current = t;
        const mode = stateRef.current;
        const mood = faceMoodRef.current;
        const pal = THEME_PALETTES[themeRef.current] || THEME_PALETTES.silver;

        // Live theme material update
        silverMetal.color.setHex(pal.body);
        crestBlueMetal.color.setHex(pal.crest);
        earGlowMat.color.setHex(pal.glow);
        earGlowMat.emissive.setHex(pal.glow);
        holoRingMat.color.setHex(pal.ring);

        // Check active stunt, slap, or angry screen punch
        let actionProgress = -1;
        let actionType: RobotActionTrigger["type"] | null = null;
        if (activeActionRef.current) {
          const elapsed = t - activeActionRef.current.startTime;
          if (elapsed <= activeActionRef.current.duration) {
            actionProgress = elapsed / activeActionRef.current.duration;
            actionType = activeActionRef.current.type;
          } else {
            activeActionRef.current = null;
          }
        }

        const isSlapped =
          actionType === "slap-left" || actionType === "slap-right";
        const isPunching = actionType === "punch";

        // Base floating + stunt body kinematics
        const baseY = hologramMode ? 0.38 : 0;
        let bodyY =
          baseY +
          Math.sin(t * (mode === "happy" || mood === "happy" ? 4.0 : 2.1)) *
            (mood === "sad" ? 0.04 : 0.085);
        let bodyX = 0;
        let bodyZ = 0;
        let bodyRotX = 0;
        let bodyRotY = 0;
        let bodyRotZ = 0;

        if (actionType === "flip") {
          const p = actionProgress;
          bodyRotX = -p * Math.PI * 2;
          bodyY = baseY + Math.sin(p * Math.PI) * 0.62;
        } else if (actionType === "spin") {
          const p = actionProgress;
          bodyRotY = p * Math.PI * 4;
          bodyY = baseY + Math.sin(p * Math.PI) * 0.35;
        } else if (actionType === "dance") {
          const p = actionProgress;
          bodyX = Math.sin(p * Math.PI * 6) * 0.28;
          bodyY = baseY + Math.abs(Math.sin(p * Math.PI * 6)) * 0.24;
          bodyRotZ = Math.sin(p * Math.PI * 6) * 0.16;
          bodyRotY = Math.sin(p * Math.PI * 3) * 0.35;
          // Automatic 360° Backflip right in the middle of the dance!
          if (p >= 0.42 && p <= 0.78) {
            const fp = (p - 0.42) / 0.36;
            bodyRotX = -fp * Math.PI * 2;
            bodyY = baseY + Math.sin(fp * Math.PI) * 0.65;
          }
        } else if (isPunching) {
          const p = actionProgress;
          if (p < 0.25) {
            // Wind-up back
            const k = p / 0.25;
            bodyZ = -0.75 * k;
            bodyRotY = -0.35 * k;
          } else if (p < 0.45) {
            // Rocket forward & PUNCH THE SCREEN!
            const k = (p - 0.25) / 0.2;
            bodyZ = -0.75 + 3.1 * k;
            bodyRotY = -0.35 + 0.72 * k;
            bodyY = baseY + 0.25 * k;
          } else {
            // Smooth recoil back to center
            const k = (p - 0.45) / 0.55;
            bodyZ = 2.35 * (1 - k);
            bodyRotY = 0.37 * (1 - k);
            bodyY = baseY + 0.25 * (1 - k);
          }
        } else if (isSlapped) {
          const dir = actionType === "slap-left" ? 1 : -1;
          const decay = 1 - actionProgress;
          bodyX = dir * Math.sin(actionProgress * Math.PI * 4) * 0.36 * decay;
          bodyRotZ = -dir * Math.sin(actionProgress * Math.PI * 5) * 0.42 * decay;
          bodyRotY = dir * Math.sin(actionProgress * Math.PI * 3) * 0.7 * decay;
        }

        robotGroup.position.set(bodyX, bodyY, bodyZ);
        robotGroup.rotation.set(bodyRotX, bodyRotY, bodyRotZ);

        // Dizzy stars when slapped
        dizzyStarsGroup.visible = isSlapped;
        if (isSlapped) {
          dizzyStarsGroup.rotation.y = t * 7.5;
        }

        // Orbit rings
        const orbitSpeed =
          actionType === "spin"
            ? 6.0
            : mode === "thinking"
            ? 2.6
            : mode === "listening"
            ? 1.9
            : 0.85;
        orbitGroup.rotation.y = t * orbitSpeed;

        if (holoRingsGroup) {
          holoRingsGroup.rotation.y =
            -t * (actionType === "spin" ? 5.5 : mode === "speaking" ? 1.8 : 0.9);
          holoRingsGroup.rotation.z = Math.sin(t * 1.2) * 0.08;
        }

        // Arms animation
        if (leftArm && rightArm) {
          if (actionType === "spin" || actionType === "flip") {
            leftArm.rotation.z = -1.25;
            rightArm.rotation.z = 1.25;
          } else if (actionType === "dance") {
            const d = Math.sin(t * 14) * 0.65;
            leftArm.rotation.z = -0.75 + d;
            rightArm.rotation.z = 0.75 + d;
          } else if (isPunching) {
            leftArm.rotation.z = -0.6;
            rightArm.rotation.z = 1.45;
            rightArm.rotation.x = -1.2;
          } else if (isSlapped) {
            leftArm.rotation.z = -1.1 + Math.sin(t * 22) * 0.3;
            rightArm.rotation.z = 1.1 - Math.sin(t * 22) * 0.3;
            rightArm.rotation.x = 0;
          } else if (mood === "angry") {
            leftArm.rotation.z = -0.58 + Math.sin(t * 16) * 0.08;
            rightArm.rotation.z = 0.58 - Math.sin(t * 16) * 0.08;
            rightArm.rotation.x = 0;
          } else if (mood === "sad") {
            leftArm.rotation.z = -0.14;
            rightArm.rotation.z = 0.14;
            rightArm.rotation.x = 0;
          } else {
            const speakWave =
              mode === "speaking"
                ? Math.sin(t * 7.5) * 0.24
                : mode === "happy" || mood === "happy"
                ? Math.sin(t * 5.5) * 0.28
                : Math.sin(t * 1.8) * 0.06;
            leftArm.rotation.z = -0.34 - speakWave;
            rightArm.rotation.z = 0.34 + speakWave;
            rightArm.rotation.x = 0;
          }
        }

        if (chestCore) {
          const pulse =
            mode === "speaking" || isSlapped
              ? 1 + Math.abs(Math.sin(t * 12)) * 0.28
              : 1 + Math.sin(t * 2.5) * 0.07;
          chestCore.scale.set(pulse, pulse, 0.5);
        }

        for (const p of holoParticles) {
          const { angle, radius, speed } = p.userData as {
            angle: number;
            radius: number;
            speed: number;
          };
          p.position.y += 0.012 * speed * (mode === "speaking" ? 1.8 : 1);
          if (p.position.y > 1.4) p.position.y = -2.2;
          const a = angle + t * 0.45 * speed;
          p.position.x = Math.cos(a) * radius;
          p.position.z = Math.sin(a) * radius;
        }

        // Head orientation (follows cursor smoothly!)
        let desiredRotY = targetLookX;
        let desiredRotX = targetLookY;
        let desiredRotZ = 0;

        if (mood === "sad") {
          desiredRotX = targetLookY * 0.5 + 0.18;
          desiredRotZ = -0.1;
        } else if (mood === "angry") {
          desiredRotX = targetLookY * 0.7 - 0.08;
          desiredRotZ = Math.sin(t * 24) * 0.025;
        } else if (mood === "cool") {
          desiredRotZ = 0.09;
        }

        if (mode === "listening") {
          desiredRotZ = Math.sin(t * 2.5) * 0.12 + 0.08;
        } else if (mode === "thinking") {
          desiredRotY = Math.sin(t * 2.2) * 0.28;
        } else if (mode === "speaking") {
          desiredRotY = targetLookX * 0.75 + Math.sin(t * 5.2) * 0.08;
          desiredRotX = targetLookY * 0.65 + Math.sin(t * 7.5) * 0.04;
        }

        headGroup.rotation.y += (desiredRotY - headGroup.rotation.y) * 0.12;
        headGroup.rotation.x += (desiredRotX - headGroup.rotation.x) * 0.12;
        headGroup.rotation.z += (desiredRotZ - headGroup.rotation.z) * 0.12;

        // Eye & Eyebrow Expressions by Face Mood / State
        coolShades.visible = mood === "cool" && !isSlapped;

        if (isSlapped || mode === "error") {
          eyeMat.color.setHex(0xf97316);
          eyeMat.emissive.setHex(0xef4444);
          eyeMat.emissiveIntensity = 2.8;
          leftBrow.rotation.z = Math.PI / 2 + 0.35;
          rightBrow.rotation.z = Math.PI / 2 - 0.35;
        } else if (isPunching || mood === "angry") {
          eyeMat.color.setHex(0xff3b30);
          eyeMat.emissive.setHex(0xdc2626);
          eyeMat.emissiveIntensity = 3.2;
          leftBrow.rotation.z = Math.PI / 2 - 0.42;
          rightBrow.rotation.z = Math.PI / 2 + 0.42;
          leftBrow.position.y = 0.23;
          rightBrow.position.y = 0.23;
        } else if (mood === "sad") {
          eyeMat.color.setHex(0x60a5fa);
          eyeMat.emissive.setHex(0x3b82f6);
          eyeMat.emissiveIntensity = 1.9;
          leftBrow.rotation.z = Math.PI / 2 + 0.38;
          rightBrow.rotation.z = Math.PI / 2 - 0.38;
          leftBrow.position.y = 0.29;
          rightBrow.position.y = 0.29;
        } else if (mood === "happy" || mode === "happy") {
          eyeMat.color.setHex(0x22d3ee);
          eyeMat.emissive.setHex(0x00e5ff);
          eyeMat.emissiveIntensity = 3.0;
          leftBrow.rotation.z = Math.PI / 2 + 0.18;
          rightBrow.rotation.z = Math.PI / 2 - 0.18;
          leftBrow.position.y = 0.31;
          rightBrow.position.y = 0.31;
        } else {
          eyeMat.color.setHex(0x00e5ff);
          eyeMat.emissive.setHex(0x00c8ff);
          eyeMat.emissiveIntensity = mode === "listening" ? 3.0 : 2.5;
          leftBrow.rotation.z = Math.PI / 2 + 0.12;
          rightBrow.rotation.z = Math.PI / 2 - 0.12;
          leftBrow.position.y = 0.28;
          rightBrow.position.y = 0.28;
        }

        // Blinking & Pixel-Art LED Emoji Face update
        let blinkScaleY = 1;
        let isBlinking = false;
        if (t >= nextBlinkAt) {
          const blinkElapsed = t - nextBlinkAt;
          if (blinkElapsed < 0.16) {
            isBlinking = true;
            blinkScaleY = Math.max(
              0.08,
              Math.abs(Math.cos((blinkElapsed / 0.16) * Math.PI))
            );
          } else {
            nextBlinkAt = t + 2.8 + Math.random() * 2.6;
          }
        }

        renderPixelFace(mood, mode, isBlinking, isSlapped, isPunching, t);

        if (isSlapped) {
          leftEye.scale.set(1.25, 0.38, 1);
          rightEye.scale.set(0.85, 1.15, 1);
        } else if (mood === "happy" || mode === "happy") {
          leftEye.scale.set(1.18, 0.65 * blinkScaleY, 1);
          rightEye.scale.set(1.18, 0.65 * blinkScaleY, 1);
        } else if (mood === "angry") {
          leftEye.scale.set(1.05, 0.72 * blinkScaleY, 1);
          rightEye.scale.set(1.05, 0.72 * blinkScaleY, 1);
        } else if (mood === "sad") {
          leftEye.scale.set(0.92, 0.78 * blinkScaleY, 1);
          rightEye.scale.set(0.92, 0.78 * blinkScaleY, 1);
        } else {
          leftEye.scale.set(1, blinkScaleY, 1);
          rightEye.scale.set(1, blinkScaleY, 1);
        }

        // Mouth animation
        if (mode === "speaking") {
          mouthGroup.visible = true;
          mouthBars.forEach((bar, idx) => {
            const wave = 0.55 + Math.abs(Math.sin(t * 14 + idx * 1.4)) * 1.45;
            bar.scale.set(wave, 1.15, 1);
          });
        } else if (mood === "happy" || mode === "happy") {
          mouthGroup.visible = true;
          mouthBars.forEach((bar, idx) => {
            bar.scale.set(idx === 1 ? 1.35 : 0.8, 0.85, 1);
          });
        } else if (mood === "angry" || isSlapped) {
          mouthGroup.visible = true;
          mouthBars.forEach((bar) => bar.scale.set(0.9, 1.25, 1));
        } else if (mood === "sad") {
          mouthGroup.visible = true;
          mouthBars.forEach((bar, idx) => {
            bar.scale.set(idx === 1 ? 0.55 : 0.4, 0.7, 1);
          });
        } else {
          mouthGroup.visible = false;
        }

        renderer?.render(scene, camera);
      };

      animate();

      return () => {
        cancelAnimationFrame(rafId);
        window.removeEventListener("pointermove", onPointerMove);
        renderer?.dispose();
        if (renderer?.domElement && container.contains(renderer.domElement)) {
          container.removeChild(renderer.domElement);
        }
      };
    } catch {
      return () => {
        cancelAnimationFrame(rafId);
      };
    }
  }, [size, hologramMode]);

  return (
    <div
      ref={containerRef}
      style={{ width: size, height: size }}
      className={`select-none pointer-events-none flex items-center justify-center ${className}`}
      aria-hidden="true"
    />
  );
}
