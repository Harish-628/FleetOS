import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface Coach3DCanvasProps {
  /** Scroll progress from 0 to 1 driving cinematic camera choreography */
  progress: number;
  /** Optional stage override (0, 1, 2) */
  activeStage: number;
  /** Callback when user drags to orbit */
  onUserInteract?: () => void;
  /** Optional className */
  className?: string;
}

export const Coach3DCanvas: React.FC<Coach3DCanvasProps> = ({
  progress,
  activeStage,
  onUserInteract,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(progress);
  const stageRef = useRef(activeStage);
  const [webglFailed, setWebglFailed] = useState(false);

  // Keep refs updated without re-creating WebGL scene
  useEffect(() => {
    progressRef.current = progress;
    stageRef.current = activeStage;
  }, [progress, activeStage]);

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
    const height = container.clientHeight || 420;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Scene & Atmospheric Fog
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x111110, 0.032);

    // Camera
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(6.5, 2.8, 7.2);

    // Studio Lighting (Smoked Obsidian & Antique Brass Aesthetic)
    const ambientLight = new THREE.AmbientLight(0xf9f7f2, 0.65);
    scene.add(ambientLight);

    // Warm Key Light (Golden-Hour Brass highlight)
    const keyLight = new THREE.DirectionalLight(0xffecd2, 2.4);
    keyLight.position.set(8, 12, 7);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 30;
    scene.add(keyLight);

    // Cool Rim Light (Sculpts dark obsidian edges)
    const rimLight = new THREE.DirectionalLight(0x9bb8d3, 1.4);
    rimLight.position.set(-9, 6, -7);
    scene.add(rimLight);

    // Brass Under-Rim Accent Light
    const brassFill = new THREE.PointLight(0xa68246, 2.5, 16);
    brassFill.position.set(0, 1.2, 5.5);
    scene.add(brassFill);

    // Showroom Floor & Brass Turntable Rings
    const floorGeo = new THREE.CircleGeometry(18, 64);
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0x0d0d0c,
      roughness: 0.45,
      metalness: 0.35,
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.01;
    floor.receiveShadow = true;
    scene.add(floor);

    const ring1Geo = new THREE.RingGeometry(4.1, 4.14, 72);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xa68246,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.45,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ringMat);
    ring1.rotation.x = -Math.PI / 2;
    ring1.position.y = 0.005;
    scene.add(ring1);

    const ring2Geo = new THREE.RingGeometry(5.2, 5.22, 72);
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: 0xf9f7f2,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.12,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.x = -Math.PI / 2;
    ring2.position.y = 0.004;
    scene.add(ring2);

    // =====================================================
    // BUILD 23-SEATER EXECUTIVE TOUR COACH 3D MODEL
    // =====================================================
    const coachGroup = new THREE.Group();
    scene.add(coachGroup);

    // Materials
    const obsidianPaint = new THREE.MeshStandardMaterial({
      color: 0x1a1a18,
      metalness: 0.78,
      roughness: 0.24,
    });
    const obsidianLower = new THREE.MeshStandardMaterial({
      color: 0x121210,
      metalness: 0.55,
      roughness: 0.38,
    });
    const antiqueBrass = new THREE.MeshStandardMaterial({
      color: 0xa68246,
      metalness: 0.88,
      roughness: 0.2,
    });
    const chromeMat = new THREE.MeshStandardMaterial({
      color: 0xe5e2dc,
      metalness: 0.92,
      roughness: 0.14,
    });
    const tintedGlass = new THREE.MeshPhysicalMaterial({
      color: 0x111820,
      metalness: 0.2,
      roughness: 0.06,
      transparent: true,
      opacity: 0.42,
      reflectivity: 0.9,
    });
    const seatLeather = new THREE.MeshStandardMaterial({
      color: 0xd8c3a5,
      roughness: 0.6,
      metalness: 0.08,
    });
    const interiorFloorMat = new THREE.MeshStandardMaterial({
      color: 0x3b2f24,
      roughness: 0.7,
    });
    const tireMat = new THREE.MeshStandardMaterial({
      color: 0x111111,
      roughness: 0.85,
      metalness: 0.08,
    });
    const headlightMat = new THREE.MeshStandardMaterial({
      color: 0xfff6dc,
      emissive: 0xffe49e,
      emissiveIntensity: 2.2,
    });
    const taillightMat = new THREE.MeshStandardMaterial({
      color: 0xaa1111,
      emissive: 0xff2222,
      emissiveIntensity: 1.8,
    });

    // Coach dimensions (Z = length, X = width, Y = height)
    const length = 6.6;
    const widthCoach = 2.15;

    // 1. Lower Chassis & Skirt
    const lowerBody = new THREE.Mesh(
      new THREE.BoxGeometry(widthCoach, 0.95, length),
      obsidianPaint
    );
    lowerBody.position.set(0, 0.95, 0);
    lowerBody.castShadow = true;
    lowerBody.receiveShadow = true;
    coachGroup.add(lowerBody);

    // Lower Matte Bumper Skirt
    const skirt = new THREE.Mesh(
      new THREE.BoxGeometry(widthCoach + 0.04, 0.28, length + 0.08),
      obsidianLower
    );
    skirt.position.set(0, 0.44, 0);
    skirt.castShadow = true;
    coachGroup.add(skirt);

    // 2. Signature Antique Brass Beltline Trim (Sides & Front/Rear)
    const beltTrim = new THREE.Mesh(
      new THREE.BoxGeometry(widthCoach + 0.03, 0.07, length + 0.03),
      antiqueBrass
    );
    beltTrim.position.set(0, 1.38, 0);
    coachGroup.add(beltTrim);

    // Lower Brass Accent Stripe
    const lowerStripe = new THREE.Mesh(
      new THREE.BoxGeometry(widthCoach + 0.03, 0.035, length * 0.84),
      antiqueBrass
    );
    lowerStripe.position.set(0, 0.68, 0);
    coachGroup.add(lowerStripe);

    // 3. Interior Cabin Floor & 23 Push-Back Seats (Visible through Glass!)
    const cabinFloor = new THREE.Mesh(
      new THREE.BoxGeometry(widthCoach - 0.16, 0.06, length - 0.4),
      interiorFloorMat
    );
    cabinFloor.position.set(0, 1.05, -0.05);
    coachGroup.add(cabinFloor);

    // Warm Interior Ceiling Strip Light
    const cabinLight = new THREE.PointLight(0xffdfb0, 1.8, 6);
    cabinLight.position.set(0, 2.25, 0);
    coachGroup.add(cabinLight);

    const ceilingStrip = new THREE.Mesh(
      new THREE.BoxGeometry(0.18, 0.03, length - 1.2),
      headlightMat
    );
    ceilingStrip.position.set(0, 2.42, -0.1);
    coachGroup.add(ceilingStrip);

    // Create 6 rows of seats (2 on left, 1 on right) + 5 back row seats = 23 Seats!
    const seatGeo = new THREE.BoxGeometry(0.42, 0.48, 0.38);
    const headrestGeo = new THREE.BoxGeometry(0.36, 0.18, 0.12);

    const addSeat = (x: number, z: number) => {
      const seat = new THREE.Mesh(seatGeo, seatLeather);
      seat.position.set(x, 1.36, z);
      // Slight push-back recline tilt
      seat.rotation.x = -0.18;
      coachGroup.add(seat);

      const headrest = new THREE.Mesh(headrestGeo, antiqueBrass);
      headrest.position.set(x, 1.66, z - 0.12);
      headrest.rotation.x = -0.18;
      coachGroup.add(headrest);
    };

    for (let r = 0; r < 6; r++) {
      const zPos = 1.9 - r * 0.72;
      addSeat(-0.68, zPos); // Left window
      addSeat(-0.22, zPos); // Left aisle
      addSeat(0.66, zPos);  // Right window
    }
    // Back 5-seater row
    [-0.76, -0.38, 0, 0.38, 0.76].forEach((xPos) => {
      addSeat(xPos, -2.42);
    });

    // 4. Upper Cabin Pillars & Panoramic Tinted Glass Shell
    const glassShell = new THREE.Mesh(
      new THREE.BoxGeometry(widthCoach - 0.02, 1.05, length - 0.12),
      tintedGlass
    );
    glassShell.position.set(0, 1.93, -0.02);
    coachGroup.add(glassShell);

    // Front & Rear Corner Structural Pillars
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

    // Side Window Mullions
    for (let i = -2; i <= 2; i++) {
      const mullionGeo = new THREE.BoxGeometry(0.05, 1.04, 0.07);
      const leftM = new THREE.Mesh(mullionGeo, obsidianLower);
      leftM.position.set(-widthCoach / 2 + 0.01, 1.93, i * 1.05);
      coachGroup.add(leftM);

      const rightM = new THREE.Mesh(mullionGeo, obsidianLower);
      rightM.position.set(widthCoach / 2 - 0.01, 1.93, i * 1.05);
      coachGroup.add(rightM);
    }

    // 5. Roof Cap, Dual-Zone AC Pod & Heavy-Duty Luggage Carrier
    const roofCap = new THREE.Mesh(
      new THREE.BoxGeometry(widthCoach + 0.02, 0.16, length + 0.02),
      obsidianPaint
    );
    roofCap.position.set(0, 2.52, 0);
    roofCap.castShadow = true;
    coachGroup.add(roofCap);

    // Dual-Zone Roof AC Unit (Front-Mid)
    const acPod = new THREE.Mesh(
      new THREE.BoxGeometry(1.35, 0.22, 1.75),
      chromeMat
    );
    acPod.position.set(0, 2.68, 1.25);
    acPod.castShadow = true;
    coachGroup.add(acPod);

    const acTrim = new THREE.Mesh(
      new THREE.BoxGeometry(1.38, 0.04, 1.78),
      antiqueBrass
    );
    acTrim.position.set(0, 2.6, 1.25);
    coachGroup.add(acTrim);

    // Rear Roof Luggage Rack + Strapped Suitcases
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
      bag.castShadow = true;
      coachGroup.add(bag);
    });

    // 6. Front Face: Grille, Brass Emblem, Headlights & Rear Luggage Door Seam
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

    // Headlights
    [-0.78, 0.78].forEach((hx) => {
      const hl = new THREE.Mesh(
        new THREE.BoxGeometry(0.32, 0.16, 0.08),
        headlightMat
      );
      hl.position.set(hx, 0.8, length / 2 + 0.02);
      coachGroup.add(hl);
    });

    // Tail-lights & Rear Luggage Compartment Outline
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

    const rearDoorTrim = new THREE.Mesh(
      new THREE.BoxGeometry(1.38, 0.04, 0.06),
      antiqueBrass
    );
    rearDoorTrim.position.set(0, 1.32, -length / 2 - 0.01);
    coachGroup.add(rearDoorTrim);

    // 7. Four Spinning Alloy Wheels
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
      tire.castShadow = true;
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

    // =====================================================
    // INTERACTIVE ORBIT + SCROLL CAMERA CHOREOGRAPHY
    // =====================================================
    let userYawOffset = 0;
    let userPitchOffset = 0;
    let isDragging = false;
    let lastPointerX = 0;
    let lastPointerY = 0;
    let currentCamPos = new THREE.Vector3(6.5, 2.8, 7.2);
    let currentLookAt = new THREE.Vector3(0, 1.3, 0);

    const domEl = renderer.domElement;
    domEl.style.touchAction = 'pan-y'; // Allow vertical scroll while supporting horizontal drag orbit!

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

    // Resize Observer
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 600;
      const h = container.clientHeight || 420;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    // Animation Loop (60fps)
    let animFrame = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      animFrame = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();
      const p = progressRef.current;

      // Scroll-Driven Camera Orbit Angles:
      // Stage 01 (p=0): Front 3/4 Hero angle (theta ~ 0.72 rad)
      // Stage 02 (p=0.5): Side Cabin & Push-Back Seats angle (theta ~ 1.65 rad, closer)
      // Stage 03 (p=1.0): Rear & Roof Luggage Bay angle (theta ~ 2.65 rad, elevated)
      const baseTheta = 0.72 + p * 2.05 + userYawOffset + Math.sin(elapsed * 0.35) * 0.06;
      const baseRadius = 7.8 - Math.sin(p * Math.PI) * 1.45;
      const baseHeight = 2.4 + p * 1.15 + userPitchOffset * 2.5;

      const targetCamX = Math.sin(baseTheta) * baseRadius;
      const targetCamZ = Math.cos(baseTheta) * baseRadius;
      const targetCamPos = new THREE.Vector3(targetCamX, baseHeight, targetCamZ);

      const targetLook = new THREE.Vector3(
        0,
        1.25 + (stageRef.current === 1 ? 0.3 : 0),
        p < 0.34 ? 0.4 : p < 0.68 ? 0 : -0.6
      );

      // Smooth Lerp Camera
      currentCamPos.lerp(targetCamPos, 0.08);
      currentLookAt.lerp(targetLook, 0.08);
      camera.position.copy(currentCamPos);
      camera.lookAt(currentLookAt);

      // Spin wheels smoothly based on scroll + subtle idle roll
      const wheelRot = p * 14 + elapsed * 0.6;
      wheelMeshes.forEach((w) => {
        w.rotation.x = wheelRot;
      });

      // Gentle suspension float
      coachGroup.position.y = Math.sin(elapsed * 1.6) * 0.018;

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
      <div className={`relative rounded-lg overflow-hidden bg-[#1A1917] ${className}`}>
        <img
          src={
            activeStage === 0
              ? '/images/coach-exterior.jpg'
              : activeStage === 1
              ? '/images/coach-interior.jpg'
              : '/images/coach-luggage.jpg'
          }
          alt="Garuda Travels 23-Seater Executive Coach"
          className="w-full h-full object-cover"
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
