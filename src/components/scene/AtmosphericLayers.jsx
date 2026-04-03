import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Html } from '@react-three/drei'
import * as THREE from 'three'
import { useStore } from '../../store/useStore'
import { getConfig } from '../../utils/elevatorConfig'

// Atmospheric layers (heights are visually exaggerated for clarity)
const EARTH_LAYERS = [
  { name: 'Troposphere',   topFrac: 0.10, color: '#3b82f6', opacity: 0.055, alt: '0 – 12 km',   desc: 'Wind & weather zone' },
  { name: 'Stratosphere',  topFrac: 0.25, color: '#f97316', opacity: 0.038, alt: '12 – 50 km',  desc: 'Ozone layer, jet streams' },
  { name: 'Mesosphere',    topFrac: 0.42, color: '#8b5cf6', opacity: 0.030, alt: '50 – 85 km',  desc: 'Meteor ablation zone' },
  { name: 'Thermosphere',  topFrac: 0.72, color: '#06b6d4', opacity: 0.020, alt: '85 – 600 km', desc: 'Aurora, ISS orbit' },
]

const MOON_LAYERS = [
  { name: 'Exosphere', topFrac: 0.85, color: '#64748b', opacity: 0.018, alt: '0 – ~600 km', desc: 'Extremely thin; no weather' },
]

// ── Wind particles ──────────────────────────────────────────────────────────
function WindParticles({ bodyRadius, cableLength }) {
  const { windSpeed, windDirection } = useStore()
  const pointsRef = useRef()
  const matRef = useRef()

  const PARTICLE_COUNT = 280
  const posArray = useMemo(() => {
    const arr = new Float32Array(PARTICLE_COUNT * 3)
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const r = 2.5 + Math.random() * 3
      const a = Math.random() * Math.PI * 2
      arr[i * 3]     = Math.cos(a) * r
      arr[i * 3 + 1] = bodyRadius + Math.random() * cableLength * 0.18
      arr[i * 3 + 2] = Math.sin(a) * r
    }
    return arr
  }, [bodyRadius, cableLength])

  useFrame((_, delta) => {
    if (!pointsRef.current || windSpeed < 5) return
    const speed = (windSpeed / 160) * delta * 14
    const angle = (windDirection * Math.PI) / 180
    const vx = Math.cos(angle) * speed
    const vz = Math.sin(angle) * speed
    const positions = pointsRef.current.geometry.attributes.position

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      positions.array[i * 3]     += vx
      positions.array[i * 3 + 2] += vz

      // Wrap around when too far
      if (
        Math.abs(positions.array[i * 3]) > 5 ||
        Math.abs(positions.array[i * 3 + 2]) > 5
      ) {
        const backAngle = angle + Math.PI
        const r = 4.0 + Math.random() * 1.5
        positions.array[i * 3]     = Math.cos(backAngle) * r + (Math.random() - 0.5) * 2.5
        positions.array[i * 3 + 1] = bodyRadius + Math.random() * cableLength * 0.18
        positions.array[i * 3 + 2] = Math.sin(backAngle) * r + (Math.random() - 0.5) * 2.5
      }
    }
    positions.needsUpdate = true
    if (matRef.current) {
      matRef.current.opacity = Math.min(0.75, windSpeed / 100)
    }
  })

  if (windSpeed < 5) return null

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          array={posArray}
          count={PARTICLE_COUNT}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        ref={matRef}
        color="#88ccff"
        size={0.05}
        transparent
        opacity={Math.min(0.75, windSpeed / 100)}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

// ── Layer boundary ring + label ─────────────────────────────────────────────
function LayerBoundary({ layer, bodyRadius, cableLength, index }) {
  const ringRef = useRef()
  useFrame(({ clock }) => {
    if (ringRef.current) {
      ringRef.current.material.opacity =
        0.35 + 0.15 * Math.sin(clock.getElapsedTime() * 0.6 + index)
    }
  })

  const y = bodyRadius + layer.topFrac * cableLength

  return (
    <group position={[0, y, 0]}>
      {/* Ring marking layer top */}
      <mesh ref={ringRef} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.35, 0.008, 8, 96]} />
        <meshBasicMaterial color={layer.color} transparent opacity={0.35} depthWrite={false} />
      </mesh>

      {/* Dashed outer ring */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.5, 0.004, 8, 48]} />
        <meshBasicMaterial color={layer.color} transparent opacity={0.15} depthWrite={false} />
      </mesh>

      {/* HTML label */}
      <Html position={[0.6, 0, 0]} distanceFactor={16}>
        <div style={{
          pointerEvents: 'none',
          color: layer.color,
          fontSize: 9,
          fontWeight: 600,
          whiteSpace: 'nowrap',
          textShadow: `0 0 8px ${layer.color}80`,
          lineHeight: 1.4,
        }}>
          <div>{layer.name}</div>
          <div style={{ color: 'rgba(255,255,255,0.4)', fontWeight: 400 }}>{layer.alt}</div>
        </div>
      </Html>
    </group>
  )
}

// ── Atmospheric cylinder column (around lower cable) ────────────────────────
function AtmCylinder({ layer, prevTopFrac, bodyRadius, cableLength }) {
  const start = bodyRadius + prevTopFrac * cableLength
  const end   = bodyRadius + layer.topFrac * cableLength
  const height = end - start
  const cy = start + height / 2

  return (
    <mesh position={[0, cy, 0]}>
      <cylinderGeometry args={[0.55, 0.55, height, 32, 1, true]} />
      <meshBasicMaterial
        color={layer.color}
        transparent
        opacity={layer.opacity * 0.6}
        side={THREE.DoubleSide}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  )
}

// ── Main export ─────────────────────────────────────────────────────────────
export function AtmosphericLayers() {
  const { mode, showAtmosphere } = useStore()
  const cfg = getConfig(mode)

  if (!showAtmosphere) return null

  const layers = mode === 'earth' ? EARTH_LAYERS : MOON_LAYERS

  return (
    <group>
      {/* Translucent column segments */}
      {layers.map((layer, i) => (
        <AtmCylinder
          key={layer.name}
          layer={layer}
          prevTopFrac={i === 0 ? 0 : layers[i - 1].topFrac}
          bodyRadius={cfg.bodyRadius}
          cableLength={cfg.cableLength}
        />
      ))}

      {/* Boundary rings + labels */}
      {layers.map((layer, i) => (
        <LayerBoundary
          key={layer.name + '-ring'}
          layer={layer}
          bodyRadius={cfg.bodyRadius}
          cableLength={cfg.cableLength}
          index={i}
        />
      ))}

      {/* Wind particles */}
      <WindParticles bodyRadius={cfg.bodyRadius} cableLength={cfg.cableLength} />
    </group>
  )
}
