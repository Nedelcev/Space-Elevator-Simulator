import { useRef, useMemo, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Html } from '@react-three/drei'
import * as THREE from 'three'
import { useStore } from '../../store/useStore'
import { getConfig } from '../../utils/elevatorConfig'
import { createEarthTexture, createMoonTexture } from '../../utils/earthTexture'

export function Earth() {
  const meshRef = useRef()
  const glowRef = useRef()
  const { mode } = useStore()
  const cfg = getConfig(mode)
  const [hovered, setHovered] = useState(false)

  const texture = useMemo(() => {
    return mode === 'earth' ? createEarthTexture() : createMoonTexture()
  }, [mode])

  const specTexture = useMemo(() => {
    if (mode !== 'earth') return null
    const c = document.createElement('canvas')
    c.width = 512; c.height = 256
    const ctx = c.getContext('2d')
    ctx.fillStyle = '#000000'
    ctx.fillRect(0, 0, 512, 256)
    ctx.fillStyle = '#334466'
    // Ocean specular — paint inverse of land areas
    ctx.fillRect(0, 0, 512, 256)
    // Land = dark (no specular)
    ctx.fillStyle = '#0a0a0a'
    ctx.fillRect(0, 0, 100, 256)
    return new THREE.CanvasTexture(c)
  }, [mode])

  useFrame((_, delta) => {
    if (meshRef.current) meshRef.current.rotation.y += delta * 0.08
    if (glowRef.current) glowRef.current.rotation.y += delta * 0.08
  })

  return (
    <group>
      {/* Main body */}
      <mesh
        ref={meshRef}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <sphereGeometry args={[cfg.bodyRadius, 64, 64]} />
        <meshPhongMaterial
          map={texture}
          shininess={mode === 'earth' ? 30 : 5}
          specular={mode === 'earth' ? new THREE.Color(0.15, 0.2, 0.35) : new THREE.Color(0.05, 0.05, 0.05)}
        />
        {hovered && (
          <Html center distanceFactor={12}>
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
              <div style={{ color: '#60a5fa', fontWeight: 600 }}>{mode === 'earth' ? 'Earth' : 'Moon'}</div>
              <div style={{ color: '#94a3b8' }}>Radius: {mode === 'earth' ? '6,371 km' : '1,737 km'}</div>
              <div style={{ color: '#94a3b8' }}>Gravity: {cfg.gravityLabel}</div>
            </div>
          </Html>
        )}
      </mesh>

      {/* Equatorial ring */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[cfg.bodyRadius, 0.015, 8, 128]} />
        <meshBasicMaterial color="#fbbf24" transparent opacity={0.6} />
      </mesh>

      {/* Atmosphere glow (Earth only) */}
      {mode === 'earth' && (
        <>
          <mesh>
            <sphereGeometry args={[cfg.bodyRadius * 1.06, 32, 32]} />
            <meshBasicMaterial
              color="#4488ff"
              transparent
              opacity={0.08}
              side={THREE.BackSide}
              depthWrite={false}
              blending={THREE.AdditiveBlending}
            />
          </mesh>
          <mesh>
            <sphereGeometry args={[cfg.bodyRadius * 1.12, 32, 32]} />
            <meshBasicMaterial
              color="#2255cc"
              transparent
              opacity={0.04}
              side={THREE.BackSide}
              depthWrite={false}
              blending={THREE.AdditiveBlending}
            />
          </mesh>
        </>
      )}
    </group>
  )
}
