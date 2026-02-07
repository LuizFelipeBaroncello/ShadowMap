import SunCalc from 'suncalc';

/**
 * Calculate sun position for a given date, time, and location
 * @param {Date} date - The date and time
 * @param {number} lat - Latitude in degrees
 * @param {number} lon - Longitude in degrees
 * @returns {object} Sun position with altitude and azimuth in radians
 */
export function getSunPosition(date, lat, lon) {
  return SunCalc.getPosition(date, lat, lon);
}

/**
 * Convert solar position to Three.js 3D position
 * @param {number} altitude - Sun altitude in radians
 * @param {number} azimuth - Sun azimuth in radians
 * @param {number} distance - Distance from origin
 * @returns {array} [x, y, z] coordinates
 */
export function solarToCartesian(altitude, azimuth, distance = 100) {
  // Convert to Three.js coordinate system
  // Azimuth: 0 = South, π/2 = West, π = North, -π/2 = East
  // Altitude: angle above horizon
  
  const x = distance * Math.cos(altitude) * Math.sin(azimuth);
  const y = distance * Math.sin(altitude);
  const z = distance * Math.cos(altitude) * Math.cos(azimuth);
  
  return [x, y, z];
}

/**
 * Get sun position in 3D space for a given date/time/location
 * @param {Date} date 
 * @param {number} lat 
 * @param {number} lon 
 * @param {number} distance 
 * @returns {array} [x, y, z] coordinates
 */
export function getSunPosition3D(date, lat, lon, distance = 100) {
  const { altitude, azimuth } = getSunPosition(date, lat, lon);
  return solarToCartesian(altitude, azimuth, distance);
}

/**
 * Check if sun is above horizon
 * @param {Date} date 
 * @param {number} lat 
 * @param {number} lon 
 * @returns {boolean}
 */
export function isSunUp(date, lat, lon) {
  const { altitude } = getSunPosition(date, lat, lon);
  return altitude > 0;
}

/**
 * Get sun times for a given date and location
 * @param {Date} date 
 * @param {number} lat 
 * @param {number} lon 
 * @returns {object} Sun times (sunrise, sunset, etc.)
 */
export function getSunTimes(date, lat, lon) {
  return SunCalc.getTimes(date, lat, lon);
}
