import { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Html } from '@react-three/drei'
import { useStore } from '../../store/useStore'
import { getConfig } from '../../utils/elevatorConfig'
import { getCableDisplacement } from '../../utils/cablePhysics'

const CLIMBER_OFFSETS = [0.05, 0.38, 0.71]
const CLIMBER_COLORS = ['#f0f0ff', '#a78bfa', '#34d399']

function SingleClimber({ initialT, color, index }) {
  const tRef = useRef(initialT)
  const meshRef = useRef()
  const lightRef = useRef()
  const [hovered, setHovered] = useState(false)

  // Reactive reads (so tooltip reflects live values)
  const { climberSpeed, climberRunning } = useStore()

  useFrame(({ clock }, delta) => {
    const {
      climberRunning: running,
      climberSpeed: speed,
      windSpeed, windDirection,
      vibrationAmplitude, vibrationMode, vibrationFreq,
      mode,
    } = useStore.getState()
    const cfg = getConfig(mode)

    if (running) {
      // Atmospheric drag: extra resistance in lower atmosphere during high wind
      const h = tRef.current
      const atmDrag = h < 0.15
        ? 1 - (windSpeed / 300) * 0.55 * Math.exp(-h / 0.055)
        : 1.0

      tRef.current += delta * speed * 0.04 * Math.max(0.15, atmDrag)
      if (tRef.current > 1.02) tRef.current = 0.0
    }

    const t = tRef.current
    const time = clock.getElapsedTime()
    const y = cfg.bodyRadius + t * cfg.cableLength

    // Follow the cable's lateral deformation at this height
    const { dx, dz } = getCableDisplacement(
      t, time, windSpeed, windDirection,
      vibrationAmplitude, vibrationMode, vibrationFreq
    )

    if (meshRef.current) {
      meshRef.current.position.set(dx, y, dz)
      meshRef.current.rotation.y += delta * 0.5
    }
    if (lightRef.current) {
      lightRef.current.position.set(dx, y, dz)
    }
  })

  const initY = useStore.getState().mode === 'earth'
    ? 2.0 + initialT * 13.0
    : 1.2 + initialT * 7.0

  return (
    <group>
      <mesh
        ref={meshRef}
        position={[0, initY, 0]}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <boxGeometry args={[0.22, 0.12, 0.22]} />
        <meshStandardMaterial
          color={color} emissive={color}
          emissiveIntensity={0.4} metalness={0.6} roughness={0.3}
        />
        {hovered && (
          <Html center distanceFactor={12}>
            <div style={{
              background: 'rgba(8,12,30,0.9)',
              border: '1px solid rgba(100,180,255,0.25)',
              borderRadius: 8, padding: '6px 12px',
              color: 'white', fontSize: 11, whiteSpace: 'nowrap', pointerEvents: 'none',
            }}>
              <div style={{ color: '#a78bfa', fontWeight: 600 }}>Cargo Climber #{index + 1}</div>
              <div style={{ color: '#94a3b8' }}>Status: {climberRunning ? 'Ascending' : 'Paused'}</div>
              <div style={{ color: '#94a3b8' }}>Speed: {(climberSpeed * 200).toFixed(0)} km/h</div>
            </div>
          </Html>
        )}
      </mesh>
      <pointLight ref={lightRef} position={[0, initY, 0]} color={color} intensity={0.3} distance={1.5} />
    </group>
  )
}

export function Climber() {
  return (
    <group>
      {CLIMBER_OFFSETS.map((offset, i) => (
        <SingleClimber key={i} initialT={offset} color={CLIMBER_COLORS[i]} index={i} />
      ))}
    </group>
  )
}
