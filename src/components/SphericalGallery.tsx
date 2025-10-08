import { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Sphere, Html } from "@react-three/drei";
import * as THREE from "three";

interface Project {
  id: number;
  title: string;
  category: string;
  year: string;
}

const projects: Project[] = [
  { id: 1, title: "Urban Landscapes", category: "Photography", year: "2024" },
  { id: 2, title: "Motion Studies", category: "Cinematography", year: "2024" },
  { id: 3, title: "Portrait Series", category: "Photography", year: "2023" },
  { id: 4, title: "Documentary Work", category: "Cinematography", year: "2023" },
  { id: 5, title: "Abstract Forms", category: "Photography", year: "2023" },
  { id: 6, title: "Narrative Shorts", category: "Cinematography", year: "2022" },
];

const ProjectPoint = ({ 
  position, 
  project, 
  onClick 
}: { 
  position: [number, number, number]; 
  project: Project; 
  onClick: () => void;
}) => {
  const [hovered, setHovered] = useState(false);

  return (
    <group position={position}>
      <mesh 
        onClick={onClick}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshStandardMaterial 
          color={hovered ? "#ffffff" : "#1a1a1a"} 
          emissive={hovered ? "#ffffff" : "#000000"}
          emissiveIntensity={hovered ? 0.5 : 0}
        />
      </mesh>
      {hovered && (
        <Html distanceFactor={10}>
          <div className="bg-primary text-primary-foreground px-3 py-2 text-xs whitespace-nowrap pointer-events-none">
            {project.title}
          </div>
        </Html>
      )}
    </group>
  );
};

const RotatingSphere = ({ 
  onProjectClick 
}: { 
  onProjectClick: (project: Project) => void;
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const sphereRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.getElapsedTime() * 0.1;
    }
  });

  // Distribute points on sphere surface using fibonacci sphere algorithm
  const getPointPosition = (index: number, total: number): [number, number, number] => {
    const phi = Math.acos(1 - 2 * (index + 0.5) / total);
    const theta = Math.PI * (1 + Math.sqrt(5)) * index;
    const radius = 2.5;
    
    return [
      radius * Math.sin(phi) * Math.cos(theta),
      radius * Math.sin(phi) * Math.sin(theta),
      radius * Math.cos(phi),
    ];
  };

  return (
    <group ref={groupRef}>
      <Sphere ref={sphereRef} args={[2.5, 32, 32]}>
        <meshStandardMaterial 
          color="#0a0a0a" 
          wireframe 
          transparent 
          opacity={0.15}
        />
      </Sphere>
      {projects.map((project, index) => (
        <ProjectPoint
          key={project.id}
          position={getPointPosition(index, projects.length)}
          project={project}
          onClick={() => onProjectClick(project)}
        />
      ))}
    </group>
  );
};

export const SphericalGallery = ({ 
  onProjectSelect 
}: { 
  onProjectSelect: (project: Project) => void;
}) => {
  return (
    <div className="w-full h-[600px] bg-background border-2 border-border">
      <Canvas camera={{ position: [0, 0, 8], fov: 50 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <RotatingSphere onProjectClick={onProjectSelect} />
        <OrbitControls 
          enableZoom={true}
          enablePan={false}
          minDistance={5}
          maxDistance={12}
        />
      </Canvas>
    </div>
  );
};
