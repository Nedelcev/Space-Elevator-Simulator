/**
 * Shared cable displacement model.
 * Used by both Cable.jsx (per-vertex deformation) and Climber.jsx (positional offset).
 *
 * @param {number} heightFrac  0 = base anchor, 1 = counterweight
 * @param {number} time        elapsed time in seconds (from Three.js clock)
 * @param {number} windSpeed   km/h
 * @param {number} windDir     degrees (0 = +X, 90 = +Z)
 * @param {number} vibAmp      0–1
 * @param {number} vibMode     1, 2, or 3 (harmonic mode)
 * @param {number} vibFreq     frequency multiplier (0.5–5)
 * @returns {{ dx: number, dz: number }}
 */
export function getCableDisplacement(heightFrac, time, windSpeed, windDir, vibAmp, vibMode, vibFreq) {
  const wStrength = windSpeed / 200.0
  const wAngle = (windDir * Math.PI) / 180.0

  // --- Wind ---
  // The base anchor is fixed (dx = 0 at h = 0).
  // Wind acts within the atmosphere (lower ~15% of cable).
  // Profile rises smoothly 0→1 through the atmosphere, stays at 1 above.
  const ATM = 0.15
  const swayProfile =
    heightFrac < ATM
      ? (heightFrac / ATM) * (2 - heightFrac / ATM) // smooth quadratic 0→1
      : 1.0

  const steadySway = wStrength * swayProfile * 0.9

  // Wind flutter: short-range turbulence, decays above atmosphere
  const flutter =
    wStrength * 0.18 *
    Math.sin(time * 1.7 + heightFrac * 9.0) *
    Math.exp(-heightFrac / 0.18)

  const windTotal = steadySway + flutter
  const dx_wind = Math.cos(wAngle) * windTotal
  const dz_wind = Math.sin(wAngle) * windTotal

  // --- Vibration ---
  // Fixed–fixed boundary conditions → sin(n·π·h) standing wave.
  // Zero at both ends for all mode numbers.
  const vibShape = Math.sin(vibMode * Math.PI * heightFrac)
  const vibOsc = vibAmp * vibShape * Math.sin(time * vibFreq * 2.4)
  const dx_vib = vibOsc * 0.55

  return { dx: dx_wind + dx_vib, dz: dz_wind }
}
