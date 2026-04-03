import { useRef, useMemo, useEffect, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Html } from '@react-three/drei'
import * as THREE from 'three'
import { useStore, MATERIALS } from '../../store/useStore'
import { getConfig } from '../../utils/elevatorConfig'
import { getCableDisplacement } from '../../utils/cablePhysics'

export function Cable() {
  const { mode, cableMaterial, cableThickness, showStressZones } = useStore()
  const cfg = getConfig(mode)
  const mat = MATERIALS[cableMaterial]
  const [hovered, setHovered] = useState(false)

  const baseRadius = 0.025 * cableThickness
  const cableY = cfg.bodyRadius + cfg.cableLength / 2

  // Refs for base positions (rest state after taper) and live geometries
  const basePositionsRef = useRef(null)
  const glowBasePositionsRef = useRef(null)
  const geometryRef = useRef(null)
  const glowGeoRef = useRef(null)

  // ── Main cable geometry ──────────────────────────────────────────────────
  const geometry = useMemo(() => {
    const geo = new THREE.CylinderGeometry(baseRadius, baseRadius, cfg.cableLength, 8, 128, false)
    const posAttr = geo.attributes.position
    const colors = []
    const geoT = cfg.geoFraction

    for (let i = 0; i < posAttr.count; i++) {
      const y = posAttr.getY(i)
      const t = (y + cfg.cableLength / 2) / cfg.cableLength

      // Structural taper: widest at GEO, ~40% at ends
      const taper = 0.4 + 0.6 * Math.exp(-Math.pow((t - geoT) * 2.8, 2))
      posAttr.setX(i, posAttr.getX(i) * taper)
      posAttr.setZ(i, posAttr.getZ(i) * taper)

      if (showStressZones) {
        const stress = Math.exp(-Math.pow((t - geoT) * 2.8, 2))
        const base = new THREE.Color(mat.color)
        const hot = new THREE.Color('#ff3300')
        const mid = new THREE.Color('#ff9900')
        const blended = stress > 0.5
          ? mid.clone().lerp(hot, (stress - 0.5) * 2)
          : base.clone().lerp(mid, stress * 2)
        colors.push(blended.r, blended.g, blended.b)
      }
    }

    posAttr.needsUpdate = true
    // Save tapered rest-state positions before any dynamic deformation
    basePositionsRef.current = new Float32Array(posAttr.array)

    if (showStressZones) {
      geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3))
    } else {
      geo.deleteAttribute('color')
    }

    geo.computeVertexNormals()
    geometryRef.current = geo
    return geo
  }, [cfg.cableLength, cfg.geoFraction, baseRadius, showStressZones, cableMaterial])

  useEffect(() => () => geometry.dispose(), [geometry])

  // ── Glow halo geometry ───────────────────────────────────────────────────
  const glowGeometry = useMemo(() => {
    const geo = new THREE.CylinderGeometry(baseRadius * 3.5, baseRadius * 3.5, cfg.cableLength, 8, 32)
    glowBasePositionsRef.current = new Float32Array(geo.attributes.position.array)
    glowGeoRef.current = geo
    return geo
  }, [cfg.cableLength, baseRadius])

  useEffect(() => () => glowGeometry.dispose(), [glowGeometry])

  // ── Dynamic deformation ──────────────────────────────────────────────────
  useFrame(({ clock }) => {
    const mainGeo = geometryRef.current
    const glGeo = glowGeoRef.current
    if (!mainGeo || !glGeo || !basePositionsRef.current || !glowBasePositionsRef.current) return

    const t = clock.getElapsedTime()
    const { windSpeed, windDirection, vibrationAmplitude, vibrationMode, vibrationFreq } =
      useStore.getState()

    // Skip work if no deformation needed
    const noDeform = windSpeed < 0.5 && vibrationAmplitude < 0.005
    if (noDeform) {
      // Restore rest positions if we were previously deforming
      if (mainGeo._wasDeformed) {
        const pa = mainGeo.attributes.position
        for (let i = 0; i < pa.count; i++) {
          pa.setX(i, basePositionsRef.current[i * 3])
          pa.setZ(i, basePositionsRef.current[i * 3 + 2])
        }
        pa.needsUpdate = true
        mainGeo._wasDeformed = false
      }
      return
    }

    mainGeo._wasDeformed = true

    // Main cable vertices
    const pa = mainGeo.attributes.position
    for (let i = 0; i < pa.count; i++) {
      const bx = basePositionsRef.current[i * 3]
      const by = basePositionsRef.current[i * 3 + 1]
      const bz = basePositionsRef.current[i * 3 + 2]
      const heightFrac = (by + cfg.cableLength / 2) / cfg.cableLength
      const { dx, dz } = getCableDisplacement(
        heightFrac, t, windSpeed, windDirection,
        vibrationAmplitude, vibrationMode, vibrationFreq
      )
      pa.setX(i, bx + dx)
      pa.setZ(i, bz + dz)
    }
    pa.needsUpdate = true
    mainGeo.computeVertexNormals()

    // Glow halo vertices
    const ga = glGeo.attributes.position
    for (let i = 0; i < ga.count; i++) {
      const bx = glowBasePositionsRef.current[i * 3]
      const by = glowBasePositionsRef.current[i * 3 + 1]
      const bz = glowBasePositionsRef.current[i * 3 + 2]
      const heightFrac = (by + cfg.cableLength / 2) / cfg.cableLength
      const { dx, dz } = getCableDisplacement(
        heightFrac, t, windSpeed, windDirection,
        vibrationAmplitude, vibrationMode, vibrationFreq
      )
      ga.setX(i, bx + dx)
      ga.setZ(i, bz + dz)
    }
    ga.needsUpdate = true
  })

  const geoY = cfg.bodyRadius + cfg.cableLength * cfg.geoFraction

  return (
    <group>
      {/* Main cable */}
      <mesh
        position={[0, cableY, 0]}
        geometry={geometry}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <meshStandardMaterial
          vertexColors={showStressZones}
          color={showStressZones ? '#ffffff' : mat.color}
          emissive={mat.emissive}
          emissiveIntensity={showStressZones ? 0.1 : 0.6}
          metalness={mat.metalness}
          roughness={mat.roughness}
          side={THREE.DoubleSide}
        />
        {hovered && (
          <Html center distanceFactor={18}>
            <div style={{
              background: 'rgba(8,12,30,0.9)',
              border: '1px solid rgba(100,180,255,0.25)',
              borderRadius: 8, padding: '6px 12px',
              color: 'white', fontSize: 11, whiteSpace: 'nowrap', pointerEvents: 'none',
            }}>
              <div style={{ color: '#60a5fa', fontWeight: 600 }}>Tether Cable</div>
              <div style={{ color: '#94a3b8' }}>{mat.name}</div>
              <div style={{ color: '#94a3b8' }}>Tensile: {mat.tensile}</div>
            </div>
          </Html>
        )}
      </mesh>

      {/* Glow halo */}
      <mesh position={[0, cableY, 0]} geometry={glowGeometry}>
        <meshBasicMaterial
          color={mat.emissive}
          transparent opacity={0.12}
          side={THREE.BackSide}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* GEO / L1 marker ring */}
      <mesh position={[0, geoY, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.25, 0.015, 8, 64]} />
        <meshBasicMaterial color="#fbbf24" transparent opacity={0.7} />
      </mesh>

      <Html position={[0.4, geoY, 0]} distanceFactor={14}>
        <div style={{
          color: '#fbbf24', fontSize: 10, whiteSpace: 'nowrap',
          textShadow: '0 0 6px #fbbf24', pointerEvents: 'none', fontWeight: 500,
        }}>
          {cfg.geoLabel}
        </div>
      </Html>
    </group>
  )
}
