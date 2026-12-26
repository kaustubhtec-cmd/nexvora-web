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

interface NexvoraRobot3DProps {
  state: RobotState;
  size?: number;
  hologramMode?: boolean;
  className?: string;
}

export function NexvoraRobot3D({
  state,
  size = 88,
  hologramMode = false,
  className = "",
}: NexvoraRobot3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const stateRef = useRef<RobotState>(state);

  useEffect(() => {
    stateRef.current = state;
  }, [state]);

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
      camera.position.set(0, hologramMode ? -0.15 : 0.15, hologramMode ? 5.65 : 4.15);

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

      // Studio + Holographic cyan/violet lighting
      const ambient = new THREE.AmbientLight(0xdbeafe, 1.0);
      scene.add(ambient);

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

      // Root floating group
      const robotGroup = new THREE.Group();
      if (hologramMode) {
        robotGroup.position.y = 0.25;
      }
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

      const eyeGeo = new THREE.CapsuleGeometry(0.115, 0.16, 12, 20);
      const leftEye = new THREE.Mesh(eyeGeo, eyeMat);
      leftEye.position.set(-0.27, 0.02, 0.96);
      headGroup.add(leftEye);

      const rightEye = new THREE.Mesh(eyeGeo, eyeMat);
      rightEye.position.set(0.27, 0.02, 0.96);
      headGroup.add(rightEye);

      const browGeo = new THREE.CapsuleGeometry(0.022, 0.14, 8, 12);
      const leftBrow = new THREE.Mesh(browGeo, eyeMat);
      leftBrow.rotation.z = Math.PI / 2 + 0.15;
      leftBrow.position.set(-0.27, 0.28, 0.94);
      headGroup.add(leftBrow);

      const rightBrow = new THREE.Mesh(browGeo, eyeMat);
      rightBrow.rotation.z = Math.PI / 2 - 0.15;
      rightBrow.position.set(0.27, 0.28, 0.94);
      headGroup.add(rightBrow);

      // Speaking lip-sync mouth bars
      const mouthGroup = new THREE.Group();
      mouthGroup.position.set(0, -0.26, 0.95);
      const mouthBars: THREE.Mesh[] = [];
      for (let i = -1; i <= 1; i++) {
        const bar = new THREE.Mesh(
          new THREE.CapsuleGeometry(0.028, 0.08, 8, 12),
          mouthMat
        );
        bar.position.set(i * 0.1, 0, 0);
        bar.rotation.z = Math.PI / 2;
        mouthGroup.add(bar);
        mouthBars.push(bar);
      }
      headGroup.add(mouthGroup);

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

      // Full Hologram Body (Torso + Glowing Chest Core + Articulated Arms + Concentric Holo Rings)
      let leftArm: THREE.Mesh | null = null;
      let rightArm: THREE.Mesh | null = null;
      let chestCore: THREE.Mesh | null = null;
      let holoRingsGroup: THREE.Group | null = null;
      const holoParticles: THREE.Mesh[] = [];

      if (hologramMode) {
        // Sleek neck joint
        const neck = new THREE.Mesh(
          new THREE.CylinderGeometry(0.22, 0.26, 0.24, 24),
          darkTrim
        );
        neck.position.set(0, -0.96, 0);
        robotGroup.add(neck);

        // Metallic tapered torso
        const torso = new THREE.Mesh(
          new THREE.CylinderGeometry(0.64, 0.34, 1.02, 32),
          silverMetal
        );
        torso.position.set(0, -1.52, 0);
        robotGroup.add(torso);

        // Rounded lower torso cap
        const torsoBottom = new THREE.Mesh(
          new THREE.SphereGeometry(0.34, 24, 16),
          darkTrim
        );
        torsoBottom.position.set(0, -2.02, 0);
        robotGroup.add(torsoBottom);

        // Glowing electric-blue chest core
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

        // Sleek floating articulated arms
        const armGeo = new THREE.CapsuleGeometry(0.13, 0.56, 12, 20);
        leftArm = new THREE.Mesh(armGeo, silverMetal);
        leftArm.position.set(-0.92, -1.54, 0.06);
        leftArm.rotation.z = -0.34;
        robotGroup.add(leftArm);

        rightArm = new THREE.Mesh(armGeo, silverMetal);
        rightArm.position.set(0.92, -1.54, 0.06);
        rightArm.rotation.z = 0.34;
        robotGroup.add(rightArm);

        // Concentric cyan holographic rings around waist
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

        // Rising holographic light particles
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

      // Dotted electric-blue orbit ring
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

      // Mouse tracking
      let targetLookX = 0;
      let targetLookY = 0;
      const onPointerMove = (e: PointerEvent) => {
        const nx = (e.clientX / window.innerWidth) * 2 - 1;
        const ny = (e.clientY / window.innerHeight) * 2 - 1;
        targetLookX = Math.max(-0.28, Math.min(0.28, nx * 0.26));
        targetLookY = Math.max(-0.18, Math.min(0.18, ny * 0.18));
      };
      window.addEventListener("pointermove", onPointerMove, { passive: true });

      const clock = new THREE.Clock();
      let nextBlinkAt = 2.4;

      const animate = () => {
        rafId = requestAnimationFrame(animate);
        const t = clock.getElapsedTime();
        const mode = stateRef.current;

        const baseY = hologramMode ? 0.38 : 0;
        const floatAmp =
          mode === "happy" ? 0.14 : mode === "speaking" ? 0.11 : 0.08;
        const floatSpeed =
          mode === "happy" ? 4.2 : mode === "thinking" ? 3.0 : 2.1;
        robotGroup.position.y = baseY + Math.sin(t * floatSpeed) * floatAmp;

        const orbitSpeed =
          mode === "thinking" ? 2.6 : mode === "listening" ? 1.9 : 0.85;
        orbitGroup.rotation.y = t * orbitSpeed;

        if (holoRingsGroup) {
          holoRingsGroup.rotation.y = -t * (mode === "speaking" ? 1.8 : 0.9);
          holoRingsGroup.rotation.z = Math.sin(t * 1.2) * 0.08;
        }

        // Articulated arm gestures when speaking or happy
        if (leftArm && rightArm) {
          const speakWave =
            mode === "speaking"
              ? Math.sin(t * 7.5) * 0.22
              : mode === "happy"
              ? Math.sin(t * 5.5) * 0.28
              : Math.sin(t * 1.8) * 0.06;
          leftArm.rotation.z = -0.34 - speakWave;
          rightArm.rotation.z = 0.34 + speakWave;
          leftArm.position.y = -1.54 + Math.sin(t * 2.5) * 0.04;
          rightArm.position.y = -1.54 + Math.cos(t * 2.5) * 0.04;
        }

        if (chestCore) {
          const pulse =
            mode === "speaking"
              ? 1 + Math.abs(Math.sin(t * 11)) * 0.24
              : mode === "listening"
              ? 1 + Math.abs(Math.sin(t * 6)) * 0.18
              : 1 + Math.sin(t * 2.5) * 0.06;
          chestCore.scale.set(pulse, pulse, 0.5);
        }

        // Rising holographic particles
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

        // Head orientation
        let desiredRotY = targetLookX;
        let desiredRotX = targetLookY;
        let desiredRotZ = 0;

        if (mode === "listening") {
          desiredRotZ = Math.sin(t * 2.5) * 0.12 + 0.08;
          desiredRotX = -0.06;
        } else if (mode === "thinking") {
          desiredRotY = Math.sin(t * 2.2) * 0.25;
          desiredRotX = -0.1 + Math.cos(t * 1.8) * 0.06;
        } else if (mode === "speaking") {
          desiredRotY = targetLookX * 0.6 + Math.sin(t * 5.2) * 0.09;
          desiredRotX = Math.sin(t * 7.5) * 0.05;
        } else if (mode === "happy") {
          desiredRotZ = Math.sin(t * 6) * 0.1;
          desiredRotX = -0.08;
        } else if (mode === "error") {
          desiredRotZ = -0.14;
          desiredRotX = 0.08;
        }

        headGroup.rotation.y += (desiredRotY - headGroup.rotation.y) * 0.08;
        headGroup.rotation.x += (desiredRotX - headGroup.rotation.x) * 0.08;
        headGroup.rotation.z += (desiredRotZ - headGroup.rotation.z) * 0.08;

        if (mode === "error") {
          eyeMat.color.setHex(0xf97316);
          eyeMat.emissive.setHex(0xea580c);
          eyeMat.emissiveIntensity = 2.0;
        } else if (mode === "listening") {
          eyeMat.color.setHex(0x38bdf8);
          eyeMat.emissive.setHex(0x00f0ff);
          eyeMat.emissiveIntensity = 2.9 + Math.sin(t * 8) * 0.6;
        } else if (mode === "happy") {
          eyeMat.color.setHex(0x22d3ee);
          eyeMat.emissive.setHex(0x00e5ff);
          eyeMat.emissiveIntensity = 3.0;
        } else {
          eyeMat.color.setHex(0x00e5ff);
          eyeMat.emissive.setHex(0x00c8ff);
          eyeMat.emissiveIntensity = 2.5;
        }

        // Natural blinking
        let blinkScaleY = 1;
        if (t >= nextBlinkAt) {
          const blinkElapsed = t - nextBlinkAt;
          if (blinkElapsed < 0.16) {
            blinkScaleY = Math.max(
              0.08,
              Math.abs(Math.cos((blinkElapsed / 0.16) * Math.PI))
            );
          } else {
            nextBlinkAt = t + 2.8 + Math.random() * 2.6;
          }
        }

        if (mode === "thinking") {
          leftEye.scale.set(1, 0.72 + Math.sin(t * 6) * 0.25, 1);
          rightEye.scale.set(1, 0.72 + Math.cos(t * 6) * 0.25, 1);
        } else if (mode === "happy") {
          leftEye.scale.set(1.12, 0.78 * blinkScaleY, 1);
          rightEye.scale.set(1.12, 0.78 * blinkScaleY, 1);
        } else {
          leftEye.scale.set(1, blinkScaleY, 1);
          rightEye.scale.set(1, blinkScaleY, 1);
        }

        // Mouth lip-sync
        if (mode === "speaking") {
          mouthGroup.visible = true;
          mouthBars.forEach((bar, idx) => {
            const wave = 0.55 + Math.abs(Math.sin(t * 14 + idx * 1.4)) * 1.45;
            bar.scale.set(wave, 1.15, 1);
          });
        } else if (mode === "happy") {
          mouthGroup.visible = true;
          mouthBars.forEach((bar, idx) => {
            bar.scale.set(idx === 1 ? 1.25 : 0.75, 0.85, 1);
          });
        } else if (mode === "listening") {
          mouthGroup.visible = true;
          mouthBars.forEach((bar, idx) => {
            const pulse = 0.45 + Math.abs(Math.sin(t * 6 + idx)) * 0.55;
            bar.scale.set(pulse, 0.7, 1);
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
