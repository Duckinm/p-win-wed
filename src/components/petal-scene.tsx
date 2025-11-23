import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

interface PetalProps {
  position: [number, number, number];
  color: string;
  speed: number;
  rotationSpeed: number;
  opacity: number;
  scale: number;
}

function Petal({
  position,
  color,
  speed,
  rotationSpeed,
  opacity,
  scale,
}: PetalProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const initialY = useRef(position[1]);

  useFrame((state, delta) => {
    if (!meshRef.current) return;

    // Fall down
    meshRef.current.position.y -= speed * delta;

    // Rotate gently
    meshRef.current.rotation.x += rotationSpeed * delta;
    meshRef.current.rotation.z += rotationSpeed * 0.5 * delta;

    // Subtle side-to-side motion
    meshRef.current.position.x +=
      Math.sin(state.clock.elapsedTime * 0.5 + position[0]) * 0.02 * delta;

    // Reset to top when out of view
    if (meshRef.current.position.y < -12) {
      meshRef.current.position.y = initialY.current;
      meshRef.current.position.x = position[0];
    }
  });

  return (
    <mesh ref={meshRef} position={position}>
      <circleGeometry args={[0.15 * scale, 32]} />
      <meshBasicMaterial
        color={color}
        transparent
        opacity={opacity}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

// Static petal configuration - same every time
const STATIC_PETALS = (() => {
  const colors = [
    "#ff8fb3",
    "#b88ce8",
    "#ffd4e5",
    "#7bc88a",
    "#ff9ec4",
    "#d2a8ff",
    "#ffb6d9",
    "#a8d5ba",
  ];

  // Seeded random for consistent results
  const seededRandom = (seed: number) => {
    const x = Math.sin(seed) * 10000;
    return x - Math.floor(x);
  };

  return Array.from({ length: 120 }, (_, i) => ({
    id: i,
    position: [
      (seededRandom(i * 3) - 0.5) * 20,
      seededRandom(i * 5) * 25 - 5, // Start distributed from top to bottom for immediate effect
      (seededRandom(i * 7) - 0.5) * 5,
    ] as [number, number, number],
    color: colors[i % colors.length],
    speed: seededRandom(i * 11) * 0.5 + 0.3, // Faster: 0.3-0.8
    rotationSpeed: seededRandom(i * 13) * 0.8 + 0.3,
    opacity: seededRandom(i * 17) * 0.4 + 0.5,
    scale: seededRandom(i * 19) * 0.8 + 0.6,
  }));
})();

function Petals() {
  return (
    <>
      {STATIC_PETALS.map((petal) => (
        <Petal key={petal.id} {...petal} />
      ))}
    </>
  );
}

// Cosmos Flower - 8 petals
function Cosmos({
  position,
  petalColor,
  stemColor,
  size,
  rotation,
}: {
  position: [number, number, number];
  petalColor: string;
  stemColor: string;
  size: number;
  rotation: number;
}) {
  const BOTTOM = -12;
  const stemLength = position[1] - BOTTOM; // Stem extends from flower to bottom
  const stemMidpoint = -stemLength / 2;

  return (
    <group position={position} rotation={[0, 0, rotation]}>
      {/* Stem extends to bottom */}
      <mesh position={[0, stemMidpoint, 0]}>
        <cylinderGeometry args={[size * 0.02, size * 0.03, stemLength, 6]} />
        <meshBasicMaterial color={stemColor} />
      </mesh>

      {/* 8 petals */}
      {Array.from({ length: 8 }).map((_, i) => {
        const angle = (i * 45 * Math.PI) / 180;
        const offset = size * 0.5;
        return (
          <mesh
            key={i}
            position={[Math.cos(angle) * offset, Math.sin(angle) * offset, 0]}
            rotation={[0, 0, angle]}
          >
            <boxGeometry args={[size * 0.25, size * 0.55, 0.01]} />
            <meshBasicMaterial
              color={petalColor}
              transparent
              opacity={0.9}
              side={THREE.DoubleSide}
            />
          </mesh>
        );
      })}

      {/* Yellow center */}
      <mesh>
        <circleGeometry args={[size * 0.18, 16]} />
        <meshBasicMaterial color="#ffd700" />
      </mesh>
    </group>
  );
}

// Daisy - 12 petals (more rounded)
function Daisy({
  position,
  petalColor,
  stemColor,
  size,
  rotation,
}: {
  position: [number, number, number];
  petalColor: string;
  stemColor: string;
  size: number;
  rotation: number;
}) {
  const BOTTOM = -12;
  const stemLength = position[1] - BOTTOM;
  const stemMidpoint = -stemLength / 2;

  return (
    <group position={position} rotation={[0, 0, rotation]}>
      {/* Stem extends to bottom */}
      <mesh position={[0, stemMidpoint, 0]}>
        <cylinderGeometry args={[size * 0.025, size * 0.035, stemLength, 6]} />
        <meshBasicMaterial color={stemColor} />
      </mesh>

      {/* 12 petals in a circle */}
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = (i * 30 * Math.PI) / 180;
        const offset = size * 0.45;
        return (
          <mesh
            key={i}
            position={[Math.cos(angle) * offset, Math.sin(angle) * offset, 0]}
            rotation={[0, 0, angle]}
          >
            <boxGeometry args={[size * 0.2, size * 0.4, 0.01]} />
            <meshBasicMaterial
              color={petalColor}
              transparent
              opacity={0.95}
              side={THREE.DoubleSide}
            />
          </mesh>
        );
      })}

      {/* Center */}
      <mesh>
        <circleGeometry args={[size * 0.15, 16]} />
        <meshBasicMaterial color="#ffcc00" />
      </mesh>
    </group>
  );
}

