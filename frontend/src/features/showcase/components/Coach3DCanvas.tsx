import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface Coach3DCanvasProps {
  /** Active stage index (0..3) */
  activeStage: number;
  /** Accent hex color for dynamic rim lighting (e.g. '#22C55E', '#38BDF8', '#A68246') */
  accentColor?: string;
  /** Callback when user drags to orbit */
  onUserInteract?: () => void;
  /** Optional className */
  className?: string;
}

export const Coach3DCanvas: React.FC<Coach3DCanvasProps> = ({
  activeStage,
  accentColor = '#A68246',
  onUserInteract,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef(activeStage);
  const accentRef = useRef(accentColor);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    stageRef.current = activeStage;
    accentRef.current = accentColor;
  }, [activeStage, accentColor]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const width = container.clientWidth || 600;
    const height = container.clientHeight || 480;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0); // Fully transparent background!
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    // Camera
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(6.2, 2.3, 6.8);

    // Studio Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.75);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xfff1d6, 2.6);
    keyLight.position.set(7, 11, 8);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xa68246, 2.2);
    rimLight.position.set(-8, 6, -7);
    scene.add(rimLight);

    const underGlow = new THREE.PointLight(0xa68246, 3.0, 14);
    underGlow.position.set(0, -1.5, 2.5);
    scene.add(underGlow);

    // Subtle Floating 3D Atmospheric Particles (Mist / Golden Motes)
    const particleCount = 65;
    const particleGeo = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      particlePositions[i * 3] = (Math.random() - 0.5) * 12;
      particlePositions[i * 3 + 1] = (Math.random() - 0.3) * 6;
      particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 12;
    }
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0xf9f7f2,
      size: 0.055,
      transparent: true,
      opacity: 0.55,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // =====================================================
    // FLOATING 23-SEATER EXECUTIVE TOUR COACH 3D MODEL
    // =====================================================
    const coachGroup = new THREE.Group();
    scene.add(coachGroup);

    const obsidianPaint = new THREE.MeshStandardMaterial({
      color: 0x1b1b19,
      metalness: 0.82,
      roughness: 0.2,
    });
    const obsidianLower = new THREE.MeshStandardMaterial({
      color: 0x10100f,
      metalness: 0.6,
      roughness: 0.35,
    });
    const antiqueBrass = new THREE.MeshStandardMaterial({
      color: 0xc59b57,
      metalness: 0.9,
      roughness: 0.18,
    });
    const chromeMat = new THREE.MeshStandardMaterial({
      color: 0xebe8e1,
      metalness: 0.94,
      roughness: 0.12,
    });
    const tintedGlass = new THREE.MeshPhysicalMaterial({
      color: 0x0f1a24,
      metalness: 0.25,
      roughness: 0.05,
      transparent: true,
      opacity: 0.4,
      reflectivity: 0.95,
    });
    const seatLeather = new THREE.MeshStandardMaterial({
      color: 0xe6d2b5,
      roughness: 0.55,
      metalness: 0.08,
    });
    const interiorFloorMat = new THREE.MeshStandardMaterial({
      color: 0x3b2f24,
      roughness: 0.7,
    });
    const tireMat = new THREE.MeshStandardMaterial({
      color: 0x121212,
      roughness: 0.85,
      metalness: 0.08,
    });
    const headlightMat = new THREE.MeshStandardMaterial({
      color: 0xfff8e6,
      emissive: 0xffe8a8,
      emissiveIntensity: 2.5,
    });
    const taillightMat = new THREE.MeshStandardMaterial({
      color: 0xbb1515,
      emissive: 0xff2a2a,
      emissiveIntensity: 2.0,
    });

    const length = 6.5;
    const widthCoach = 2.15;

    // 1. Lower Body & Skirt
    const lowerBody = new THREE.Mesh(
      new THREE.BoxGeometry(widthCoach, 0.94, length),
      obsidianPaint
    );
    lowerBody.position.set(0, 0.95, 0);
    coachGroup.add(lowerBody);

    const skirt = new THREE.Mesh(
      new THREE.BoxGeometry(widthCoach + 0.04, 0.26, length + 0.08),
      obsidianLower
    );
    skirt.position.set(0, 0.44, 0);
    coachGroup.add(skirt);

    // 2. Signature Brass Trim Lines
    const beltTrim = new THREE.Mesh(
      new THREE.BoxGeometry(widthCoach + 0.03, 0.07, length + 0.03),
      antiqueBrass
    );
    beltTrim.position.set(0, 1.38, 0);
    coachGroup.add(beltTrim);

    const lowerStripe = new THREE.Mesh(
      new THREE.BoxGeometry(widthCoach + 0.03, 0.035, length * 0.84),
      antiqueBrass
    );
    lowerStripe.position.set(0, 0.68, 0);
    coachGroup.add(lowerStripe);

    // 3. Illuminated Cabin Interior + 23 Push-Back Seats
    const cabinFloor = new THREE.Mesh(
      new THREE.BoxGeometry(widthCoach - 0.16, 0.06, length - 0.4),
      interiorFloorMat
    );
    cabinFloor.position.set(0, 1.05, -0.05);
    coachGroup.add(cabinFloor);

    const cabinLight = new THREE.PointLight(0xffe0b2, 2.2, 6);
    cabinLight.position.set(0, 2.25, 0);
    coachGroup.add(cabinLight);

    const ceilingStrip = new THREE.Mesh(
      new THREE.BoxGeometry(0.18, 0.03, length - 1.2),
      headlightMat
    );
    ceilingStrip.position.set(0, 2.42, -0.1);
    coachGroup.add(ceilingStrip);

    const seatGeo = new THREE.BoxGeometry(0.42, 0.48, 0.38);
    const headrestGeo = new THREE.BoxGeometry(0.36, 0.18, 0.12);

    const addSeat = (x: number, z: number) => {
      const seat = new THREE.Mesh(seatGeo, seatLeather);
      seat.position.set(x, 1.36, z);
      seat.rotation.x = -0.18;
      coachGroup.add(seat);

      const headrest = new THREE.Mesh(headrestGeo, antiqueBrass);
      headrest.position.set(x, 1.66, z - 0.12);
      headrest.rotation.x = -0.18;
      coachGroup.add(headrest);
    };

    for (let r = 0; r < 6; r++) {
      const zPos = 1.9 - r * 0.72;
      addSeat(-0.68, zPos);
      addSeat(-0.22, zPos);
      addSeat(0.66, zPos);
    }
    [-0.76, -0.38, 0, 0.38, 0.76].forEach((xPos) => {
      addSeat(xPos, -2.42);
    });

    // 4. Panoramic Glass & Pillars
    const glassShell = new THREE.Mesh(
      new THREE.BoxGeometry(widthCoach - 0.02, 1.05, length - 0.12),
      tintedGlass
    );
    glassShell.position.set(0, 1.93, -0.02);
    coachGroup.add(glassShell);

    const pillarGeo = new THREE.BoxGeometry(0.14, 1.08, 0.16);
    [
      [-widthCoach / 2 + 0.06, length / 2 - 0.08],
      [widthCoach / 2 - 0.06, length / 2 - 0.08],
      [-widthCoach / 2 + 0.06, -length / 2 + 0.08],
      [widthCoach / 2 - 0.06, -length / 2 + 0.08],
    ].forEach(([px, pz]) => {
      const pillar = new THREE.Mesh(pillarGeo, obsidianPaint);
      pillar.position.set(px, 1.94, pz);
      coachGroup.add(pillar);
    });

    for (let i = -2; i <= 2; i++) {
      const mullionGeo = new THREE.BoxGeometry(0.05, 1.04, 0.07);
      const leftM = new THREE.Mesh(mullionGeo, obsidianLower);
      leftM.position.set(-widthCoach / 2 + 0.01, 1.93, i * 1.05);
      coachGroup.add(leftM);

      const rightM = new THREE.Mesh(mullionGeo, obsidianLower);
      rightM.position.set(widthCoach / 2 - 0.01, 1.93, i * 1.05);
      coachGroup.add(rightM);
    }

    // 5. Roof, Dual-Zone AC & Luggage Carrier
    const roofCap = new THREE.Mesh(
      new THREE.BoxGeometry(widthCoach + 0.02, 0.16, length + 0.02),
      obsidianPaint
    );
    roofCap.position.set(0, 2.52, 0);
    coachGroup.add(roofCap);

    const acPod = new THREE.Mesh(
      new THREE.BoxGeometry(1.35, 0.22, 1.75),
      chromeMat
    );
    acPod.position.set(0, 2.68, 1.25);
    coachGroup.add(acPod);

    const acTrim = new THREE.Mesh(
      new THREE.BoxGeometry(1.38, 0.04, 1.78),
      antiqueBrass
    );
    acTrim.position.set(0, 2.6, 1.25);
    coachGroup.add(acTrim);

    const rackBase = new THREE.Mesh(
      new THREE.BoxGeometry(1.75, 0.08, 2.3),
      antiqueBrass
    );
    rackBase.position.set(0, 2.64, -1.4);
    coachGroup.add(rackBase);

    const luggageColors = [0x2a2520, 0x4a3b2c, 0x1e2b24];
    [
      [-0.45, -0.8, 0.7, 0.34, 0.65],
      [0.42, -0.85, 0.65, 0.32, 0.6],
      [-0.38, -1.75, 0.8, 0.36, 0.72],
      [0.45, -1.8, 0.68, 0.3, 0.65],
    ].forEach(([lx, lz, lw, lh, ld], idx) => {
      const bag = new THREE.Mesh(
        new THREE.BoxGeometry(lw, lh, ld),
        new THREE.MeshStandardMaterial({
          color: luggageColors[idx % luggageColors.length],
          roughness: 0.65,
        })
      );
      bag.position.set(lx, 2.84, lz);
      coachGroup.add(bag);
    });

    // 6. Headlights, Grille & Rear Luggage Door
    const grille = new THREE.Mesh(
      new THREE.BoxGeometry(1.2, 0.42, 0.06),
      obsidianLower
    );
    grille.position.set(0, 0.85, length / 2 + 0.02);
    coachGroup.add(grille);

    const frontBadge = new THREE.Mesh(
      new THREE.BoxGeometry(0.45, 0.1, 0.08),
      antiqueBrass
    );
    frontBadge.position.set(0, 0.92, length / 2 + 0.03);
    coachGroup.add(frontBadge);

    [-0.78, 0.78].forEach((hx) => {
      const hl = new THREE.Mesh(
        new THREE.BoxGeometry(0.32, 0.16, 0.08),
        headlightMat
      );
      hl.position.set(hx, 0.8, length / 2 + 0.02);
      coachGroup.add(hl);
    });

    [-0.82, 0.82].forEach((tx) => {
      const tl = new THREE.Mesh(
        new THREE.BoxGeometry(0.24, 0.34, 0.06),
        taillightMat
      );
      tl.position.set(tx, 0.98, -length / 2 - 0.01);
      coachGroup.add(tl);
    });

    const rearLuggageDoor = new THREE.Mesh(
      new THREE.BoxGeometry(1.35, 0.78, 0.05),
      obsidianLower
    );
    rearLuggageDoor.position.set(0, 0.92, -length / 2 - 0.01);
    coachGroup.add(rearLuggageDoor);

    // 7. Spinning Alloy Wheels
    const wheelMeshes: THREE.Group[] = [];
    const tireGeo = new THREE.CylinderGeometry(0.42, 0.42, 0.26, 28);
    const rimGeo = new THREE.CylinderGeometry(0.26, 0.26, 0.28, 20);
    const hubGeo = new THREE.CylinderGeometry(0.1, 0.1, 0.3, 12);

    const wheelPositions: [number, number][] = [
      [-widthCoach / 2 + 0.04, 1.95],
      [widthCoach / 2 - 0.04, 1.95],
      [-widthCoach / 2 + 0.04, -1.85],
      [widthCoach / 2 - 0.04, -1.85],
    ];

    wheelPositions.forEach(([wx, wz]) => {
      const wGroup = new THREE.Group();
      wGroup.position.set(wx, 0.42, wz);

      const tire = new THREE.Mesh(tireGeo, tireMat);
      tire.rotation.z = Math.PI / 2;
      wGroup.add(tire);

      const rim = new THREE.Mesh(rimGeo, chromeMat);
      rim.rotation.z = Math.PI / 2;
      wGroup.add(rim);

      const hub = new THREE.Mesh(hubGeo, antiqueBrass);
      hub.rotation.z = Math.PI / 2;
      wGroup.add(hub);

      coachGroup.add(wGroup);
      wheelMeshes.push(wGroup);
    });

    // Center the coach vertically for floating showcase
    coachGroup.position.y = -1.25;

    // Interactive Drag-to-Orbit
    let userYawOffset = 0;
    let userPitchOffset = 0;
    let isDragging = false;
    let lastPointerX = 0;
    let lastPointerY = 0;
    const currentCamPos = new THREE.Vector3(6.2, 1.6, 6.8);
    const currentLookAt = new THREE.Vector3(0, 0.1, 0);

    const domEl = renderer.domElement;
    domEl.style.touchAction = 'pan-y';

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      lastPointerX = e.clientX;
      lastPointerY = e.clientY;
      onUserInteract?.();
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - lastPointerX;
      const dy = e.clientY - lastPointerY;
      lastPointerX = e.clientX;
      lastPointerY = e.clientY;

      userYawOffset -= dx * 0.008;
      userPitchOffset = Math.max(-0.35, Math.min(0.45, userPitchOffset + dy * 0.005));
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    domEl.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 600;
      const h = container.clientHeight || 480;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    // Stage camera presets (0..3)
    const stageAngles = [0.68, 1.48, 2.35, -0.65];
    const stageRadii = [7.4, 6.5, 6.9, 7.2];
    const stageHeights = [1.3, 1.65, 2.05, 1.4];

    let animFrame = 0;
    const clock = new THREE.Clock();
    const targetAccent = new THREE.Color();

    const animate = () => {
      animFrame = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();
      const st = stageRef.current % stageAngles.length;

      // Smoothly tint rim & under-glow light to active theme accent
      targetAccent.set(accentRef.current);
      rimLight.color.lerp(targetAccent, 0.05);
      underGlow.color.lerp(targetAccent, 0.05);

      const baseTheta = stageAngles[st] + userYawOffset + Math.sin(elapsed * 0.4) * 0.1;
      const baseRadius = stageRadii[st];
      const baseHeight = stageHeights[st] + userPitchOffset * 2.5;

      const targetCamPos = new THREE.Vector3(
        Math.sin(baseTheta) * baseRadius,
        baseHeight,
        Math.cos(baseTheta) * baseRadius
      );

      currentCamPos.lerp(targetCamPos, 0.06);
      camera.position.copy(currentCamPos);
      camera.lookAt(currentLookAt);

      // Floating levitation + gentle tilt like the Aura hero bottle!
      coachGroup.position.y = -1.25 + Math.sin(elapsed * 1.4) * 0.08;
      coachGroup.rotation.z = Math.sin(elapsed * 0.9) * 0.015;

      // Spin wheels gently
      const wheelRot = elapsed * 0.9;
      wheelMeshes.forEach((w) => {
        w.rotation.x = wheelRot;
      });

      // Drift atmospheric particles
      particles.rotation.y = elapsed * 0.03;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animFrame);
      domEl.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
    };
  }, [onUserInteract]);

  if (webglFailed) {
    return (
      <div className={`relative flex items-center justify-center ${className}`}>
        <img
          src="/images/coach-exterior.jpg"
          alt="Garuda Travels 23-Seater Executive Coach"
          className="w-full h-full object-contain rounded-lg"
        />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={`relative w-full h-full cursor-grab active:cursor-grabbing select-none ${className}`}
      aria-label="Interactive 3D 23-Seater Executive Tour Coach"
    />
  );
};
