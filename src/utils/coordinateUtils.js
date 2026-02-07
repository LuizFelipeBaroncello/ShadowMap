/**
 * Convert latitude/longitude to 3D Cartesian coordinates on a sphere
 * @param {number} lat - Latitude in degrees
 * @param {number} lon - Longitude in degrees
 * @param {number} radius - Sphere radius
 * @returns {array} [x, y, z] coordinates
 */
export function latLonToCartesian(lat, lon, radius = 5) {
    const phi = (90 - lat) * (Math.PI / 180);
    const theta = (lon + 180) * (Math.PI / 180);

    const x = -radius * Math.sin(phi) * Math.cos(theta);
    const y = radius * Math.cos(phi);
    const z = radius * Math.sin(phi) * Math.sin(theta);

    return [x, y, z];
}

/**
 * Calculate camera position to view a location on the globe
 * @param {number} lat - Latitude in degrees
 * @param {number} lon - Longitude in degrees
 * @param {number} distance - Distance from the surface
 * @returns {array} [x, y, z] camera position
 */
export function getCameraPosition(lat, lon, distance = 15) {
    return latLonToCartesian(lat, lon, distance);
}

/**
 * Validate latitude value
 * @param {number} lat 
 * @returns {boolean}
 */
export function isValidLatitude(lat) {
    return !isNaN(lat) && lat >= -90 && lat <= 90;
}

/**
 * Validate longitude value
 * @param {number} lon 
 * @returns {boolean}
 */
export function isValidLongitude(lon) {
    return !isNaN(lon) && lon >= -180 && lon <= 180;
}

/**
 * Get normal vector at a point on a sphere
 * @param {number} lat 
 * @param {number} lon 
 * @returns {array} [x, y, z] normalized vector
 */
export function getNormalVector(lat, lon) {
    const [x, y, z] = latLonToCartesian(lat, lon, 1);
    return [x, y, z];
}
