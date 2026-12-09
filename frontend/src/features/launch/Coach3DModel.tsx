import React, { useMemo, useRef } from 'react';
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

export const Coach3DModel: React.FC<Coach3DModelProps> = ({ scrollProgress }) => {
  const { camera } = useThree();

  // Named group refs for independent part choreography
  const coachRootRef = useRef<THREE.Group>(null);
  const wheelRefs = useRef<(THREE.Group | null)[]>([]);
  const roofAssemblyRef = useRef<THREE.Group>(null);
  const roofMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const skyStripMatRef = useRef<THREE.MeshPhysicalMaterial>(null);
  const rearDoorPivotRef = useRef<THREE.Group>(null);
  const carrierMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const headlightMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const drlLightRef = useRef<THREE.SpotLight>(null);

  // Persistent lookAt & wheel rotation state
  const lookAtTarget = useRef(new THREE.Vector3(0, 1.15, 0));
  const desiredCamPos = useRef(new THREE.Vector3(5.6, 1.85, 6.2));
  const desiredLookAt = useRef(new THREE.Vector3(0, 1.15, 0));
  const prevScrollRef = useRef(scrollProgress);
  const wheelAngleRef = useRef(0);

  // Precompute 23 seat coordinates (6 rows of 2x1 = 18 seats + 5 rear bench seats = 23)
  const seatPositions = useMemo(() => {
    const seats: { x: number; z: number }[] = [];
    for (let row = 0; row < 6; row++) {
      const z = 1.85 - row * 0.7;
      seats.push({ x: -0.68, z }); // Left window
      seats.push({ x: -0.22, z }); // Left aisle
      seats.push({ x: 0.66, z });  // Right window
    }
    [-0.76, -0.38, 0, 0.38, 0.76].forEach((x) => {
      seats.push({ x, z: -2.38 }); // Rear 5-seat bench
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
    if (skyStripMatRef.current) {
      skyStripMatRef.current.opacity = THREE.MathUtils.lerp(
        skyStripMatRef.current.opacity,
        inXray ? 0.1 : 0.45,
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

    // 4. Chapter 1 Headlight Power-On Glow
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

    // 5. Spherical / Polar Camera Choreography across 5 Chapters (Never clips through the coach!)
    if (!isChapter5) {
      let theta = 0.72;
      let radius = 7.6;
      let height = 1.6;
      let lookY = 1.15;
      let lookZ = 0;

      if (p < 0.2) {
        // Chapter 01: Dramatic low front-three-quarter hero angle
        const t = p / 0.2;
        theta = THREE.MathUtils.lerp(0.68, 0.85, t);
        radius = THREE.MathUtils.lerp(7.8, 7.6, t);
        height = THREE.MathUtils.lerp(1.45, 1.75, t);
        lookY = 1.1;
        lookZ = 0.35;
      } else if (p < 0.42) {
        // Chapter 02: Sweeping side-profile highway tracking shot
        const t = (p - 0.2) / 0.22;
        theta = THREE.MathUtils.lerp(0.85, 1.58, t);
        radius = THREE.MathUtils.lerp(7.6, 7.8, t);
        height = THREE.MathUtils.lerp(1.75, 1.55, t);
        lookY = 1.15;
        lookZ = 0;
      } else if (p < 0.65) {
        // Chapter 03: Elevated 45-deg X-Ray Cabin Reveal
        const t = (p - 0.42) / 0.23;
        theta = THREE.MathUtils.lerp(1.58, 1.15, t);
        radius = THREE.MathUtils.lerp(7.8, 7.2, t);
        height = THREE.MathUtils.lerp(1.55, 4.4, t);
        lookY = 1.3;
        lookZ = 0;
      } else {
        // Chapter 04: Rear-three-quarter Luggage & Roof Carrier Showcase
        const t = (p - 0.65) / 0.2;
        theta = THREE.MathUtils.lerp(2.25, 2.78, t);
        radius = THREE.MathUtils.lerp(8.6, 9.0, t);
        height = THREE.MathUtils.lerp(2.8, 2.2, t);
        lookY = 0.75;
        lookZ = -1.1;
      }

      desiredCamPos.current.set(
        Math.sin(theta) * radius,
        height,
        Math.cos(theta) * radius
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
      {/* Studio Lighting Rig */}
      <ambientLight intensity={0.7} color="#F9F7F2" />
      <directionalLight
        position={[8, 12, 7]}
        intensity={2.2}
        color="#FFF5E4"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <directionalLight position={[-8, 6, -7]} intensity={1.3} color="#A68246" />
      <pointLight position={[0, 3.2, 4.5]} intensity={1.5} color="#FFE8C2" distance={14} />

      <ContactShadows
        position={[0, 0.005, 0]}
        opacity={0.45}
        scale={16}
        blur={2.1}
        far={4}
        color="#0A0908"
      />

      {/* Enable gentle 360 OrbitControls ONLY in Chapter 5 */}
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

      {/* ROOT 3D COACH ASSEMBLY */}
      <group ref={coachRootRef}>
        {/* 1. CHASSIS & ROTATING WHEELS */}
        <group name="chassisAndWheels">
          {/* Matte Obsidian Lower Skirt */}
          <mesh position={[0, 0.44, 0]} castShadow receiveShadow>
            <boxGeometry args={[widthCoach + 0.04, 0.28, length + 0.08]} />
            <meshStandardMaterial color="#111110" metalness={0.5} roughness={0.45} />
          </mesh>

          {/* Chassis Frame */}
          <mesh position={[0, 0.34, 0]} receiveShadow>
            <boxGeometry args={[1.65, 0.14, length - 0.5]} />
            <meshStandardMaterial color="#181816" roughness={0.7} />
          </mesh>

          {/* 4 Wheels */}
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
                <meshStandardMaterial color="#141413" roughness={0.85} metalness={0.08} />
              </mesh>
              {/* Alloy Rim */}
              <mesh rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[0.25, 0.25, 0.28, 20]} />
                <meshStandardMaterial color="#E5E1D8" metalness={0.92} roughness={0.16} />
              </mesh>
              {/* Antique Brass Center Hub */}
              <mesh rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[0.09, 0.09, 0.3, 14]} />
                <meshStandardMaterial color="#A68246" metalness={0.9} roughness={0.2} />
              </mesh>
            </group>
          ))}
        </group>

        {/* 2. BODY SHELL (Warm Pearl-Ivory & Brushed Champagne-Brass) */}
        <group name="bodyShell">
          {/* Main Pearl-Ivory Lower Body (Recessed at rear -0.55m for openable luggage hold) */}
          <mesh position={[0, 0.94, 0.275]} castShadow receiveShadow>
            <boxGeometry args={[widthCoach, 0.92, length - 0.55]} />
            <meshStandardMaterial color="#F4F1EA" metalness={0.22} roughness={0.28} />
          </mesh>

          {/* Left & Right Rear Corner Panels flanking the Recessed Luggage Bay */}
          {[-0.88, 0.88].map((rx, idx) => (
            <mesh key={idx} position={[rx, 0.94, -length / 2 + 0.275]} castShadow>
              <boxGeometry args={[0.36, 0.92, 0.55]} />
              <meshStandardMaterial color="#F4F1EA" metalness={0.22} roughness={0.28} />
            </mesh>
          ))}

          {/* Recessed Rear Luggage Bay Floor & Interior Lining */}
          <mesh position={[0, 0.56, -length / 2 + 0.275]}>
            <boxGeometry args={[1.4, 0.04, 0.55]} />
            <meshStandardMaterial color="#181715" roughness={0.8} />
          </mesh>

          {/* Brushed Champagne-Brass Beltline Trim */}
          <mesh position={[0, 1.38, 0]}>
            <boxGeometry args={[widthCoach + 0.03, 0.065, length + 0.03]} />
            <meshStandardMaterial color="#A68246" metalness={0.88} roughness={0.22} />
          </mesh>

          {/* Lower Accent Brass Pinstripe */}
          <mesh position={[0, 0.68, 0]}>
            <boxGeometry args={[widthCoach + 0.03, 0.03, length * 0.85]} />
            <meshStandardMaterial color="#A68246" metalness={0.85} roughness={0.25} />
          </mesh>

          {/* Flush Tinted Side & Front Glass Shell */}
          <mesh position={[0, 1.92, 0]}>
            <boxGeometry args={[widthCoach - 0.02, 1.04, length - 0.1]} />
            <meshPhysicalMaterial
              color="#141D24"
              metalness={0.2}
              roughness={0.08}
              transparent
              opacity={0.36}
              reflectivity={0.9}
              depthWrite={false}
            />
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
              <meshStandardMaterial color="#1C1B19" metalness={0.4} roughness={0.35} />
            </mesh>
          ))}

          {/* Side Window Mullions */}
          {[-2, -1, 0, 1, 2].map((i) => (
            <React.Fragment key={i}>
              <mesh position={[-widthCoach / 2 + 0.01, 1.92, i * 1.05]}>
                <boxGeometry args={[0.04, 1.02, 0.06]} />
                <meshStandardMaterial color="#181816" roughness={0.4} />
              </mesh>
              <mesh position={[widthCoach / 2 - 0.01, 1.92, i * 1.05]}>
                <boxGeometry args={[0.04, 1.02, 0.06]} />
                <meshStandardMaterial color="#181816" roughness={0.4} />
              </mesh>
            </React.Fragment>
          ))}

          {/* Front Grille & Brass Emblem */}
          <mesh position={[0, 0.85, length / 2 + 0.02]}>
            <boxGeometry args={[1.25, 0.4, 0.05]} />
            <meshStandardMaterial color="#141413" metalness={0.5} roughness={0.4} />
          </mesh>
          <mesh position={[0, 0.92, length / 2 + 0.04]}>
            <boxGeometry args={[0.48, 0.09, 0.04]} />
            <meshStandardMaterial color="#A68246" metalness={0.9} roughness={0.18} />
          </mesh>

          {/* LED DRL Headlamps */}
          {[-0.76, 0.76].map((hx, i) => (
            <mesh key={i} position={[hx, 0.82, length / 2 + 0.02]}>
              <boxGeometry args={[0.34, 0.14, 0.06]} />
              <meshStandardMaterial
                ref={i === 0 ? headlightMatRef : undefined}
                color="#FFF8E6"
                emissive="#FFE3A3"
                emissiveIntensity={2.2}
              />
            </mesh>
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

          {/* Rear Taillights */}
          {[-0.84, 0.84].map((tx, i) => (
            <mesh key={i} position={[tx, 0.98, -length / 2 - 0.01]}>
              <boxGeometry args={[0.22, 0.36, 0.05]} />
              <meshStandardMaterial color="#AA1515" emissive="#FF2A2A" emissiveIntensity={1.6} />
            </mesh>
          ))}
        </group>

        {/* 3. CABIN INTERIOR (23 Executive Push-Back Seats + Center Aisle + Cockpit) */}
        <group name="cabinInterior23">
          {/* Cabin Floor */}
          <mesh position={[0, 1.05, -0.04]} receiveShadow>
            <boxGeometry args={[widthCoach - 0.16, 0.06, length - 0.38]} />
            <meshStandardMaterial color="#3A3129" roughness={0.75} />
          </mesh>

          {/* Center Aisle Carpet Runner */}
          <mesh position={[0, 1.085, -0.05]}>
            <boxGeometry args={[0.42, 0.015, length - 1.1]} />
            <meshStandardMaterial color="#8A6C3A" roughness={0.85} />
          </mesh>

          {/* Driver Cockpit Console */}
          <mesh position={[-0.55, 1.3, 2.55]}>
            <boxGeometry args={[0.72, 0.44, 0.48]} />
            <meshStandardMaterial color="#1A1917" roughness={0.5} />
          </mesh>
          <mesh position={[-0.55, 1.62, 2.38]} rotation={[0.4, 0, 0]}>
            <torusGeometry args={[0.16, 0.025, 10, 24]} />
            <meshStandardMaterial color="#A68246" metalness={0.8} roughness={0.25} />
          </mesh>

          {/* 23 Individual Ergonomic Push-Back Seats */}
          {seatPositions.map((s, idx) => (
            <group key={idx} position={[s.x, 1.12, s.z]}>
              {/* Seat Cushion */}
              <mesh position={[0, 0.12, 0]} castShadow>
                <boxGeometry args={[0.38, 0.14, 0.38]} />
                <meshStandardMaterial color="#DFD3C3" roughness={0.65} />
              </mesh>
              {/* Reclining Backrest */}
              <mesh position={[0, 0.38, -0.14]} rotation={[-0.22, 0, 0]} castShadow>
                <boxGeometry args={[0.36, 0.46, 0.12]} />
                <meshStandardMaterial color="#E6DDD0" roughness={0.6} />
              </mesh>
              {/* Antique Brass Headrest Trim */}
              <mesh position={[0, 0.62, -0.19]} rotation={[-0.22, 0, 0]}>
                <boxGeometry args={[0.3, 0.12, 0.1]} />
                <meshStandardMaterial color="#A68246" metalness={0.5} roughness={0.4} />
              </mesh>
            </group>
          ))}
        </group>

        {/* 4. ROOF ASSEMBLY (Lifts & Fades during Chapter 3 X-Ray Cutaway) */}
        <group name="roofAssembly" ref={roofAssemblyRef}>
          {/* Sculpted Ivory Roof Shell */}
          <mesh position={[0, 2.5, 0]} castShadow>
            <boxGeometry args={[widthCoach + 0.02, 0.15, length + 0.02]} />
            <meshStandardMaterial
              ref={roofMatRef}
              color="#F4F1EA"
              metalness={0.2}
              roughness={0.28}
              transparent
              opacity={1}
            />
          </mesh>

          {/* Panoramic Sky-Strip */}
          <mesh position={[0, 2.58, 0.3]}>
            <boxGeometry args={[0.85, 0.03, 3.2]} />
            <meshPhysicalMaterial
              ref={skyStripMatRef}
              color="#1A2632"
              transparent
              opacity={0.45}
              roughness={0.1}
            />
          </mesh>

          {/* Dual-Zone Roof AC Unit */}
          <mesh position={[0, 2.66, 1.3]} castShadow>
            <boxGeometry args={[1.32, 0.2, 1.65]} />
            <meshStandardMaterial color="#EAE6DC" metalness={0.3} roughness={0.3} />
          </mesh>
        </group>

        {/* 5. LUGGAGE SYSTEM (Roof Luggage Carrier + Hinged Rear Compartment) */}
        <group name="luggageSystem">
          {/* Full-Span Brushed-Metal Roof Luggage Carrier */}
          <group position={[0, 2.6, -1.35]}>
            <mesh>
              <boxGeometry args={[1.76, 0.06, 2.35]} />
              <meshStandardMaterial
                ref={carrierMatRef}
                color="#A68246"
                emissive="#A68246"
                emissiveIntensity={0.05}
                metalness={0.85}
                roughness={0.25}
              />
            </mesh>
            {/* Side Rails */}
            {[-0.86, 0.86].map((rx, idx) => (
              <mesh key={idx} position={[rx, 0.1, 0]}>
                <boxGeometry args={[0.04, 0.16, 2.35]} />
                <meshStandardMaterial color="#A68246" metalness={0.88} roughness={0.2} />
              </mesh>
            ))}
          </group>

          {/* Neatly Stacked Suitcases inside Rear Hold (Visible when Boot Opens in Chapter 4) */}
          {SUITCASE_SPECS.map((bag, i) => (
            <mesh key={i} position={bag.pos} castShadow>
              <boxGeometry args={bag.size} />
              <meshStandardMaterial color={bag.color} roughness={0.65} />
            </mesh>
          ))}

          {/* Hinged Rear Luggage Compartment Door (Pivots from top edge at y=1.34, z=-length/2) */}
          <group ref={rearDoorPivotRef} position={[0, 1.34, -length / 2 - 0.01]}>
            <mesh position={[0, -0.4, 0]} castShadow>
              <boxGeometry args={[1.38, 0.78, 0.05]} />
              <meshStandardMaterial color="#EAE5DA" metalness={0.25} roughness={0.3} />
            </mesh>
            {/* Antique Brass Handle Trim */}
            <mesh position={[0, -0.72, -0.03]}>
              <boxGeometry args={[0.5, 0.05, 0.04]} />
              <meshStandardMaterial color="#A68246" metalness={0.9} roughness={0.2} />
            </mesh>
          </group>
        </group>
      </group>
    </>
  );
};
