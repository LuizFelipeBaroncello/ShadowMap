import { getSunPosition } from '../utils/solarCalculations';
import './InfoPanel.css';

export default function InfoPanel({ date, lat, lon }) {
    const sunPos = getSunPosition(date, lat, lon);
    const altitudeDeg = (sunPos.altitude * 180 / Math.PI).toFixed(2);
    const azimuthDeg = (sunPos.azimuth * 180 / Math.PI).toFixed(2);

    const isSunUp = sunPos.altitude > 0;

    return (
        <div className="info-panel">
            <div className="info-item">
                <span className="info-label">📅 Date:</span>
                <span className="info-value">{date.toLocaleDateString()}</span>
            </div>

            <div className="info-item">
                <span className="info-label">🕐 Time:</span>
                <span className="info-value">
                    {date.getHours().toString().padStart(2, '0')}:
                    {date.getMinutes().toString().padStart(2, '0')}
                </span>
            </div>

            <div className="info-item">
                <span className="info-label">📍 Location:</span>
                <span className="info-value">
                    {lat.toFixed(4)}°, {lon.toFixed(4)}°
                </span>
            </div>

            <div className="info-item">
                <span className="info-label">☀️ Sun Altitude:</span>
                <span className="info-value">{altitudeDeg}°</span>
            </div>

            <div className="info-item">
                <span className="info-label">🧭 Sun Azimuth:</span>
                <span className="info-value">{azimuthDeg}°</span>
            </div>

            <div className="info-item">
                <span className="info-label">Status:</span>
                <span className={`info-value ${isSunUp ? 'sun-up' : 'sun-down'}`}>
                    {isSunUp ? '☀️ Day' : '🌙 Night'}
                </span>
            </div>
        </div>
    );
}
