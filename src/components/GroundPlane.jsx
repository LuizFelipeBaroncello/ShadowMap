import { latLonToCartesian } from '../utils/coordinateUtils';
import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function GroundPlane({ lat, lon, size = 5 }) {
    const meshRef = useRef();

    useEffect(() => {
        if (meshRef.current) {
            // Position the ground at the location
            const [x, y, z] = latLonToCartesian(lat, lon, 5);
            meshRef.current.position.set(x, y, z);

            // Orient the ground to be tangent to the sphere surface
            const normal = new THREE.Vector3(x, y, z).normalize();
            const up = new THREE.Vector3(0, 1, 0);

            meshRef.current.quaternion.setFromUnitVectors(up, normal);
        }
    }, [lat, lon]);

    return (
        <mesh ref={meshRef} receiveShadow rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[size, size, 10, 10]} />
            <meshStandardMaterial
                color="#c2b280"
                roughness={0.9}
                side={THREE.DoubleSide}
            />
        </mesh>
    );
}
