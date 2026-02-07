import { useRef, useEffect } from 'react';
import { getSunPosition3D, isSunUp } from '../utils/solarCalculations';

export default function SunLight({ date, lat, lon }) {
    const lightRef = useRef();

    useEffect(() => {
        if (lightRef.current) {
            const [x, y, z] = getSunPosition3D(date, lat, lon, 50);
            lightRef.current.position.set(x, y, z);

            // Point the light at the building location
            const buildingPos = [0, 0, 0]; // Center of globe
            lightRef.current.target.position.set(...buildingPos);
            lightRef.current.target.updateMatrixWorld();

            // Adjust intensity based on whether sun is up
            const sunUp = isSunUp(date, lat, lon);
            lightRef.current.intensity = sunUp ? 2 : 0;
        }
    }, [date, lat, lon]);

    return (
        <>
            <directionalLight
                ref={lightRef}
                color="#ffffff"
                intensity={2}
                castShadow
                shadow-mapSize-width={2048}
                shadow-mapSize-height={2048}
                shadow-camera-far={100}
                shadow-camera-left={-20}
                shadow-camera-right={20}
                shadow-camera-top={20}
                shadow-camera-bottom={-20}
            />
            <ambientLight intensity={0.3} />
        </>
    );
}
