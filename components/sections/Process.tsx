'use client'

import { motion } from 'framer-motion'
import { processSteps } from '@/lib/constants'
import FadeIn from '../animations/FadeIn'
import ScaleIn from '../animations/ScaleIn'
import { CheckCircle2 } from 'lucide-react'

export default function Process() {
  return (
    <section id="process" className="py-20 md:py-32 relative overflow-hidden bg-gradient-to-b from-black via-gray-900/50 to-black">
      {/* Background effects */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/3 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4">
        <FadeIn className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Our Proven
            <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              {' '}Process
            </span>
          </h2>
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto">
            A systematic approach to delivering excellence at every stage of your project
          </p>
        </FadeIn>

        <div className="max-w-5xl mx-auto">
          {/* Desktop Timeline */}
          <div className="hidden md:block relative">
            {/* Timeline line */}
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
              className="absolute top-32 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 origin-left"
            />

            <div className="grid grid-cols-4 gap-8">
              {processSteps.map((step, index) => (
                <ScaleIn key={index} delay={index * 0.2}>
                  <div className="relative">
                    {/* Number Circle */}
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 360 }}
                      transition={{ duration: 0.5 }}
                      className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 p-[2px] relative z-10"
                    >
                      <div className="w-full h-full rounded-full bg-black flex items-center justify-center">
                        <span className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                          {step.number}
                        </span>
                      </div>
                    </motion.div>

                    {/* Content */}
                    <div className="text-center">
                      <h3 className="text-2xl font-bold mb-3 text-white">
                        {step.title}
                      </h3>
                      <p className="text-gray-400 text-sm mb-4">
                        {step.description}
                      </p>
                      <p className="text-gray-500 text-xs leading-relaxed">
                        {step.details}
                      </p>
                    </div>

                    {/* Checkmark icon */}
                    <motion.div
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.2 + 0.5, duration: 0.3 }}
                      className="absolute -bottom-8 left-1/2 -translate-x-1/2"
                    >
                      <CheckCircle2 className="w-6 h-6 text-green-500" />
                    </motion.div>
                  </div>
                </ScaleIn>
              ))}
            </div>
          </div>

          {/* Mobile Timeline */}
          <div className="md:hidden space-y-8">
            {processSteps.map((step, index) => (
              <FadeIn key={index} delay={index * 0.1} direction="up">
                <div className="relative pl-20">
                  {/* Vertical line */}
                  {index < processSteps.length - 1 && (
                    <motion.div
                      initial={{ scaleY: 0 }}
                      whileInView={{ scaleY: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="absolute left-10 top-16 w-1 h-full bg-gradient-to-b from-purple-500 to-blue-500 origin-top"
                    />
                  )}

                  {/* Number Circle */}
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className="absolute left-0 top-0 w-20 h-20 rounded-full bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 p-[2px]"
                  >
                    <div className="w-full h-full rounded-full bg-black flex items-center justify-center">
                      <span className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                        {step.number}
                      </span>
                    </div>
                  </motion.div>

                  {/* Content */}
                  <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-2xl p-6 hover:border-purple-500/50 transition-colors">
                    <h3 className="text-xl font-bold mb-2 text-white">
                      {step.title}
                    </h3>
                    <p className="text-gray-400 text-sm mb-3">
                      {step.description}
                    </p>
                    <p className="text-gray-500 text-xs leading-relaxed">
                      {step.details}
                    </p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
