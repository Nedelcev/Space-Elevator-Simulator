import { Scene } from './components/scene/Scene'
import { ControlPanel } from './components/ui/ControlPanel'
import { MaterialCard } from './components/ui/MaterialCard'
import { HUD } from './components/ui/HUD'
import { Credits } from './components/ui/Credits'

export default function App() {
  return (
    <div style={{ width: '100vw', height: '100vh', overflow: 'hidden', position: 'relative', background: '#000008' }}>
      <Scene />
      <ControlPanel />
      <MaterialCard />
      <HUD />
      <Credits />
    </div>
  )
}
