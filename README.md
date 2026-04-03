# 🚀 Space Elevator Simulator

An interactive 3D educational simulation of a space elevator system, built with React, Three.js (React Three Fiber) and TailwindCSS.

🌐 **Live demo:** [spaceelevation.com](https://spaceelevation.com)
👤 **Developer:** [Georgi Nedelchev](https://nedelchev.eu)

![Space Elevator Simulator](https://spaceelevation.com/og-image.png)

---

## Features

- **3D Scene** — rotating Earth / Moon with procedural textures, atmosphere glow, stars
- **Cable visualization** — tapered tether with stress-zone vertex colors peaking at GEO / L1
- **Dynamic physics** — real-time cable deformation driven by wind and vibration
- **Atmospheric layers** — Troposphere → Thermosphere with wind particle system
- **3 cable materials** — Steel, Carbon Nanotubes, Graphene Composite with feasibility ratings
- **Force arrows** — gravity and centrifugal force overlays at 5 cable heights
- **Cargo climbers** — 3 animated climbers with atmospheric drag
- **6 test scenarios** — Calm → Category 5 Hurricane → Debris Impact
- **Earth / Moon modes** — different gravity, cable length and difficulty
- **Camera controls** — orbit, zoom, focus shortcuts (Base / Mid-Cable / Counterweight)

---

## Tech Stack

| Layer | Library |
|---|---|
| Framework | React 18 + Vite |
| 3D rendering | Three.js via React Three Fiber |
| 3D helpers | @react-three/drei |
| State | Zustand |
| Styling | TailwindCSS |

---

## Getting Started

```bash
# 1. Clone
git clone https://github.com/Nedelcev/Space-Elevator-Simulator.git
cd Space-Elevator-Simulator

# 2. Install
npm install

# 3. Run dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

---

## Build & Deploy

```bash
npm run build
```

Outputs a fully static site to `dist/`. Upload the contents of `dist/` to any shared hosting, Netlify, Vercel or GitHub Pages — no server required.

If deploying to a subdirectory (e.g. `yoursite.com/space-elevator/`), set the base path in `vite.config.js`:

```js
export default defineConfig({
  plugins: [react()],
  base: '/space-elevator/',
})
```

---

## Project Structure

```
src/
├── components/
│   ├── scene/
│   │   ├── Scene.jsx          # R3F Canvas, lights, camera controller
│   │   ├── Earth.jsx          # Rotating planet with procedural texture
│   │   ├── Cable.jsx          # Tapered tether with dynamic deformation
│   │   ├── Climber.jsx        # Animated cargo climbers
│   │   ├── Counterweight.jsx  # Rotating counterweight station
│   │   ├── AnchorPoint.jsx    # Pulsing equatorial anchor
│   │   ├── ForceArrows.jsx    # Gravity & centrifugal force vectors
│   │   └── AtmosphericLayers.jsx  # Layer shells + wind particles
│   └── ui/
│       ├── ControlPanel.jsx   # 3-tab control panel (Structure / Atmosphere / Test Cases)
│       ├── MaterialCard.jsx   # Material stats & feasibility panel
│       ├── HUD.jsx            # Title, scenario banner, camera buttons
│       └── Credits.jsx        # Author info & support button
├── store/
│   └── useStore.js            # Zustand store (state + test scenarios)
└── utils/
    ├── elevatorConfig.js      # Earth vs Moon configuration
    ├── earthTexture.js        # Procedural canvas textures
    └── cablePhysics.js        # Shared wind + vibration displacement model
```

---

## Test Scenarios

| Scenario | Wind | Vibration | Status |
|---|---|---|---|
| 🌤 Calm Conditions | 5 km/h | 2% Mode 1 | NOMINAL |
| ✅ Nominal Operations | 22 km/h | 4% Mode 1 | NOMINAL |
| ⛈ Equatorial Squall | 95 km/h | 18% Mode 1 | CAUTION |
| 〰️ Resonance Event | 30 km/h | 65% Mode 2 | DANGER |
| 🌀 Category 5 Hurricane | 260 km/h | 45% Mode 1 | EMERGENCY |
| ☄️ Debris Impact | 10 km/h | 88% Mode 3 | CRITICAL |

---

## Support the Project

If you enjoy this simulator or find it useful, consider buying me a coffee — it helps me keep building free educational tools like this one. ☕

<a href="https://revolut.me/georginedelchev">
  <img src="https://img.shields.io/badge/❤️_Donate_via_Revolut-8b5cf6?style=for-the-badge&logoColor=white" alt="Donate via Revolut" />
</a>

👉 **[revolut.me/georginedelchev](https://revolut.me/georginedelchev)**

Every contribution, no matter how small, is truly appreciated and motivates further development. Thank you! 🚀

---

## License

MIT — free to use, modify and distribute.
