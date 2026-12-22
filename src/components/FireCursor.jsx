import { useEffect, useRef } from 'react'

const FireCursor = () => {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined

    const context = canvas.getContext('2d')
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const finePointer = window.matchMedia('(pointer: fine)').matches
    let width = window.innerWidth
    let height = window.innerHeight
    let animationFrame = 0
    let pointerVisible = finePointer
    let pointerX = 0
    let pointerY = 0
    let smoothX = 0
    let smoothY = 0
    let textTarget = false
    let activeTouchElement = null
    const particles = []

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width * ratio
      canvas.height = height * ratio
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      context.setTransform(ratio, 0, 0, ratio, 0, 0)
    }

    const addParticle = (x, y, burst = false) => {
      if (reduceMotion) return
      const count = burst ? 14 : 2
      for (let index = 0; index < count && particles.length < 70; index += 1) {
        const angle = burst ? (Math.PI * 2 * index) / count : Math.random() * Math.PI * 2
        const speed = burst ? Math.random() * 3 + 1 : Math.random() * .8 + .35
        particles.push({
          x: x + (Math.random() - .5) * (burst ? 12 : 5),
          y: y + (Math.random() - .5) * (burst ? 12 : 5),
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - (burst ? .3 : 1.25),
          life: 1,
          decay: burst ? .025 + Math.random() * .018 : .035 + Math.random() * .018,
          size: (burst ? 5 : 3) + Math.random() * (textTarget ? 5 : 3)
        })
      }
    }

    const updateTextTarget = (x, y) => {
      const element = document.elementFromPoint(x, y)
      textTarget = Boolean(element?.closest('h1,h2,h3,h4,p,a,button,label,strong,small,em'))
    }

    const draw = () => {
      context.clearRect(0, 0, width, height)
      smoothX += (pointerX - smoothX) * (finePointer ? .38 : .55)
      smoothY += (pointerY - smoothY) * (finePointer ? .38 : .55)

      for (let index = particles.length - 1; index >= 0; index -= 1) {
        const particle = particles[index]
        particle.x += particle.vx
        particle.y += particle.vy
        particle.vy -= .018
        particle.vx *= .985
        particle.life -= particle.decay

        if (particle.life <= 0) {
          particles.splice(index, 1)
          continue
        }

        const radius = particle.size * (.35 + particle.life)
        const gradient = context.createRadialGradient(particle.x, particle.y, 0, particle.x, particle.y, radius)
        gradient.addColorStop(0, `rgba(255,255,210,${particle.life})`)
        gradient.addColorStop(.22, `rgba(255,190,55,${particle.life * .95})`)
        gradient.addColorStop(.55, `rgba(255,91,20,${particle.life * .72})`)
        gradient.addColorStop(1, 'rgba(255,45,10,0)')
        context.fillStyle = gradient
        context.beginPath()
        context.arc(particle.x, particle.y, radius, 0, Math.PI * 2)
        context.fill()
      }

      if (pointerVisible) {
        const coreRadius = textTarget ? 13 : 8
        const core = context.createRadialGradient(smoothX, smoothY, 0, smoothX, smoothY, coreRadius)
        core.addColorStop(0, '#fffbd0')
        core.addColorStop(.18, '#ffd95a')
        core.addColorStop(.48, 'rgba(255,116,28,.86)')
        core.addColorStop(1, 'rgba(255,55,15,0)')
        context.fillStyle = core
        context.beginPath()
        context.arc(smoothX, smoothY, coreRadius, 0, Math.PI * 2)
        context.fill()

        if (textTarget) {
          context.strokeStyle = 'rgba(255,220,95,.55)'
          context.lineWidth = 1
          context.beginPath()
          context.arc(smoothX, smoothY, 17, 0, Math.PI * 2)
          context.stroke()
        }
      }

      animationFrame = window.requestAnimationFrame(draw)
    }

    const handlePointerMove = (event) => {
      pointerX = event.clientX
      pointerY = event.clientY
      pointerVisible = true
      updateTextTarget(pointerX, pointerY)
      addParticle(pointerX, pointerY)
    }

    const handlePointerDown = (event) => {
      pointerX = event.clientX
      pointerY = event.clientY
      pointerVisible = true
      updateTextTarget(pointerX, pointerY)
      addParticle(pointerX, pointerY, true)

      if (!finePointer) {
        const element = document.elementFromPoint(pointerX, pointerY)?.closest('h1,h2,h3,h4,p,a,button,label,strong,small,em')
        if (element) {
          activeTouchElement = element
          const fontSize = Number.parseFloat(window.getComputedStyle(element).fontSize) || 16
          element.style.setProperty('--touch-font-size', `${fontSize}px`)
          element.classList.remove('touch-released')
          element.classList.add('touch-pressed')
        }
      }
    }

    const releaseTouchText = () => {
      if (!activeTouchElement) return
      activeTouchElement.classList.remove('touch-pressed')
      activeTouchElement.classList.add('touch-released')
      const releasedElement = activeTouchElement
      window.setTimeout(() => {
        releasedElement.classList.remove('touch-released')
        releasedElement.style.removeProperty('--touch-font-size')
      }, 240)
      activeTouchElement = null
    }

    const handlePointerLeave = () => {
      pointerVisible = finePointer ? false : true
    }

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    window.addEventListener('pointerdown', handlePointerDown, { passive: true })
    window.addEventListener('pointerup', releaseTouchText, { passive: true })
    window.addEventListener('pointercancel', releaseTouchText, { passive: true })
    document.documentElement.addEventListener('mouseleave', handlePointerLeave)
    animationFrame = window.requestAnimationFrame(draw)

    return () => {
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerdown', handlePointerDown)
      window.removeEventListener('pointerup', releaseTouchText)
      window.removeEventListener('pointercancel', releaseTouchText)
      document.documentElement.removeEventListener('mouseleave', handlePointerLeave)
      window.cancelAnimationFrame(animationFrame)
    }
  }, [])

  return <canvas ref={canvasRef} className="fire-cursor" aria-hidden="true" />
}

export default FireCursor
