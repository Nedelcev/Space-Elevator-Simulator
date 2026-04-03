import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Html } from '@react-three/drei'
import { useStore } from '../../store/useStore'
import { getConfig } from '../../utils/elevatorConfig'

export function AnchorPoint() {
  const ring1Ref = useRef()
  const ring2Ref = useRef()
  const { mode } = useStore()
  const cfg = getConfig(mode)
  const y = cfg.bodyRadius

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    const pulse = 0.8 + 0.2 * Math.sin(t * 2)
    if (ring1Ref.current) {
      ring1Ref.current.material.opacity = pulse * 0.8
      ring1Ref.current.scale.setScalar(0.9 + 0.1 * Math.sin(t * 2))
    }
    if (ring2Ref.current) {
      ring2Ref.current.material.opacity = pulse * 0.4
      ring2Ref.current.scale.setScalar(1.0 + 0.15 * Math.sin(t * 2 + 1))
    }
  })

  return (
    <group position={[0, y, 0]}>
      <mesh ref={ring1Ref} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.18, 0.025, 8, 64]} />
        <meshBasicMaterial color="#fbbf24" transparent opacity={0.8} />
      </mesh>
      <mesh ref={ring2Ref} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.28, 0.01, 8, 64]} />
        <meshBasicMaterial color="#fbbf24" transparent opacity={0.35} />
      </mesh>

      {/* Base station cylinder */}
      <mesh position={[0, 0.08, 0]}>
        <cylinderGeometry args={[0.07, 0.1, 0.16, 16]} />
        <meshStandardMaterial color="#94a3b8" emissive="#475569" emissiveIntensity={0.5} metalness={0.8} roughness={0.2} />
      </mesh>

      <pointLight color="#fbbf24" intensity={0.8} distance={2} />

      <Html position={[0.4, 0.1, 0]} distanceFactor={12}>
        <div style={{
          color: '#fbbf24',
          fontSize: 10,
          whiteSpace: 'nowrap',
          textShadow: '0 0 6px #fbbf24',
          pointerEvents: 'none',
          fontWeight: 500,
        }}>
          Equatorial Anchor
        </div>
      </Html>
    </group>
  )
}
