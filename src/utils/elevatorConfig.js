export function getConfig(mode) {
  if (mode === 'earth') {
    return {
      bodyRadius: 2.0,
      cableLength: 13.0,
      geoFraction: 0.62,
      atmosphereColor: '#3b82f6',
      atmosphereOpacity: 0.12,
      bodyColor: '#1a6fa8',
      label: 'Earth Space Elevator',
      gravityLabel: '9.8 m/s²',
      geoLabel: 'Geostationary Orbit (~35,786 km)',
      altitudeLabel: '~100,000 km total',
      difficulty: 'Extreme',
      difficultyColor: '#ef4444',
      counterweightY() { return this.bodyRadius + this.cableLength + 1.2 },
      cableBaseY() { return this.bodyRadius },
      geoY() { return this.bodyRadius + this.cableLength * this.geoFraction },
    }
  }
  return {
    bodyRadius: 1.2,
    cableLength: 7.0,
    geoFraction: 0.50,
    atmosphereColor: '#94a3b8',
    atmosphereOpacity: 0.0,
    bodyColor: '#888888',
    label: 'Lunar Elevator',
    gravityLabel: '1.62 m/s²',
    geoLabel: 'L1 Lagrange Point',
    altitudeLabel: '~61,350 km total',
    difficulty: 'Moderate',
    difficultyColor: '#22c55e',
    counterweightY() { return this.bodyRadius + this.cableLength + 1.0 },
    cableBaseY() { return this.bodyRadius },
    geoY() { return this.bodyRadius + this.cableLength * this.geoFraction },
  }
}
