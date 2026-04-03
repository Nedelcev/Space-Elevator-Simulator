import { useMemo } from 'react'
import * as THREE from 'three'
import { useStore } from '../../store/useStore'
import { getConfig } from '../../utils/elevatorConfig'

function getForceDisplay(t, cfg) {
  const r = cfg.bodyRadius + t * cfg.cableLength
  const rGeo = cfg.bodyRadius + cfg.geoFraction * cfg.cableLength
  const g = 1.0 / Math.pow(r / cfg.bodyRadius, 2)
  const cf = (r / rGeo)
  const scale = 1.8
  return {
    gravity: g * scale,
    centrifugal: cf * scale,
    isAboveGeo: r > rGeo,
  }
}

function Arrow({ position, length, color, pointUp }) {
  const shaftLen = Math.max(0.05, length * 0.8)
  const headLen = Math.min(0.25, length * 0.25)
  const shaftY = pointUp
    ? position[1] + shaftLen / 2
    : position[1] - shaftLen / 2
  const headY = pointUp
    ? position[1] + shaftLen + headLen / 2
    : position[1] - shaftLen - headLen / 2

  return (
    <group>
      <mesh position={[position[0], shaftY, position[2]]}>
        <cylinderGeometry args={[0.018, 0.018, shaftLen, 6]} />
        <meshBasicMaterial color={color} transparent opacity={0.85} />
      </mesh>
      <mesh
        position={[position[0], headY, position[2]]}
        rotation={pointUp ? [0, 0, 0] : [Math.PI, 0, 0]}
      >
        <coneGeometry args={[0.055, headLen * 2, 8]} />
        <meshBasicMaterial color={color} transparent opacity={0.9} />
      </mesh>
    </group>
  )
}

export function ForceArrows() {
  const { mode } = useStore()
  const cfg = getConfig(mode)
  const heights = [0.15, 0.35, 0.62, 0.78, 0.95]
  const offset = 0.25

  return (
    <group>
      {heights.map((t, i) => {
        const y = cfg.bodyRadius + t * cfg.cableLength
        const { gravity, centrifugal } = getForceDisplay(t, cfg)
        return (
          <group key={i}>
            {/* Gravity arrow (red, down) */}
            <Arrow
              position={[-offset, y, 0]}
              length={gravity * 0.6}
              color="#ef4444"
              pointUp={false}
            />
            {/* Centrifugal arrow (blue, up) */}
            <Arrow
              position={[offset, y, 0]}
              length={centrifugal * 0.6}
              color="#3b82f6"
              pointUp={true}
            />
          </group>
        )
      })}

      {/* Legend */}
      <mesh position={[-1.8, cfg.bodyRadius + cfg.cableLength * 0.1, 0]}>
        <planeGeometry args={[0.01, 0.01]} />
        <meshBasicMaterial transparent opacity={0} />
      </mesh>
    </group>
  )
}