// Simple 5-petal flower
function SimpleFivePetal({
  position,
  petalColor,
  stemColor,
  size,
  rotation,
}: {
  position: [number, number, number];
  petalColor: string;
  stemColor: string;
  size: number;
  rotation: number;
}) {
  const BOTTOM = -12;
  const stemLength = position[1] - BOTTOM;
  const stemMidpoint = -stemLength / 2;

  return (
    <group position={position} rotation={[0, 0, rotation]}>
      {/* Stem extends to bottom */}
      <mesh position={[0, stemMidpoint, 0]}>
        <cylinderGeometry args={[size * 0.03, size * 0.04, stemLength, 6]} />
        <meshBasicMaterial color={stemColor} />
      </mesh>

      {/* 5 round petals */}
      {Array.from({ length: 5 }).map((_, i) => {
        const angle = (i * 72 * Math.PI) / 180;
        const offset = size * 0.4;
        return (
          <mesh
            key={i}
            position={[Math.cos(angle) * offset, Math.sin(angle) * offset, 0]}
          >
            <circleGeometry args={[size * 0.35, 16]} />
            <meshBasicMaterial
              color={petalColor}
              transparent
              opacity={0.88}
              side={THREE.DoubleSide}
            />
          </mesh>
        );
      })}

      {/* Center */}
      <mesh>
        <circleGeometry args={[size * 0.2, 16]} />
        <meshBasicMaterial color="#ffa500" />
      </mesh>
    </group>
  );
}

// 6-petal star-like flower
function StarFlower({
  position,
  petalColor,
  stemColor,
  size,
  rotation,
}: {
  position: [number, number, number];
  petalColor: string;
  stemColor: string;
  size: number;
  rotation: number;
}) {
  const BOTTOM = -12;
  const stemLength = position[1] - BOTTOM;
  const stemMidpoint = -stemLength / 2;

  return (
    <group position={position} rotation={[0, 0, rotation]}>
      {/* Stem extends to bottom */}
      <mesh position={[0, stemMidpoint, 0]}>
        <cylinderGeometry args={[size * 0.022, size * 0.032, stemLength, 6]} />
        <meshBasicMaterial color={stemColor} />
      </mesh>

      {/* 6 pointed petals */}
      {Array.from({ length: 6 }).map((_, i) => {
        const angle = (i * 60 * Math.PI) / 180;
        const offset = size * 0.48;
        return (
          <mesh
            key={i}
            position={[Math.cos(angle) * offset, Math.sin(angle) * offset, 0]}
            rotation={[0, 0, angle]}
          >
            <boxGeometry args={[size * 0.18, size * 0.5, 0.01]} />
            <meshBasicMaterial
              color={petalColor}
              transparent
              opacity={0.92}
              side={THREE.DoubleSide}
            />
          </mesh>
        );
      })}

      {/* Center */}
      <mesh>
        <circleGeometry args={[size * 0.16, 16]} />
        <meshBasicMaterial color="#ff6b00" />
      </mesh>
    </group>
  );
}

