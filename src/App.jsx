import { useState, useEffect, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stars } from '@react-three/drei';
import EarthGlobe from './components/EarthGlobe';
import Building from './components/Building';
import SunLight from './components/SunLight';
import GroundPlane from './components/GroundPlane';
import ControlPanel from './components/ControlPanel';
import InfoPanel from './components/InfoPanel';
import { getCameraPosition } from './utils/coordinateUtils';
import './App.css';

function App() {
  // Location state
  const [lat, setLat] = useState(-23.5505); // São Paulo default
  const [lon, setLon] = useState(-46.6333);

  // Date/Time state
  const [currentDate, setCurrentDate] = useState(new Date());

  // Building state
  const [buildingDimensions, setBuildingDimensions] = useState({
    height: 2,
    width: 0.5,
    depth: 0.5
  });

  // Animation state
  const [isAnimating, setIsAnimating] = useState(false);
  const [animationMode, setAnimationMode] = useState(null); // 'daily' or 'yearly'
  const [animationSpeed, setAnimationSpeed] = useState(1);
  const [yearlyHour, setYearlyHour] = useState(14);
  const animationRef = useRef(null);

  // Camera state
  const [cameraPosition, setCameraPosition] = useState([15, 5, 15]);
  const [cameraTarget, setCameraTarget] = useState([0, 0, 0]);

  // Handle navigation to location
  const handleNavigate = (newLat, newLon) => {
    setLat(newLat);
    setLon(newLon);

    // Update camera to view the location
    const newCameraPos = getCameraPosition(newLat, newLon, 12);
    setCameraPosition(newCameraPos);
  };

  // Handle building dimension changes
  const handleBuildingChange = (dimensions) => {
    setBuildingDimensions(dimensions);
  };

  // Handle animation controls
  const handleAnimationControl = (action, mode = null, hour = null, speed = 1) => {
    if (action === 'stop') {
      setIsAnimating(false);
      setAnimationMode(null);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    } else if (action === 'start') {
      setIsAnimating(true);
      setAnimationMode(mode);
      setAnimationSpeed(speed);
      if (mode === 'yearly') {
        setYearlyHour(hour);
      }
    }
  };

  // Animation loop
  useEffect(() => {
    if (!isAnimating || !animationMode || animationMode === 'none') {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
        animationRef.current = null;
      }
      return;
    }

    let lastTime = Date.now();

    const animate = () => {
      const now = Date.now();
      const deltaTime = (now - lastTime) / 1000; // seconds
      lastTime = now;

      setCurrentDate(prevDate => {
        const newDate = new Date(prevDate);

        if (animationMode === 'daily') {
          // Add time for daily animation (24 hours in X seconds)
          // Speed 1 = 24 hours in 60 seconds, Speed 2 = 24 hours in 30 seconds
          const hoursToAdd = (deltaTime * animationSpeed * 24) / 60;
          newDate.setHours(newDate.getHours() + hoursToAdd);
        } else if (animationMode === 'yearly') {
          // Add days for yearly animation at specific hour
          // Speed 1 = 365 days in 120 seconds, Speed 2 = 365 days in 60 seconds
          const daysToAdd = (deltaTime * animationSpeed * 365) / 120;
          newDate.setDate(newDate.getDate() + daysToAdd);
          newDate.setHours(yearlyHour);
          newDate.setMinutes(0);
        }

        return newDate;
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
        animationRef.current = null;
      }
    };
  }, [isAnimating, animationMode, animationSpeed, yearlyHour]);

  return (
    <div className="app">
      <Canvas
        shadows
        camera={{ position: cameraPosition, fov: 50 }}
      >
        {/* Lighting */}
        <SunLight date={currentDate} lat={lat} lon={lon} />

        {/* Stars background */}
        <Stars radius={300} depth={50} count={5000} factor={4} fade speed={1} />

        {/* Earth Globe */}
        <EarthGlobe />

        {/* Building at location */}
        <Building
          lat={lat}
          lon={lon}
          height={buildingDimensions.height}
          width={buildingDimensions.width}
          depth={buildingDimensions.depth}
        />

        {/* Ground plane to receive shadows */}
        <GroundPlane lat={lat} lon={lon} />

        {/* Camera controls */}
        <OrbitControls
          enablePan={true}
          enableZoom={true}
          enableRotate={true}
          minDistance={8}
          maxDistance={50}
        />
      </Canvas>

      {/* UI Panels */}
      <ControlPanel
        onNavigate={handleNavigate}
        onDateTimeChange={setCurrentDate}
        onBuildingChange={handleBuildingChange}
        onAnimationControl={handleAnimationControl}
        currentDate={currentDate}
        currentLat={lat}
        currentLon={lon}
      />

      <InfoPanel
        date={currentDate}
        lat={lat}
        lon={lon}
      />
    </div>
  );
}

export default App;
