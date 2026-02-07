import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sphere } from '@react-three/drei';

export default function EarthGlobe() {
    const meshRef = useRef();

    // Rotate the Earth slowly
    useFrame(() => {
        if (meshRef.current) {
            meshRef.current.rotation.y += 0.001;
        }
    });

    return (
        <Sphere ref={meshRef} args={[5, 64, 64]} position={[0, 0, 0]} receiveShadow>
            <meshStandardMaterial
                color="#2233ff"
                roughness={0.7}
                metalness={0.2}
            />
        </Sphere>
    );
}
