import { useState, useEffect } from 'react';
import './ControlPanel.css';

export default function ControlPanel({
    onNavigate,
    onDateTimeChange,
    onBuildingChange,
    onAnimationControl,
    currentDate,
    currentLat,
    currentLon
}) {
    const [lat, setLat] = useState(currentLat);
    const [lon, setLon] = useState(currentLon);
    const [height, setHeight] = useState(2);
    const [width, setWidth] = useState(0.5);
    const [depth, setDepth] = useState(0.5);
    const [animationMode, setAnimationMode] = useState('none'); // 'none', 'daily', 'yearly'
    const [animationSpeed, setAnimationSpeed] = useState(1);
    const [yearlyHour, setYearlyHour] = useState(14); // For yearly animation at specific time

    // Auto-update location when lat/lon changes
    useEffect(() => {
        const latitude = parseFloat(lat);
        const longitude = parseFloat(lon);
        if (!isNaN(latitude) && !isNaN(longitude)) {
            onNavigate(latitude, longitude);
        }
    }, [lat, lon, onNavigate]);

    // Auto-update building when dimensions change
    useEffect(() => {
        onBuildingChange({
            height: parseFloat(height) || 2,
            width: parseFloat(width) || 0.5,
            depth: parseFloat(depth) || 0.5
        });
    }, [height, width, depth, onBuildingChange]);

    const handleAnimationToggle = (mode) => {
        if (animationMode === mode) {
            setAnimationMode('none');
            onAnimationControl('stop');
        } else {
            setAnimationMode(mode);
            onAnimationControl('start', mode, mode === 'yearly' ? yearlyHour : null, animationSpeed);
        }
    };

    // Update animation when speed or yearly hour changes
    useEffect(() => {
        if (animationMode !== 'none') {
            onAnimationControl('start', animationMode, animationMode === 'yearly' ? yearlyHour : null, animationSpeed);
        }
    }, [animationSpeed, yearlyHour]);

    const handlePresetClick = (newLat, newLon) => {
        setLat(newLat);
        setLon(newLon);
    };

    return (
        <div className="control-panel">
            <h2>Shadow Map Controls</h2>

            {/* Location Section */}
            <div className="control-section">
                <h3>📍 Location</h3>
                <div className="input-group">
                    <label>Latitude:</label>
                    <input
                        type="number"
                        value={lat}
                        onChange={(e) => setLat(e.target.value)}
                        min="-90"
                        max="90"
                        step="0.0001"
                    />
                </div>
                <div className="input-group">
                    <label>Longitude:</label>
                    <input
                        type="number"
                        value={lon}
                        onChange={(e) => setLon(e.target.value)}
                        min="-180"
                        max="180"
                        step="0.0001"
                    />
                </div>
            </div>

            {/* Date & Time Section */}
            <div className="control-section">
                <h3>🕐 Date & Time</h3>
                <div className="input-group">
                    <label>Date:</label>
                    <input
                        type="date"
                        value={currentDate.toISOString().split('T')[0]}
                        onChange={(e) => {
                            const newDate = new Date(e.target.value);
                            newDate.setHours(currentDate.getHours(), currentDate.getMinutes());
                            onDateTimeChange(newDate);
                        }}
                    />
                </div>
                <div className="input-group">
                    <label>Time (hours):</label>
                    <input
                        type="range"
                        min="0"
                        max="23"
                        step="0.5"
                        value={currentDate.getHours() + currentDate.getMinutes() / 60}
                        onChange={(e) => {
                            const hours = parseFloat(e.target.value);
                            const newDate = new Date(currentDate);
                            newDate.setHours(Math.floor(hours), (hours % 1) * 60);
                            onDateTimeChange(newDate);
                        }}
                    />
                    <span className="time-display">
                        {currentDate.getHours().toString().padStart(2, '0')}:
                        {currentDate.getMinutes().toString().padStart(2, '0')}
                    </span>
                </div>
            </div>

            {/* Building Section */}
            <div className="control-section">
                <h3>🏢 Building</h3>
                <div className="input-group">
                    <label>Height:</label>
                    <input
                        type="number"
                        value={height}
                        onChange={(e) => setHeight(e.target.value)}
                        min="0.1"
                        max="10"
                        step="0.1"
                    />
                </div>
                <div className="input-group">
                    <label>Width:</label>
                    <input
                        type="number"
                        value={width}
                        onChange={(e) => setWidth(e.target.value)}
                        min="0.1"
                        max="5"
                        step="0.1"
                    />
                </div>
                <div className="input-group">
                    <label>Depth:</label>
                    <input
                        type="number"
                        value={depth}
                        onChange={(e) => setDepth(e.target.value)}
                        min="0.1"
                        max="5"
                        step="0.1"
                    />
                </div>
            </div>

            {/* Animation Section */}
            <div className="control-section">
                <h3>🎬 Animations</h3>

                <div className="animation-controls">
                    <button
                        className={`btn-animation ${animationMode === 'daily' ? 'active' : ''}`}
                        onClick={() => handleAnimationToggle('daily')}
                    >
                        {animationMode === 'daily' ? '⏸️ Stop' : '▶️ Play'} Daily Animation
                    </button>

                    <div className="yearly-animation">
                        <button
                            className={`btn-animation ${animationMode === 'yearly' ? 'active' : ''}`}
                            onClick={() => handleAnimationToggle('yearly')}
                        >
                            {animationMode === 'yearly' ? '⏸️ Stop' : '▶️ Play'} Yearly Animation
                        </button>
                        <div className="input-group">
                            <label>at Time (hour):</label>
                            <input
                                type="number"
                                value={yearlyHour}
                                onChange={(e) => setYearlyHour(parseInt(e.target.value))}
                                min="0"
                                max="23"
                                step="1"
                            />
                        </div>
                    </div>

                    <div className="input-group">
                        <label>Animation Speed:</label>
                        <input
                            type="range"
                            min="0.1"
                            max="5"
                            step="0.1"
                            value={animationSpeed}
                            onChange={(e) => setAnimationSpeed(parseFloat(e.target.value))}
                        />
                        <span>{animationSpeed.toFixed(1)}x</span>
                    </div>
                </div>
            </div>

            {/* Presets */}
            <div className="control-section">
                <h3>🌎 Presets</h3>
                <div className="preset-buttons">
                    <button onClick={() => handlePresetClick(-23.5505, -46.6333)}>
                        São Paulo
                    </button>
                    <button onClick={() => handlePresetClick(40.7128, -74.0060)}>
                        New York
                    </button>
                    <button onClick={() => handlePresetClick(51.5074, -0.1278)}>
                        London
                    </button>
                    <button onClick={() => handlePresetClick(35.6762, 139.6503)}>
                        Tokyo
                    </button>
                </div>
            </div>
        </div>
    );
}
