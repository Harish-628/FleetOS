import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { ContactShadows, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

interface Coach3DModelProps {
  scrollProgress: number;
}

const WHEEL_POSITIONS: [number, number, number][] = [
  [-1.02, 0.42, 1.95],
  [1.02, 0.42, 1.95],
  [-1.02, 0.42, -1.85],
  [1.02, 0.42, -1.85],
];

const SUITCASE_SPECS: { pos: [number, number, number]; size: [number, number, number]; color: string }[] = [
  { pos: [-0.36, 0.72, -3.02], size: [0.42, 0.28, 0.38], color: '#2B2520' },
  { pos: [0.12, 0.72, -3.02], size: [0.46, 0.28, 0.38], color: '#4A3828' },
  { pos: [0.48, 0.7, -3.0], size: [0.26, 0.24, 0.36], color: '#1B3B2B' },
  { pos: [-0.14, 0.98, -3.04], size: [0.48, 0.22, 0.34], color: '#70583A' },
  { pos: [0.32, 0.96, -3.04], size: [0.36, 0.2, 0.34], color: '#242422' },
];

/**
 * Generates procedural livery texture matching the real TN 37 AW 6052 coach:
 * Deep Plum-Espresso (#23141B) lower body, Champagne Rose-Gold (#C8A485) upper band,
 * and sweeping white wave curve + yellow TN 37 AW 6052 side badge.
 */
function createSideLiveryTexture(flipWave: boolean): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  // Base Deep Plum-Espresso
  ctx.fillStyle = '#23141B';
  ctx.fillRect(0, 0, 1024, 256);

  // Upper Champagne Rose-Gold Wave Band
  ctx.save();
  if (flipWave) {
    ctx.translate(1024, 0);
    ctx.scale(-1, 1);
  }

  ctx.fillStyle = '#C9A484';
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(1024, 0);
  ctx.lineTo(1024, 155);
  ctx.bezierCurveTo(720, 145, 520, 45, 0, 150);
  ctx.closePath();
  ctx.fill();

  // Top Warm Gold / Coral Accent Pinstripe
  ctx.fillStyle = '#D99B52';
  ctx.fillRect(0, 0, 1024, 16);

  // Sweeping White Wave Curve
  ctx.fillStyle = '#F7F5F0';
  ctx.beginPath();
  ctx.moveTo(0, 138);
  ctx.bezierCurveTo(320, 175, 620, 52, 1024, 158);
  ctx.lineTo(1024, 176);
  ctx.bezierCurveTo(620, 74, 320, 198, 0, 158);
  ctx.closePath();
  ctx.fill();

  ctx.restore();

  // Draw yellow side registration badge AFTER ctx.restore() so text is never mirrored
  const badgeX = flipWave ? 1024 - 128 : 36;
  ctx.fillStyle = '#FACC15';
  ctx.fillRect(badgeX, 36, 92, 46);
  ctx.strokeStyle = '#111110';
  ctx.lineWidth = 2;
  ctx.strokeRect(badgeX, 36, 92, 46);
  ctx.fillStyle = '#111110';
  ctx.font = 'bold 17px monospace';
  ctx.textAlign = 'center';
  ctx.fillText('TN 37', badgeX + 46, 56);
  ctx.fillText('AW 6052', badgeX + 46, 76);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Generates front windshield sun-strip banner ("VINOTH TRAVELS" + "Senthilraja")
 */
function createWindshieldBannerTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  // Dark tinted glass top sunstrip
  ctx.clearRect(0, 0, 512, 256);
  ctx.fillStyle = 'rgba(14, 16, 20, 0.92)';
  ctx.fillRect(0, 0, 512, 92);

  // Bold "VINOTH"
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '900 54px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('VINOTH', 256, 56);

  // "TRAVELS"
  ctx.font = '700 18px sans-serif';
  ctx.fillText('TRAVELS', 256, 80);

  // Lower windshield "Senthilraja" script
  ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
  ctx.font = 'italic 600 18px serif';
  ctx.fillText('Senthilraja', 256, 232);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Generates crisp yellow commercial registration plate ("TN 37 AW 6052")
 */
function createPlateTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 64;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#FACC15';
  ctx.fillRect(0, 0, 256, 64);
  ctx.strokeStyle = '#111110';
  ctx.lineWidth = 4;
  ctx.strokeRect(2, 2, 252, 60);

  ctx.fillStyle = '#111110';
  ctx.font = 'bold 30px monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('TN 37 AW 6052', 128, 34);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export const Coach3DModel: React.FC<Coach3DModelProps> = ({ scrollProgress }) => {
  const { camera, size } = useThree();
  const isPortrait = size.width < size.height;

  const coachRootRef = useRef<THREE.Group>(null);
  const wheelRefs = useRef<(THREE.Group | null)[]>([]);
  const roofAssemblyRef = useRef<THREE.Group>(null);
  const roofMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const rearDoorPivotRef = useRef<THREE.Group>(null);
  const carrierMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const headlightMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const drlLightRef = useRef<THREE.SpotLight>(null);

  const lookAtTarget = useRef(new THREE.Vector3(0, 1.15, 0));
  const desiredCamPos = useRef(new THREE.Vector3(5.6, 1.85, 6.2));
  const desiredLookAt = useRef(new THREE.Vector3(0, 1.15, 0));
  const prevScrollRef = useRef(scrollProgress);
  const wheelAngleRef = useRef(0);

  // Procedural textures matching the real vehicle photos
  const { leftSideTex, rightSideTex, bannerTex, plateTex } = useMemo(() => {
    return {
      leftSideTex: createSideLiveryTexture(false),
      rightSideTex: createSideLiveryTexture(true),
      bannerTex: createWindshieldBannerTexture(),
      plateTex: createPlateTexture(),
    };
  }, []);

  useEffect(() => {
    return () => {
      leftSideTex.dispose();
      rightSideTex.dispose();
      bannerTex.dispose();
      plateTex.dispose();
    };
  }, [leftSideTex, rightSideTex, bannerTex, plateTex]);

  // 23 seats (6 rows of 2x1 = 18 + 5 rear bench = 23)
  const seatPositions = useMemo(() => {
    const seats: { x: number; z: number }[] = [];
    for (let row = 0; row < 6; row++) {
      const z = 1.85 - row * 0.7;
      seats.push({ x: -0.68, z });
      seats.push({ x: -0.22, z });
      seats.push({ x: 0.66, z });
    }
    [-0.76, -0.38, 0, 0.38, 0.76].forEach((x) => {
      seats.push({ x, z: -2.38 });
    });
    return seats;
  }, []);

  const isChapter5 = scrollProgress >= 0.85;

  useFrame((_, delta) => {
    const p = scrollProgress;
    const clampedDelta = Math.min(delta, 0.05);
    const lerpSpeed = 1 - Math.pow(0.001, clampedDelta);

    // 1. Wheel rotation synced to scroll delta
    const scrollDelta = p - prevScrollRef.current;
    prevScrollRef.current = p;
    wheelAngleRef.current += scrollDelta * 28 + (p >= 0.2 && p <= 0.42 ? clampedDelta * 1.4 : 0);
    wheelRefs.current.forEach((w) => {
      if (w) w.rotation.x = wheelAngleRef.current;
    });

    // 2. Chapter 3 (0.42 - 0.65): X-Ray Roof Lift & Fade
    const inXray = p >= 0.4 && p <= 0.67;
    const xrayLift = inXray
      ? Math.sin(THREE.MathUtils.clamp((p - 0.4) / 0.27, 0, 1) * Math.PI)
      : 0;
    if (roofAssemblyRef.current) {
      roofAssemblyRef.current.position.y = THREE.MathUtils.lerp(
        roofAssemblyRef.current.position.y,
        xrayLift * 1.55,
        lerpSpeed
      );
    }
    if (roofMatRef.current) {
      roofMatRef.current.opacity = THREE.MathUtils.lerp(
        roofMatRef.current.opacity,
        inXray ? 0.16 : 1,
        lerpSpeed
      );
    }

    // 3. Chapter 4 (0.65 - 0.85): Rear Luggage Door Hinge + Brass Carrier Highlight
    const inLuggage = p >= 0.64 && p <= 0.87;
    if (rearDoorPivotRef.current) {
      rearDoorPivotRef.current.rotation.x = THREE.MathUtils.lerp(
        rearDoorPivotRef.current.rotation.x,
        inLuggage ? -1.18 : 0,
        lerpSpeed
      );
    }
    if (carrierMatRef.current) {
      carrierMatRef.current.emissiveIntensity = THREE.MathUtils.lerp(
        carrierMatRef.current.emissiveIntensity,
        inLuggage ? 0.45 : 0.05,
        lerpSpeed
      );
    }

    // 4. Chapter 1 Headlight Glow
    const headlightGlow = p < 0.22 ? 2.6 : 1.4;
    if (headlightMatRef.current) {
      headlightMatRef.current.emissiveIntensity = THREE.MathUtils.lerp(
        headlightMatRef.current.emissiveIntensity,
        headlightGlow,
        lerpSpeed
      );
    }
    if (drlLightRef.current) {
      drlLightRef.current.intensity = THREE.MathUtils.lerp(
        drlLightRef.current.intensity,
        p < 0.22 ? 3.5 : 1.2,
        lerpSpeed
      );
    }

    // 5. Spherical / Polar Camera Choreography across 5 Chapters
    if (!isChapter5) {
      let theta = 0.72;
      let radius = 7.6;
      let height = 1.6;
      let lookY = 1.15;
      let lookZ = 0;

      if (p < 0.2) {
        const t = p / 0.2;
        theta = THREE.MathUtils.lerp(0.55, 0.82, t);
        radius = THREE.MathUtils.lerp(7.8, 7.6, t);
        height = THREE.MathUtils.lerp(1.45, 1.75, t);
        lookY = 1.15;
        lookZ = 0.4;
      } else if (p < 0.42) {
        const t = (p - 0.2) / 0.22;
        theta = THREE.MathUtils.lerp(0.82, 1.58, t);
        radius = THREE.MathUtils.lerp(7.6, 8.2, t);
        height = THREE.MathUtils.lerp(1.75, 1.55, t);
        lookY = 1.15;
        lookZ = 0;
      } else if (p < 0.65) {
        const t = (p - 0.42) / 0.23;
        theta = THREE.MathUtils.lerp(1.58, 1.15, t);
        radius = THREE.MathUtils.lerp(8.2, 7.6, t);
        height = THREE.MathUtils.lerp(1.55, 4.4, t);
        lookY = 1.3;
        lookZ = 0;
      } else {
        const t = (p - 0.65) / 0.2;
        theta = THREE.MathUtils.lerp(2.25, 2.78, t);
        radius = THREE.MathUtils.lerp(8.6, 9.0, t);
        height = THREE.MathUtils.lerp(2.8, 2.2, t);
        lookY = 0.75;
        lookZ = -1.1;
      }

      const responsiveRadius = isPortrait ? radius * 1.32 : radius;
      desiredCamPos.current.set(
        Math.sin(theta) * responsiveRadius,
        height,
        Math.cos(theta) * responsiveRadius
      );
      desiredLookAt.current.set(0, lookY, lookZ);

      camera.position.lerp(desiredCamPos.current, lerpSpeed);
      lookAtTarget.current.lerp(desiredLookAt.current, lerpSpeed);
      camera.lookAt(lookAtTarget.current);
    }
  });

  const length = 6.5;
  const widthCoach = 2.12;

  return (
    <>
      <ambientLight intensity={0.75} color="#F9F7F2" />
      <directionalLight
        position={[8, 12, 7]}
        intensity={2.4}
        color="#FFF5E4"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <directionalLight position={[-8, 6, -7]} intensity={1.4} color="#C9A484" />
      <pointLight position={[0, 3.2, 4.5]} intensity={1.6} color="#FFE8C2" distance={14} />

      <ContactShadows
        position={[0, 0.005, 0]}
        opacity={0.48}
        scale={16}
        blur={2.1}
        far={4}
        color="#0A0908"
      />

      {isChapter5 && (
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          minDistance={9.2}
          maxDistance={12}
          autoRotate
          autoRotateSpeed={0.85}
          minPolarAngle={Math.PI / 4}
          maxPolarAngle={Math.PI / 2.15}
          target={[0, 0.65, 0]}
        />
      )}

      {/* ROOT 3D COACH ASSEMBLY (REAL TN 37 AW 6052 LIVERY & DETAILS) */}
      <group ref={coachRootRef}>
        {/* 1. CHASSIS & TWO-TONE ALLOY WHEELS */}
        <group name="chassisAndWheels">
          <mesh position={[0, 0.44, 0]} castShadow receiveShadow>
            <boxGeometry args={[widthCoach + 0.04, 0.28, length + 0.08]} />
            <meshStandardMaterial color="#181014" metalness={0.45} roughness={0.42} />
          </mesh>

          <mesh position={[0, 0.34, 0]} receiveShadow>
            <boxGeometry args={[1.65, 0.14, length - 0.5]} />
            <meshStandardMaterial color="#181816" roughness={0.7} />
          </mesh>

          {WHEEL_POSITIONS.map((pos, idx) => (
            <group
              key={idx}
              position={pos}
              ref={(el) => {
                wheelRefs.current[idx] = el;
              }}
            >
              {/* Rubber Tire */}
              <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
                <cylinderGeometry args={[0.42, 0.42, 0.26, 28]} />
                <meshStandardMaterial color="#131312" roughness={0.85} metalness={0.08} />
              </mesh>
              {/* Black Alloy Wheel Dish */}
              <mesh rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[0.26, 0.26, 0.275, 20]} />
                <meshStandardMaterial color="#1D1D1C" metalness={0.75} roughness={0.25} />
              </mesh>
              {/* Machined Chrome & Champagne Center Hub */}
              <mesh rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[0.13, 0.13, 0.295, 16]} />
                <meshStandardMaterial color="#C9A484" metalness={0.92} roughness={0.18} />
              </mesh>
            </group>
          ))}
        </group>

        {/* 2. BODY SHELL (Deep Plum-Espresso + Champagne Wave Livery) */}
        <group name="bodyShell">
          {/* Core Lower Body (Recessed -0.55m at rear for openable boot) */}
          <mesh position={[0, 0.94, 0.275]} castShadow receiveShadow>
            <boxGeometry args={[widthCoach - 0.02, 0.92, length - 0.55]} />
            <meshStandardMaterial color="#23141B" metalness={0.55} roughness={0.26} />
          </mesh>

          {/* Left & Right Livery Side Panels (Exact Plum + Champagne + White Wave + TN 37 AW 6052) */}
          <mesh position={[-widthCoach / 2 - 0.002, 0.94, 0]} rotation={[0, -Math.PI / 2, 0]}>
            <planeGeometry args={[length, 0.92]} />
            <meshStandardMaterial map={leftSideTex} metalness={0.45} roughness={0.28} />
          </mesh>
          <mesh position={[widthCoach / 2 + 0.002, 0.94, 0]} rotation={[0, Math.PI / 2, 0]}>
            <planeGeometry args={[length, 0.92]} />
            <meshStandardMaterial map={rightSideTex} metalness={0.45} roughness={0.28} />
          </mesh>

          {/* Left & Right Rear Corner Panels flanking the Recessed Luggage Bay */}
          {[-0.88, 0.88].map((rx, idx) => (
            <mesh key={idx} position={[rx, 0.94, -length / 2 + 0.275]} castShadow>
              <boxGeometry args={[0.36, 0.92, 0.55]} />
              <meshStandardMaterial color="#C9A484" metalness={0.45} roughness={0.3} />
            </mesh>
          ))}

          {/* Recessed Rear Luggage Bay Floor */}
          <mesh position={[0, 0.56, -length / 2 + 0.275]}>
            <boxGeometry args={[1.4, 0.04, 0.55]} />
            <meshStandardMaterial color="#181715" roughness={0.8} />
          </mesh>

          {/* Coral-Rose Mid Window Belt Strip (Matches Photo 1 & 2) */}
          <mesh position={[0, 1.98, 0]}>
            <boxGeometry args={[widthCoach + 0.02, 0.06, length - 0.1]} />
            <meshStandardMaterial color="#B86B5E" metalness={0.35} roughness={0.35} />
          </mesh>

          {/* Golden-Yellow Pleated Curtains visible inside upper & lower windows */}
          {[-0.99, 0.99].map((cx, idx) => (
            <mesh key={idx} position={[cx, 1.88, -0.15]}>
              <boxGeometry args={[0.02, 0.88, length - 1.1]} />
              <meshStandardMaterial color="#C7BA2C" roughness={0.8} transparent opacity={0.45} />
            </mesh>
          ))}

          {/* Flush Tinted Side & Front Glass Shell */}
          <mesh position={[0, 1.92, 0]}>
            <boxGeometry args={[widthCoach - 0.01, 1.04, length - 0.1]} />
            <meshPhysicalMaterial
              color="#0F1C18"
              metalness={0.2}
              roughness={0.08}
              transparent
              opacity={0.38}
              reflectivity={0.9}
              depthWrite={false}
            />
          </mesh>

          {/* Front Windshield "VINOTH TRAVELS" & "Senthilraja" Banner */}
          <mesh position={[0, 1.92, length / 2 - 0.04]}>
            <planeGeometry args={[widthCoach - 0.22, 1.0]} />
            <meshBasicMaterial map={bannerTex} transparent />
          </mesh>

          {/* Structural Corner Pillars */}
          {[
            [-widthCoach / 2 + 0.07, length / 2 - 0.08],
            [widthCoach / 2 - 0.07, length / 2 - 0.08],
            [-widthCoach / 2 + 0.07, -length / 2 + 0.08],
            [widthCoach / 2 - 0.07, -length / 2 + 0.08],
          ].map(([px, pz], idx) => (
            <mesh key={idx} position={[px, 1.92, pz]} castShadow>
              <boxGeometry args={[0.14, 1.06, 0.15]} />
              <meshStandardMaterial color="#1A1216" metalness={0.4} roughness={0.35} />
            </mesh>
          ))}

          {/* Side Window Mullions */}
          {[-2, -1, 0, 1, 2].map((i) => (
            <React.Fragment key={i}>
              <mesh position={[-widthCoach / 2 + 0.01, 1.92, i * 1.05]}>
                <boxGeometry args={[0.04, 1.02, 0.06]} />
                <meshStandardMaterial color="#181216" roughness={0.4} />
              </mesh>
              <mesh position={[widthCoach / 2 - 0.01, 1.92, i * 1.05]}>
                <boxGeometry args={[0.04, 1.02, 0.06]} />
                <meshStandardMaterial color="#181216" roughness={0.4} />
              </mesh>
            </React.Fragment>
          ))}

          {/* Swooping High-Mount Horn Side Mirrors (Matches Photo 1 & 5) */}
          {[-1, 1].map((side, idx) => (
            <group key={idx} position={[side * (widthCoach / 2 + 0.04), 2.42, length / 2 - 0.2]}>
              {/* Curved Boom Arm */}
              <mesh position={[side * 0.12, 0.06, 0.22]} rotation={[0.25, 0, side * -0.15]}>
                <boxGeometry args={[0.06, 0.08, 0.45]} />
                <meshStandardMaterial color="#23141B" metalness={0.6} roughness={0.3} />
              </mesh>
              {/* Vertical Mirror Housing */}
              <mesh position={[side * 0.2, -0.18, 0.42]}>
                <boxGeometry args={[0.1, 0.36, 0.14]} />
                <meshStandardMaterial color="#181416" metalness={0.5} roughness={0.35} />
              </mesh>
            </group>
          ))}

          {/* Left Rear Vertical Roof Ladder (Matches Photo 1) */}
          <group position={[-widthCoach / 2 - 0.04, 1.72, -1.75]}>
            {[-0.16, 0.16].map((lz, idx) => (
              <mesh key={idx} position={[0, 0, lz]}>
                <boxGeometry args={[0.03, 1.58, 0.035]} />
                <meshStandardMaterial color="#151515" metalness={0.7} roughness={0.3} />
              </mesh>
            ))}
            {[-0.6, -0.35, -0.1, 0.15, 0.4, 0.65].map((ry, idx) => (
              <mesh key={idx} position={[0, ry, 0]}>
                <boxGeometry args={[0.025, 0.03, 0.32]} />
                <meshStandardMaterial color="#151515" metalness={0.7} roughness={0.3} />
              </mesh>
            ))}
          </group>

          {/* Chrome Mesh Front Grille (Matches Photo 5) */}
          <mesh position={[0, 0.88, length / 2 + 0.02]}>
            <boxGeometry args={[1.05, 0.46, 0.06]} />
            <meshStandardMaterial color="#D4D2CE" metalness={0.92} roughness={0.22} />
          </mesh>
          <mesh position={[0, 0.88, length / 2 + 0.055]}>
            <boxGeometry args={[0.92, 0.36, 0.02]} />
            <meshStandardMaterial color="#2C2C2E" metalness={0.85} roughness={0.3} />
          </mesh>

          {/* Front Yellow Registration Plate */}
          <mesh position={[0, 0.44, length / 2 + 0.055]}>
            <planeGeometry args={[0.56, 0.14]} />
            <meshBasicMaterial map={plateTex} />
          </mesh>

          {/* Triple Projector Headlamps + Yellow Lower Fog Lamps (Matches Photo 5) */}
          {[-0.78, 0.78].map((hx, i) => (
            <React.Fragment key={i}>
              <mesh position={[hx, 0.78, length / 2 + 0.02]}>
                <boxGeometry args={[0.38, 0.14, 0.05]} />
                <meshStandardMaterial
                  ref={i === 0 ? headlightMatRef : undefined}
                  color="#FFF8E6"
                  emissive="#FFE3A3"
                  emissiveIntensity={2.2}
                />
              </mesh>
              <mesh position={[hx, 0.48, length / 2 + 0.03]}>
                <cylinderGeometry args={[0.07, 0.07, 0.04, 16]} />
                <meshStandardMaterial color="#FACC15" emissive="#F59E0B" emissiveIntensity={1.4} />
              </mesh>
            </React.Fragment>
          ))}
          <spotLight
            ref={drlLightRef}
            position={[0, 0.85, length / 2 + 0.2]}
            angle={0.5}
            penumbra={0.6}
            intensity={3}
            distance={10}
            color="#FFE8B5"
          />

          {/* Rear Vertical 4-Circle Taillight Clusters in Champagne Housings (Matches Photo 4) */}
          {[-0.92, 0.92].map((tx, i) => (
            <group key={i} position={[tx, 0.94, -length / 2 - 0.01]}>
              <mesh>
                <boxGeometry args={[0.2, 0.74, 0.05]} />
                <meshStandardMaterial color="#C9A484" metalness={0.4} roughness={0.35} />
              </mesh>
              {[
                { y: 0.24, c: '#F59E0B' },
                { y: 0.08, c: '#EF4444' },
                { y: -0.08, c: '#F8FAFC' },
                { y: -0.24, c: '#DC2626' },
              ].map((dot, dIdx) => (
                <mesh key={dIdx} position={[0, dot.y, -0.03]} rotation={[Math.PI / 2, 0, 0]}>
                  <cylinderGeometry args={[0.055, 0.055, 0.02, 16]} />
                  <meshStandardMaterial color={dot.c} emissive={dot.c} emissiveIntensity={1.4} />
                </mesh>
              ))}
            </group>
          ))}

          {/* Rear Yellow Registration Plate */}
          <mesh position={[0, 0.42, -length / 2 - 0.05]} rotation={[0, Math.PI, 0]}>
            <planeGeometry args={[0.56, 0.14]} />
            <meshBasicMaterial map={plateTex} />
          </mesh>
        </group>

        {/* 3. CABIN INTERIOR (Matches Photo 3: Brown Patterned Seats + White Headrest Covers + Overhead Racks) */}
        <group name="cabinInterior23">
          <mesh position={[0, 1.05, -0.04]} receiveShadow>
            <boxGeometry args={[widthCoach - 0.16, 0.06, length - 0.38]} />
            <meshStandardMaterial color="#2C221C" roughness={0.75} />
          </mesh>

          <mesh position={[0, 1.085, -0.05]}>
            <boxGeometry args={[0.42, 0.015, length - 1.1]} />
            <meshStandardMaterial color="#4A3528" roughness={0.85} />
          </mesh>

          {/* Driver Cockpit Console */}
          <mesh position={[-0.55, 1.3, 2.55]}>
            <boxGeometry args={[0.72, 0.44, 0.48]} />
            <meshStandardMaterial color="#1A1917" roughness={0.5} />
          </mesh>
          <mesh position={[-0.55, 1.62, 2.38]} rotation={[0.4, 0, 0]}>
            <torusGeometry args={[0.16, 0.025, 10, 24]} />
            <meshStandardMaterial color="#C9A484" metalness={0.8} roughness={0.25} />
          </mesh>

          {/* Overhead Interior Luggage Parcel Racks (Matches Photo 3) */}
          {[-0.78, 0.78].map((rx, idx) => (
            <mesh key={idx} position={[rx, 2.18, -0.1]}>
              <boxGeometry args={[0.38, 0.04, length - 1.3]} />
              <meshStandardMaterial color="#7C5C42" metalness={0.3} roughness={0.55} />
            </mesh>
          ))}

          {/* 23 Ergonomic Push-Back Seats (Espresso Brown + Crisp White Headrest Covers) */}
          {seatPositions.map((s, idx) => (
            <group key={idx} position={[s.x, 1.12, s.z]}>
              <mesh position={[0, 0.12, 0]} castShadow>
                <boxGeometry args={[0.38, 0.14, 0.38]} />
                <meshStandardMaterial color="#4A3528" roughness={0.7} />
              </mesh>
              <mesh position={[0, 0.38, -0.14]} rotation={[-0.22, 0, 0]} castShadow>
                <boxGeometry args={[0.36, 0.46, 0.12]} />
                <meshStandardMaterial color="#594031" roughness={0.65} />
              </mesh>
              {/* Crisp White Headrest Cover (Antimacassar from Photo 3) */}
              <mesh position={[0, 0.56, -0.18]} rotation={[-0.22, 0, 0]}>
                <boxGeometry args={[0.35, 0.24, 0.135]} />
                <meshStandardMaterial color="#F5F3EE" roughness={0.55} />
              </mesh>
            </group>
          ))}
        </group>

        {/* 4. ROOF ASSEMBLY & FULL-LENGTH AERODYNAMIC AC POD (Matches Photo 1 & 2) */}
        <group name="roofAssembly" ref={roofAssemblyRef}>
          <mesh position={[0, 2.5, 0]} castShadow>
            <boxGeometry args={[widthCoach + 0.02, 0.15, length + 0.02]} />
            <meshStandardMaterial
              ref={roofMatRef}
              color="#23141B"
              metalness={0.5}
              roughness={0.28}
              transparent
              opacity={1}
            />
          </mesh>

          {/* Full-Length Sculpted AC Pod */}
          <mesh position={[0, 2.68, 0.05]} castShadow>
            <boxGeometry args={[1.45, 0.24, length - 1.25]} />
            <meshStandardMaterial color="#21161C" metalness={0.45} roughness={0.32} />
          </mesh>
        </group>

        {/* 5. LUGGAGE SYSTEM (Roof Carrier + Recessed Boot with Stacked Suitcases) */}
        <group name="luggageSystem">
          <group position={[0, 2.6, -1.65]}>
            <mesh>
              <boxGeometry args={[1.76, 0.05, 1.85]} />
              <meshStandardMaterial
                ref={carrierMatRef}
                color="#A68246"
                emissive="#A68246"
                emissiveIntensity={0.05}
                metalness={0.85}
                roughness={0.25}
              />
            </mesh>
            {[-0.86, 0.86].map((rx, idx) => (
              <mesh key={idx} position={[rx, 0.09, 0]}>
                <boxGeometry args={[0.04, 0.14, 1.85]} />
                <meshStandardMaterial color="#A68246" metalness={0.88} roughness={0.2} />
              </mesh>
            ))}
          </group>

          {SUITCASE_SPECS.map((bag, i) => (
            <mesh key={i} position={bag.pos} castShadow>
              <boxGeometry args={bag.size} />
              <meshStandardMaterial color={bag.color} roughness={0.65} />
            </mesh>
          ))}

          {/* Hinged Rear Boot Door */}
          <group ref={rearDoorPivotRef} position={[0, 1.34, -length / 2 - 0.01]}>
            <mesh position={[0, -0.4, 0]} castShadow>
              <boxGeometry args={[1.38, 0.78, 0.05]} />
              <meshStandardMaterial color="#23141B" metalness={0.45} roughness={0.3} />
            </mesh>
            <mesh position={[0, -0.72, -0.03]}>
              <boxGeometry args={[0.5, 0.05, 0.04]} />
              <meshStandardMaterial color="#C9A484" metalness={0.9} roughness={0.2} />
            </mesh>
          </group>
        </group>
      </group>
    </>
  );
};