// Mountain with bottom anchor - always extends to bottom of screen
function Mountain({
  peakX,
  peakY,
  width,
  color,
  zIndex,
  shape = "triangle",
}: {
  peakX: number;
  peakY: number;
  width: number;
  color: string;
  zIndex: number;
  shape?: "triangle" | "rounded" | "asymmetric" | "double";
}) {
  const BOTTOM = -12; // Bottom of the screen

  const shape3D = useMemo(() => {
    const leftX = peakX - width / 2;
    const rightX = peakX + width / 2;
    const bottom = BOTTOM;

    if (shape === "rounded") {
      // Rounded mountain peak
      const points: THREE.Vector2[] = [];
      points.push(new THREE.Vector2(leftX, bottom));

      // Create curved peak using multiple points
      const segments = 20;
      for (let i = 0; i <= segments; i++) {
        const t = i / segments;
        const x = leftX + (rightX - leftX) * t;
        // Parabola curve for rounded peak
        const heightFactor = Math.sin(t * Math.PI);
        const y = bottom + (peakY - bottom) * heightFactor;
        points.push(new THREE.Vector2(x, y));
      }

      points.push(new THREE.Vector2(rightX, bottom));
      return new THREE.Shape(points);
    } else if (shape === "asymmetric") {
      // Asymmetric mountain - steeper on one side
      const midX = peakX + width * 0.15; // Peak offset to right
      return new THREE.Shape([
        new THREE.Vector2(leftX, bottom),
        new THREE.Vector2(midX, peakY),
        new THREE.Vector2(rightX, bottom),
      ]);
    } else if (shape === "double") {
      // Double peak mountain
      const peak1X = peakX - width * 0.2;
      const peak2X = peakX + width * 0.15;
      const peak1Y = peakY;
      const peak2Y = peakY - 1; // Second peak slightly lower
      const valleyX = peakX;
      const valleyY = peakY - 2;

      return new THREE.Shape([
        new THREE.Vector2(leftX, bottom),
        new THREE.Vector2(peak1X, peak1Y),
        new THREE.Vector2(valleyX, valleyY),
        new THREE.Vector2(peak2X, peak2Y),
        new THREE.Vector2(rightX, bottom),
      ]);
    } else {
      // Classic triangle
      return new THREE.Shape([
        new THREE.Vector2(leftX, bottom),
        new THREE.Vector2(peakX, peakY),
        new THREE.Vector2(rightX, bottom),
      ]);
    }
  }, [peakX, peakY, width, shape]);

  return (
    <mesh position={[0, 0, -zIndex]}>
      <shapeGeometry args={[shape3D]} />
      <meshBasicMaterial color={color} transparent opacity={0.65} />
    </mesh>
  );
}

// Static flower configuration - same every time
const STATIC_FLOWERS = (() => {
  const flowerArray: Array<{
    id: string;
    type: "cosmos" | "daisy" | "fivePetal" | "star";
    position: [number, number, number];
    petalColor: string;
    stemColor: string;
    size: number;
    rotation: number;
  }> = [];

  // Seeded random for consistent results
  const seededRandom = (seed: number) => {
    const x = Math.sin(seed) * 10000;
    return x - Math.floor(x);
  };

  // Beautiful flower colors
  const pinkColors = [
    "#ff69b4",
    "#ff1493",
    "#ff85c1",
    "#ff6fa3",
    "#c71585",
    "#ffc0cb",
  ];
  const whiteColors = ["#ffffff", "#ffe4e8", "#fff5f5"];
  const purpleColors = ["#da70d6", "#ba55d3", "#dda0dd"];
  const yellowColors = ["#ffeb3b", "#ffd54f", "#fff9c4"];
  const stemColors = ["#5a9367", "#4a8357", "#6aa876", "#528f62"];
  const types: Array<"cosmos" | "daisy" | "fivePetal" | "star"> = [
    "cosmos",
    "daisy",
    "fivePetal",
    "star",
  ];

  // Create 100 static flowers with better right-side variation
  for (let i = 0; i < 100; i++) {
    const x = -13 + i * 0.27 + (seededRandom(i * 23) - 0.5) * 0.4;

    // Add extra height variation for right side flowers (i > 70)
    let heightVariation = seededRandom(i * 29) * 3.5;
    if (i > 70) {
      // Right side gets MUCH more height variation
      const extraVariation = seededRandom(i * 71) * 2.5;
      heightVariation += extraVariation;
    }

    const type = types[Math.floor(seededRandom(i * 31) * types.length)];

    // Select color palette based on seeded random
    let colorPalette;
    const paletteChoice = seededRandom(i * 37);
    if (paletteChoice < 0.5) colorPalette = pinkColors;
    else if (paletteChoice < 0.7) colorPalette = whiteColors;
    else if (paletteChoice < 0.85) colorPalette = purpleColors;
    else colorPalette = yellowColors;

    flowerArray.push({
      id: `flower-${i}`,
      type,
      position: [
        x,
        -5 + heightVariation,
        1 + (seededRandom(i * 41) - 0.5) * 1.5,
      ],
      petalColor:
        colorPalette[Math.floor(seededRandom(i * 43) * colorPalette.length)],
      stemColor:
        stemColors[Math.floor(seededRandom(i * 47) * stemColors.length)],
      size: 0.45 + seededRandom(i * 53) * 0.45,
      rotation: (seededRandom(i * 59) - 0.5) * 0.4,
    });
  }

  return flowerArray;
})();

