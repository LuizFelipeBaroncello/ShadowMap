import { useRef, useEffect } from 'react';
import { latLonToCartesian, getNormalVector } from '../utils/coordinateUtils';
import * as THREE from 'three';

export default function Building({ lat, lon, height = 2, width = 0.5, depth = 0.5 }) {
    const meshRef = useRef();

    useEffect(() => {
        if (meshRef.current) {
            // Position the building at the lat/lon on the globe surface
            const [x, y, z] = latLonToCartesian(lat, lon, 5);
            meshRef.current.position.set(x, y, z);

            // Orient the building to point away from globe center (normal to surface)
            const normal = getNormalVector(lat, lon);
            const up = new THREE.Vector3(0, 1, 0);
            const normalVector = new THREE.Vector3(...normal);

            meshRef.current.quaternion.setFromUnitVectors(up, normalVector);

            // Offset the building to sit on the surface
            meshRef.current.translateY(height / 2);
        }
    }, [lat, lon, height]);

    return (
        <mesh ref={meshRef} castShadow>
            <boxGeometry args={[width, height, depth]} />
            <meshStandardMaterial color="#ff6b35" roughness={0.6} />
        </mesh>
    );
}
