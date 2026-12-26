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
  className?: string;
}

export function NexvoraRobot3D({
  state,
  size = 88,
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
      const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 50);
      camera.position.set(0, 0.15, 4.15);

      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(size, size);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.25;

      container.innerHTML = "";
      container.appendChild(renderer.domElement);

      // Studio lighting for metallic silver & electric blue reflections
      const ambient = new THREE.AmbientLight(0xdbeafe, 0.95);
      scene.add(ambient);

      const keyLight = new THREE.DirectionalLight(0xffffff, 2.3);
      keyLight.position.set(3, 4.5, 4);
      scene.add(keyLight);

      const blueRim = new THREE.PointLight(0x0088ff, 4.5, 10);
      blueRim.position.set(-2.5, 1.2, 2.5);
      scene.add(blueRim);

      const cyanUnder = new THREE.PointLight(0x00e5ff, 3.2, 8);
      cyanUnder.position.set(2.2, -1.6, 2.2);
      scene.add(cyanUnder);

      // Root floating group
      const robotGroup = new THREE.Group();
      scene.add(robotGroup);

      // Materials
      const silverMetal = new THREE.MeshStandardMaterial({
        color: 0xe8eef8,
        metalness: 0.78,
        roughness: 0.2,
      });

      const darkTrim = new THREE.MeshStandardMaterial({
        color: 0x1e293b,
        metalness: 0.85,
        roughness: 0.28,
      });

      const crestBlueMetal = new THREE.MeshStandardMaterial({
        color: 0x1d4ed8,
        emissive: 0x0a2e8a,
        emissiveIntensity: 0.5,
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
        emissiveIntensity: 2.3,
        roughness: 0.1,
      });

      const earGlowMat = new THREE.MeshStandardMaterial({
        color: 0x00b4ff,
        emissive: 0x0099ff,
        emissiveIntensity: 2.0,
        roughness: 0.15,
      });

      const mouthMat = new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        emissive: 0x00d4ff,
        emissiveIntensity: 2.0,
        roughness: 0.15,
      });

      // Head group (tracks cursor & animates independently)
      const headGroup = new THREE.Group();
      robotGroup.add(headGroup);

      // Main metallic silver spherical helmet
      const helmetGeo = new THREE.SphereGeometry(0.95, 40, 40);
      const helmet = new THREE.Mesh(helmetGeo, silverMetal);
      helmet.scale.set(1.06, 0.96, 0.96);
      headGroup.add(helmet);

      // Top futuristic metallic blue crest fin
      const crestGeo = new THREE.TorusGeometry(0.56, 0.11, 16, 32, Math.PI * 0.72);
      const crest = new THREE.Mesh(crestGeo, crestBlueMetal);
      crest.rotation.y = Math.PI / 2;
      crest.rotation.z = Math.PI * 0.14;
      crest.position.set(0, 0.56, -0.02);
      headGroup.add(crest);

      // Obsidian curved glass face visor
      const visorGeo = new THREE.SphereGeometry(0.84, 36, 36);
      const visor = new THREE.Mesh(visorGeo, visorMat);
      visor.scale.set(0.96, 0.74, 0.44);
      visor.position.set(0, -0.02, 0.62);
      headGroup.add(visor);

      // Subtle chrome rim around visor
      const visorRimGeo = new THREE.TorusGeometry(0.74, 0.032, 16, 48);
      const visorRim = new THREE.Mesh(visorRimGeo, darkTrim);
      visorRim.scale.set(1.06, 0.84, 1);
      visorRim.position.set(0, -0.02, 0.84);
      headGroup.add(visorRim);

      // Glowing electric-blue oval eyes
      const eyeGeo = new THREE.CapsuleGeometry(0.115, 0.16, 12, 20);
      const leftEye = new THREE.Mesh(eyeGeo, eyeMat);
      leftEye.position.set(-0.27, 0.02, 0.96);
      headGroup.add(leftEye);

      const rightEye = new THREE.Mesh(eyeGeo, eyeMat);
      rightEye.position.set(0.27, 0.02, 0.96);
      headGroup.add(rightEye);

      // Subtle expressive eyebrows
      const browGeo = new THREE.CapsuleGeometry(0.022, 0.14, 8, 12);
      const leftBrow = new THREE.Mesh(browGeo, eyeMat);
      leftBrow.rotation.z = Math.PI / 2 + 0.15;
      leftBrow.position.set(-0.27, 0.28, 0.94);
      headGroup.add(leftBrow);

      const rightBrow = new THREE.Mesh(browGeo, eyeMat);
      rightBrow.rotation.z = Math.PI / 2 - 0.15;
      rightBrow.position.set(0.27, 0.28, 0.94);
      headGroup.add(rightBrow);

      // Speaking lip-sync mouth bars (3 glowing equalizer segments)
      const mouthGroup = new THREE.Group();
      mouthGroup.position.set(0, -0.26, 0.95);
      const mouthBars: THREE.Mesh[] = [];
      for (let i = -1; i <= 1; i++) {
        const barGeo = new THREE.CapsuleGeometry(0.028, 0.08, 8, 12);
        const bar = new THREE.Mesh(barGeo, mouthMat);
        bar.position.set(i * 0.1, 0, 0);
        bar.rotation.z = Math.PI / 2;
        mouthGroup.add(bar);
        mouthBars.push(bar);
      }
      headGroup.add(mouthGroup);

      // Left & right futuristic glowing earpods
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

      // Futuristic dotted electric-blue orbit ring around robot
      const orbitGroup = new THREE.Group();
      orbitGroup.position.set(0, -0.18, 0);
      orbitGroup.rotation.x = 0.32;
      robotGroup.add(orbitGroup);

      const dotCount = 34;
      const dotGeo = new THREE.SphereGeometry(0.028, 8, 8);
      for (let i = 0; i < dotCount; i++) {
        const angle = (i / dotCount) * Math.PI * 2;
        const dot = new THREE.Mesh(dotGeo, earGlowMat);
        dot.position.set(Math.cos(angle) * 1.48, 0, Math.sin(angle) * 1.48);
        orbitGroup.add(dot);
      }

      // Mouse tracking for subtle interactive head movement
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
      let nextBlinkAt = 2.6;

      const animate = () => {
        rafId = requestAnimationFrame(animate);
        const t = clock.getElapsedTime();
        const mode = stateRef.current;

        // Floating hover + breathing
        const floatAmp = mode === "happy" ? 0.14 : mode === "speaking" ? 0.1 : 0.075;
        const floatSpeed = mode === "happy" ? 4.2 : mode === "thinking" ? 3.0 : 2.1;
        robotGroup.position.y = Math.sin(t * floatSpeed) * floatAmp;

        // Orbit ring rotation
        const orbitSpeed =
          mode === "thinking" ? 2.4 : mode === "listening" ? 1.8 : 0.75;
        orbitGroup.rotation.y = t * orbitSpeed;

        // Head orientation by state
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
          desiredRotY = targetLookX * 0.6 + Math.sin(t * 5.2) * 0.08;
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

        // Eye color & glow per state
        if (mode === "error") {
          eyeMat.color.setHex(0xf97316);
          eyeMat.emissive.setHex(0xea580c);
          eyeMat.emissiveIntensity = 2.0;
        } else if (mode === "listening") {
          eyeMat.color.setHex(0x38bdf8);
          eyeMat.emissive.setHex(0x00f0ff);
          eyeMat.emissiveIntensity = 2.8 + Math.sin(t * 8) * 0.6;
        } else if (mode === "happy") {
          eyeMat.color.setHex(0x22d3ee);
          eyeMat.emissive.setHex(0x00e5ff);
          eyeMat.emissiveIntensity = 2.9;
        } else {
          eyeMat.color.setHex(0x00e5ff);
          eyeMat.emissive.setHex(0x00c8ff);
          eyeMat.emissiveIntensity = 2.3;
        }

        // Natural blinking
        let blinkScaleY = 1;
        if (t >= nextBlinkAt) {
          const blinkElapsed = t - nextBlinkAt;
          if (blinkElapsed < 0.16) {
            blinkScaleY = Math.max(0.08, Math.abs(Math.cos((blinkElapsed / 0.16) * Math.PI)));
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

        // Mouth lip-sync animation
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
      // Graceful fallback if WebGL is unavailable
      return () => {
        cancelAnimationFrame(rafId);
      };
    }
  }, [size]);

  return (
    <div
      ref={containerRef}
      style={{ width: size, height: size }}
      className={`select-none pointer-events-none flex items-center justify-center ${className}`}
      aria-hidden="true"
    />
  );
}
