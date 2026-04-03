import * as THREE from 'three'

export function createEarthTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = 2048
  canvas.height = 1024
  const ctx = canvas.getContext('2d')

  // Ocean
  const oceanGrad = ctx.createLinearGradient(0, 0, 0, 1024)
  oceanGrad.addColorStop(0, '#0b3558')
  oceanGrad.addColorStop(0.45, '#1a6fa8')
  oceanGrad.addColorStop(0.55, '#1a6fa8')
  oceanGrad.addColorStop(1, '#0b3558')
  ctx.fillStyle = oceanGrad
  ctx.fillRect(0, 0, 2048, 1024)

  // Ocean depth variation
  ctx.fillStyle = 'rgba(0,20,60,0.35)'
  ctx.beginPath()
  ctx.ellipse(512, 512, 400, 300, 0, 0, Math.PI * 2)
  ctx.fill()
  ctx.beginPath()
  ctx.ellipse(1600, 400, 350, 250, 0.3, 0, Math.PI * 2)
  ctx.fill()

  const land = '#3a7d44'
  const land2 = '#2d6b38'
  const desert = '#c4a35a'
  const snow = '#e8f0f5'

  // North America
  ctx.fillStyle = land
  ctx.beginPath()
  ctx.moveTo(150, 160); ctx.lineTo(250, 130); ctx.lineTo(330, 140)
  ctx.lineTo(370, 170); ctx.lineTo(390, 220); ctx.lineTo(400, 300)
  ctx.lineTo(370, 400); ctx.lineTo(330, 470); ctx.lineTo(280, 480)
  ctx.lineTo(230, 460); ctx.lineTo(190, 400); ctx.lineTo(160, 320)
  ctx.lineTo(140, 240); ctx.closePath(); ctx.fill()

  ctx.fillStyle = desert
  ctx.beginPath()
  ctx.moveTo(200, 380); ctx.lineTo(270, 370); ctx.lineTo(290, 430)
  ctx.lineTo(250, 450); ctx.lineTo(200, 430); ctx.closePath(); ctx.fill()

  // Greenland
  ctx.fillStyle = snow
  ctx.beginPath()
  ctx.ellipse(360, 130, 55, 70, -0.2, 0, Math.PI * 2)
  ctx.fill()

  // South America
  ctx.fillStyle = land
  ctx.beginPath()
  ctx.moveTo(265, 500); ctx.lineTo(340, 490); ctx.lineTo(380, 540)
  ctx.lineTo(370, 620); ctx.lineTo(340, 720); ctx.lineTo(310, 800)
  ctx.lineTo(275, 810); ctx.lineTo(250, 760); ctx.lineTo(240, 650)
  ctx.lineTo(248, 560); ctx.closePath(); ctx.fill()

  ctx.fillStyle = land2
  ctx.beginPath()
  ctx.ellipse(295, 580, 60, 80, 0.1, 0, Math.PI * 2); ctx.fill()

  // Europe
  ctx.fillStyle = land
  ctx.beginPath()
  ctx.moveTo(900, 160); ctx.lineTo(980, 150); ctx.lineTo(1030, 170)
  ctx.lineTo(1050, 220); ctx.lineTo(1020, 290); ctx.lineTo(970, 310)
  ctx.lineTo(920, 290); ctx.lineTo(890, 240); ctx.closePath(); ctx.fill()

  // Scandinavia
  ctx.beginPath()
  ctx.moveTo(950, 110); ctx.lineTo(1000, 100); ctx.lineTo(1020, 150)
  ctx.lineTo(980, 170); ctx.lineTo(945, 150); ctx.closePath(); ctx.fill()

  // Africa
  ctx.fillStyle = land
  ctx.beginPath()
  ctx.moveTo(890, 290); ctx.lineTo(1010, 280); ctx.lineTo(1060, 330)
  ctx.lineTo(1060, 440); ctx.lineTo(1040, 560); ctx.lineTo(1000, 660)
  ctx.lineTo(960, 710); ctx.lineTo(930, 710); ctx.lineTo(890, 650)
  ctx.lineTo(870, 530); ctx.lineTo(875, 400); ctx.lineTo(880, 330)
  ctx.closePath(); ctx.fill()

  ctx.fillStyle = desert
  ctx.beginPath()
  ctx.ellipse(960, 360, 90, 55, 0, 0, Math.PI * 2); ctx.fill()

  // Middle East
  ctx.fillStyle = desert
  ctx.beginPath()
  ctx.moveTo(1060, 240); ctx.lineTo(1150, 230); ctx.lineTo(1180, 280)
  ctx.lineTo(1140, 330); ctx.lineTo(1060, 330); ctx.closePath(); ctx.fill()

  // Asia (main body)
  ctx.fillStyle = land
  ctx.beginPath()
  ctx.moveTo(1060, 150); ctx.lineTo(1200, 130); ctx.lineTo(1400, 120)
  ctx.lineTo(1550, 140); ctx.lineTo(1620, 190); ctx.lineTo(1650, 260)
  ctx.lineTo(1600, 360); ctx.lineTo(1480, 420); ctx.lineTo(1330, 450)
  ctx.lineTo(1180, 420); ctx.lineTo(1080, 370); ctx.lineTo(1060, 280)
  ctx.lineTo(1050, 200); ctx.closePath(); ctx.fill()

  // Himalayas / central Asia (lighter)
  ctx.fillStyle = '#5a9b64'
  ctx.beginPath()
  ctx.ellipse(1300, 290, 130, 70, 0, 0, Math.PI * 2); ctx.fill()

  // Siberia (slightly different shade)
  ctx.fillStyle = '#4a8a55'
  ctx.beginPath()
  ctx.ellipse(1450, 175, 140, 60, 0, 0, Math.PI * 2); ctx.fill()

  // India
  ctx.fillStyle = land
  ctx.beginPath()
  ctx.moveTo(1150, 400); ctx.lineTo(1230, 400); ctx.lineTo(1210, 510)
  ctx.lineTo(1160, 530); ctx.lineTo(1130, 490); ctx.closePath(); ctx.fill()

  // Southeast Asia
  ctx.beginPath()
  ctx.moveTo(1480, 400); ctx.lineTo(1560, 390); ctx.lineTo(1590, 450)
  ctx.lineTo(1550, 500); ctx.lineTo(1480, 480); ctx.closePath(); ctx.fill()

  // Japan
  ctx.beginPath()
  ctx.ellipse(1620, 260, 20, 60, 0.3, 0, Math.PI * 2); ctx.fill()

  // Australia
  ctx.fillStyle = land
  ctx.beginPath()
  ctx.moveTo(1450, 590); ctx.lineTo(1580, 575); ctx.lineTo(1640, 630)
  ctx.lineTo(1630, 730); ctx.lineTo(1570, 790); ctx.lineTo(1460, 800)
  ctx.lineTo(1400, 750); ctx.lineTo(1400, 660); ctx.closePath(); ctx.fill()

  ctx.fillStyle = desert
  ctx.beginPath()
  ctx.ellipse(1520, 690, 80, 65, 0, 0, Math.PI * 2); ctx.fill()

  // Polar caps
  const northPolar = ctx.createLinearGradient(0, 0, 0, 110)
  northPolar.addColorStop(0, '#e8f4fb')
  northPolar.addColorStop(1, 'rgba(232,244,251,0)')
  ctx.fillStyle = northPolar
  ctx.fillRect(0, 0, 2048, 110)

  const southPolar = ctx.createLinearGradient(0, 920, 0, 1024)
  southPolar.addColorStop(0, 'rgba(232,244,251,0)')
  southPolar.addColorStop(1, '#ddeeff')
  ctx.fillStyle = southPolar
  ctx.fillRect(0, 920, 2048, 104)

  // Subtle grid lines for latitude/longitude
  ctx.strokeStyle = 'rgba(255,255,255,0.04)'
  ctx.lineWidth = 1
  for (let lon = 0; lon <= 2048; lon += 256) {
    ctx.beginPath(); ctx.moveTo(lon, 0); ctx.lineTo(lon, 1024); ctx.stroke()
  }
  for (let lat = 0; lat <= 1024; lat += 128) {
    ctx.beginPath(); ctx.moveTo(0, lat); ctx.lineTo(2048, lat); ctx.stroke()
  }

  return new THREE.CanvasTexture(canvas)
}

