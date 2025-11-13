'use client'

import { motion, useMotionValue, useTransform, animate } from 'framer-motion'
import { useEffect, useRef } from 'react'
import { useInView } from 'framer-motion'
import { stats } from '@/lib/constants'
import FadeIn from '../animations/FadeIn'

interface CounterProps {
  value: string
  label: string
  index: number
}

function Counter({ value, label, index }: CounterProps) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const count = useMotionValue(0)
  const rounded = useTransform(count, Math.round)

  useEffect(() => {
    if (isInView) {
      // Extract numeric value from string (e.g., "500+" -> 500)
      const numericValue = parseInt(value.replace(/\D/g, '')) || 0

      const controls = animate(count, numericValue, {
        duration: 2,
        delay: index * 0.1,
        ease: "easeOut"
      })

      return controls.stop
    }
  }, [isInView, count, value, index])

  // Determine suffix (like +, %, /7) from original value
  const getSuffix = () => {
    if (value.includes('+')) return '+'
    if (value.includes('%')) return '%'
    if (value.includes('/')) return value.substring(value.indexOf('/'))
    return ''
  }

  return (
    <div ref={ref} className="text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
        className="relative"
      >
        <div className="text-5xl md:text-6xl lg:text-7xl font-bold bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent mb-3">
          <motion.span>{rounded}</motion.span>
          <span>{getSuffix()}</span>
        </div>
        <p className="text-gray-400 text-lg md:text-xl font-medium">{label}</p>
      </motion.div>
    </div>
  )
}

export default function Stats() {
  return (
    <section id="stats" className="py-20 md:py-32 relative overflow-hidden">
      {/* Background gradient orbs */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl" />
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4">
        <FadeIn className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Proven Track Record of
            <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              {' '}Excellence
            </span>
          </h2>
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto">
            Numbers that speak louder than words. Our commitment to delivering exceptional results.
          </p>
        </FadeIn>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 mt-16">
          {stats.map((stat, index) => (
            <Counter
              key={index}
              value={stat.number}
              label={stat.label}
              index={index}
            />
          ))}
        </div>

        {/* Decorative line */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.5 }}
          className="h-px bg-gradient-to-r from-transparent via-purple-500 to-transparent mt-20 origin-center"
        />
      </div>
    </section>
  )
}