function BackgroundScene() {
  return (
    <>
      {/* More mountains - full landscape coverage! */}

      {/* Far back mountains (tallest) */}
      <Mountain
        peakX={-18}
        peakY={-1}
        width={16}
        color="#e8c5ff"
        zIndex={10}
        shape="rounded"
      />
      <Mountain
        peakX={-10}
        peakY={-2}
        width={15}
        color="#d2a8ff"
        zIndex={9}
        shape="rounded"
      />
      <Mountain
        peakX={2}
        peakY={1}
        width={17}
        color="#c9a8d8"
        zIndex={8}
        shape="triangle"
      />
      <Mountain
        peakX={12}
        peakY={0}
        width={18}
        color="#ffa8d2"
        zIndex={7}
        shape="asymmetric"
      />
      <Mountain
        peakX={20}
        peakY={-1.5}
        width={15}
        color="#f5b8e0"
        zIndex={9}
        shape="rounded"
      />

      {/* Middle mountains */}
      <Mountain
        peakX={-15}
        peakY={-3}
        width={14}
        color="#b8a8e8"
        zIndex={6}
        shape="triangle"
      />
      <Mountain
        peakX={-2}
        peakY={-3}
        width={16}
        color="#b88ce8"
        zIndex={5}
        shape="double"
      />
      <Mountain
        peakX={7}
        peakY={-2.5}
        width={15}
        color="#ff9ec4"
        zIndex={6}
        shape="asymmetric"
      />
      <Mountain
        peakX={18}
        peakY={-3}
        width={14}
        color="#e8b8d8"
        zIndex={5}
        shape="rounded"
      />

      {/* Closer mountains (lower) */}
      <Mountain
        peakX={-20}
        peakY={-4}
        width={13}
        color="#d8c8e8"
        zIndex={4}
        shape="asymmetric"
      />
      <Mountain
        peakX={-8}
        peakY={-4.5}
        width={12}
        color="#c9a8d8"
        zIndex={4}
        shape="rounded"
      />
      <Mountain
        peakX={5}
        peakY={-5}
        width={20}
        color="#7bc88a"
        zIndex={3}
        shape="triangle"
      />
      <Mountain
        peakX={16}
        peakY={-4}
        width={13}
        color="#9bd5a8"
        zIndex={4}
        shape="triangle"
      />

      {/* Foreground mountains (shortest, wider) */}
      <Mountain
        peakX={-12}
        peakY={-6}
        width={14}
        color="#b8d5c8"
        zIndex={2}
        shape="rounded"
      />
      <Mountain
        peakX={-2}
        peakY={-6.5}
        width={13}
        color="#a8d5ba"
        zIndex={2}
        shape="asymmetric"
      />
      <Mountain
        peakX={10}
        peakY={-7}
        width={16}
        color="#d4a8e8"
        zIndex={1}
        shape="rounded"
      />
      <Mountain
        peakX={20}
        peakY={-6.5}
        width={12}
        color="#c8d8b8"
        zIndex={2}
        shape="triangle"
      />

      {/* Variety of beautiful flowers! */}
      {STATIC_FLOWERS.map((flower) => {
        if (flower.type === "cosmos") {
          return <Cosmos key={flower.id} {...flower} />;
        } else if (flower.type === "daisy") {
          return <Daisy key={flower.id} {...flower} />;
        } else if (flower.type === "fivePetal") {
          return <SimpleFivePetal key={flower.id} {...flower} />;
        } else {
          return <StarFlower key={flower.id} {...flower} />;
        }
      })}
    </>
  );
}

export function PetalScene() {
  return (
    <div className="fixed top-0 left-0 w-full h-full z-0 pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 10], fov: 50 }}
        style={{
          background:
            "linear-gradient(to bottom, #ffffff 0%, #fff 30%, #e5f8ff 49%, #ebffd0 100%)",
        }}
      >
        <BackgroundScene />
        <Petals />
      </Canvas>
    </div>
  );
}
