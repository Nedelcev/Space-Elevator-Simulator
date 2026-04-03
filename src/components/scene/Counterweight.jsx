import { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Html } from '@react-three/drei'
import { useStore } from '../../store/useStore'
import { getConfig } from '../../utils/elevatorConfig'

export function Counterweight() {
  const meshRef = useRef()
  const glowRef = useRef()
  const [hovered, setHovered] = useState(false)
  const { mode } = useStore()
  const cfg = getConfig(mode)
  const cwY = cfg.counterweightY()

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.4
      meshRef.current.rotation.y += delta * 0.3
    }
    if (glowRef.current) {
      glowRef.current.rotation.y -= delta * 0.2
    }
  })

  return (
    <group position={[0, cwY, 0]}>
      {/* Main body */}
      <mesh
        ref={meshRef}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <octahedronGeometry args={[0.45, 0]} />
        <meshStandardMaterial
          color="#f59e0b"
          emissive="#d97706"
          emissiveIntensity={0.6}
          metalness={0.7}
          roughness={0.2}
        />
        {hovered && (
          <Html center distanceFactor={10}>
            <div style={{
              background: 'rgba(8,12,30,0.9)',
              border: '1px solid rgba(100,180,255,0.25)',
              borderRadius: 8,
              padding: '6px 12px',
              color: 'white',
              fontSize: 11,
              whiteSpace: 'nowrap',
              pointerEvents: 'none',
            }}>
              <div style={{ color: '#f59e0b', fontWeight: 600 }}>Counterweight Station</div>
              <div style={{ color: '#94a3b8' }}>Mass: {mode === 'earth' ? '~600,000 t' : '~50,000 t'}</div>
              <div style={{ color: '#94a3b8' }}>Keeps cable taut via centrifugal force</div>
            </div>
          </Html>
        )}
      </mesh>

      {/* Glow rings */}
      <mesh ref={glowRef} rotation={[Math.PI / 4, 0, 0]}>
        <torusGeometry args={[0.65, 0.02, 8, 64]} />
        <meshBasicMaterial color="#fbbf24" transparent opacity={0.5} />
      </mesh>
      <mesh rotation={[Math.PI / 4, Math.PI / 3, 0]}>
        <torusGeometry args={[0.65, 0.015, 8, 64]} />
        <meshBasicMaterial color="#f59e0b" transparent opacity={0.3} />
      </mesh>

      {/* Point light */}
      <pointLight color="#f59e0b" intensity={1.2} distance={4} />

      {/* Label */}
      <Html position={[0.7, 0.2, 0]} distanceFactor={12}>
        <div style={{
          color: '#f59e0b',
          fontSize: 10,
          whiteSpace: 'nowrap',
          textShadow: '0 0 6px #f59e0b',
          pointerEvents: 'none',
          fontWeight: 500,
        }}>
          Counterweight
        </div>
      </Html>
    </group>
  )
}
