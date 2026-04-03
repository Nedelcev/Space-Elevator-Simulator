import { Suspense, useRef, useEffect } from 'react'
import { Canvas, useThree, useFrame } from '@react-three/fiber'
import { OrbitControls, Stars } from '@react-three/drei'
import * as THREE from 'three'
import { Earth } from './Earth'
import { Cable } from './Cable'
import { Climber } from './Climber'
import { Counterweight } from './Counterweight'
import { AnchorPoint } from './AnchorPoint'
import { ForceArrows } from './ForceArrows'
import { AtmosphericLayers } from './AtmosphericLayers'
import { useStore } from '../../store/useStore'
import { getConfig } from '../../utils/elevatorConfig'

function CameraController({ controlsRef }) {
  const { cameraFocus, setCameraFocus, mode } = useStore()
  const cfg = getConfig(mode)

  const targetPos  = useRef(new THREE.Vector3())
  const camPos     = useRef(new THREE.Vector3())
  const animating  = useRef(false)

  useEffect(() => {
    if (!cameraFocus) return
    animating.current = true

    const yBase = cfg.bodyRadius + 0.2
    const yMid  = cfg.bodyRadius + cfg.cableLength * 0.5
    const yTop  = cfg.counterweightY()

    const targets = {
      base:          { look: new THREE.Vector3(0, yBase, 0), cam: new THREE.Vector3(3.5, yBase + 1, 3.5) },
      mid:           { look: new THREE.Vector3(0, yMid,  0), cam: new THREE.Vector3(5,   yMid,      5) },
      counterweight: { look: new THREE.Vector3(0, yTop,  0), cam: new THREE.Vector3(3,   yTop + 0.5, 3) },
    }

    if (targets[cameraFocus]) {
      targetPos.current.copy(targets[cameraFocus].look)
      camPos.current.copy(targets[cameraFocus].cam)
    }
  }, [cameraFocus, mode])

  useFrame(({ camera }) => {
    if (!animating.current || !controlsRef.current) return
    controlsRef.current.target.lerp(targetPos.current, 0.06)
    camera.position.lerp(camPos.current, 0.06)
    controlsRef.current.update()
    if (controlsRef.current.target.distanceTo(targetPos.current) < 0.02) {
      animating.current = false
      setCameraFocus(null)
    }
  })

  return null
}

function SceneContent() {
  const { showForces } = useStore()
  const controlsRef = useRef()

  return (
    <>
      <Stars radius={120} depth={60} count={6000} factor={4.5} saturation={0} fade speed={0.5} />

      <ambientLight intensity={0.08} />
      <directionalLight position={[15, 8, 10]} intensity={1.8} color="#fff8e8" castShadow />
      <pointLight position={[-12, -8, -12]} intensity={0.25} color="#2244aa" />
      <hemisphereLight skyColor="#001133" groundColor="#000008" intensity={0.3} />

      <Earth />
      <AnchorPoint />
      <AtmosphericLayers />
      <Cable />
      <Climber />
      <Counterweight />
      {showForces && <ForceArrows />}

      <OrbitControls
        ref={controlsRef}
        enableDamping dampingFactor={0.06}
        minDistance={2.5} maxDistance={55}
        enablePan
      />
      <CameraController controlsRef={controlsRef} />
    </>
  )
}

export function Scene() {
  return (
    <Canvas
      camera={{ position: [10, 7, 10], fov: 52, near: 0.01, far: 500 }}
      gl={{
        antialias: true,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.1,
      }}
      style={{ width: '100%', height: '100%', background: '#000008' }}
    >
      <Suspense fallback={null}>
        <SceneContent />
      </Suspense>
    </Canvas>
  )
}
