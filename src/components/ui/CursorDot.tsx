'use client'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useEffect, useState } from 'react'

export function CursorDot() {
  const [visible, setVisible] = useState(false)
  const [hovered, setHovered] = useState(false)
  const mouseX = useMotionValue(-100)
  const mouseY = useMotionValue(-100)
  const springX = useSpring(mouseX, { stiffness: 400, damping: 28 })
  const springY = useSpring(mouseY, { stiffness: 400, damping: 28 })

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
      setVisible(true)
    }
    const onOver = (e: MouseEvent) => {
      const t = e.target as Element
      if (t.closest('a, button, [data-hover]')) setHovered(true)
    }
    const onOut = (e: MouseEvent) => {
      const t = e.target as Element
      if (t.closest('a, button, [data-hover]')) setHovered(false)
    }
    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseover', onOver)
    window.addEventListener('mouseout', onOut)
    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseover', onOver)
      window.removeEventListener('mouseout', onOut)
    }
  }, [mouseX, mouseY])

  return (
    <motion.div
      className="fixed pointer-events-none z-[999] hidden [@media(pointer:fine)]:block"
      style={{ left: springX, top: springY, x: '-50%', y: '-50%' }}
    >
      <motion.div
        animate={{ width: hovered ? 16 : 8, height: hovered ? 16 : 8, opacity: visible ? 1 : 0 }}
        transition={{ duration: 0.15, ease: 'easeOut' }}
        style={{ borderRadius: '50%', backgroundColor: 'rgba(200,169,110,0.9)' }}
      />
    </motion.div>
  )
}