export function createMoonTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = 1024
  canvas.height = 512
  const ctx = canvas.getContext('2d')

  const baseGrad = ctx.createLinearGradient(0, 0, 1024, 512)
  baseGrad.addColorStop(0, '#7a7a7a')
  baseGrad.addColorStop(0.5, '#919191')
  baseGrad.addColorStop(1, '#7a7a7a')
  ctx.fillStyle = baseGrad
  ctx.fillRect(0, 0, 1024, 512)

  // Mare (dark regions)
  ctx.fillStyle = 'rgba(50,50,55,0.6)'
  ctx.beginPath(); ctx.ellipse(280, 200, 110, 90, -0.2, 0, Math.PI * 2); ctx.fill()
  ctx.beginPath(); ctx.ellipse(420, 170, 80, 65, 0.1, 0, Math.PI * 2); ctx.fill()
  ctx.beginPath(); ctx.ellipse(650, 280, 100, 75, 0.3, 0, Math.PI * 2); ctx.fill()
  ctx.beginPath(); ctx.ellipse(150, 340, 70, 55, -0.1, 0, Math.PI * 2); ctx.fill()

  // Craters
  const craters = [
    [200, 150, 35], [450, 320, 28], [700, 180, 22], [820, 400, 18],
    [120, 250, 16], [550, 100, 20], [350, 420, 25], [900, 250, 15],
    [760, 330, 12], [300, 320, 10], [600, 420, 14], [480, 230, 18],
    [150, 450, 12], [750, 100, 10], [850, 150, 22], [420, 460, 10],
    [660, 460, 16], [230, 380, 8], [580, 330, 9], [110, 170, 14],
  ]
  craters.forEach(([x, y, r]) => {
    // Outer ring
    ctx.fillStyle = `rgba(60,60,65,0.7)`
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill()
    // Inner floor
    ctx.fillStyle = `rgba(100,100,108,0.8)`
    ctx.beginPath(); ctx.arc(x, y, r * 0.65, 0, Math.PI * 2); ctx.fill()
    // Central peak
    if (r > 18) {
      ctx.fillStyle = 'rgba(160,160,165,0.9)'
      ctx.beginPath(); ctx.arc(x, y, r * 0.12, 0, Math.PI * 2); ctx.fill()
    }
    // Ejecta rays
    ctx.strokeStyle = `rgba(170,170,175,0.15)`
    ctx.lineWidth = 1
    for (let a = 0; a < Math.PI * 2; a += Math.PI / 4) {
      ctx.beginPath()
      ctx.moveTo(x + Math.cos(a) * r, y + Math.sin(a) * r)
      ctx.lineTo(x + Math.cos(a) * r * 2.5, y + Math.sin(a) * r * 2.5)
      ctx.stroke()
    }
  })

  // Latitude/longitude grid
  ctx.strokeStyle = 'rgba(255,255,255,0.04)'
  ctx.lineWidth = 1
  for (let lon = 0; lon <= 1024; lon += 128) {
    ctx.beginPath(); ctx.moveTo(lon, 0); ctx.lineTo(lon, 512); ctx.stroke()
  }
  for (let lat = 0; lat <= 512; lat += 64) {
    ctx.beginPath(); ctx.moveTo(0, lat); ctx.lineTo(1024, lat); ctx.stroke()
  }

  return new THREE.CanvasTexture(canvas)
}
