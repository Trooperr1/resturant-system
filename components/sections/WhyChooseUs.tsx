'use client'

import { motion } from 'framer-motion'
import { benefits } from '@/lib/constants'
import FadeIn from '../animations/FadeIn'
import ScaleIn from '../animations/ScaleIn'

export default function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="py-20 md:py-32 relative overflow-hidden bg-gradient-to-b from-black via-gray-900/30 to-black">
      {/* Background effects */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4">
        <FadeIn className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Why
            <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              {' '}Choose Us
            </span>
          </h2>
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto">
            We combine expertise, innovation, and dedication to deliver solutions that exceed expectations
          </p>
        </FadeIn>

        {/* Bento Grid */}
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon

              // Create varied sizes for bento grid effect
              const getBentoClass = () => {
                if (index === 0) return 'md:col-span-2 md:row-span-2'
                if (index === 3) return 'lg:col-span-2'
                if (index === 5) return 'lg:col-span-2'
                return ''
              }

              return (
                <ScaleIn key={index} delay={index * 0.1}>
                  <motion.div
                    whileHover={{ y: -5, scale: 1.02 }}
                    className={`group relative bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-3xl p-6 md:p-8 overflow-hidden hover:border-transparent transition-all ${getBentoClass()}`}
                  >
                    {/* Gradient background on hover */}
                    <motion.div
                      initial={{ opacity: 0 }}
                      whileHover={{ opacity: 1 }}
                      className={`absolute inset-0 bg-gradient-to-br ${benefit.gradient} opacity-0 group-hover:opacity-10 transition-opacity`}
                    />

                    {/* Icon container */}
                    <motion.div
                      whileHover={{ rotate: 360, scale: 1.1 }}
                      transition={{ duration: 0.6 }}
                      className={`w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-gradient-to-br ${benefit.gradient} p-[2px] mb-6`}
                    >
                      <div className="w-full h-full rounded-2xl bg-black flex items-center justify-center">
                        <Icon className="w-7 h-7 md:w-8 md:h-8 text-white" />
                      </div>
                    </motion.div>

                    {/* Content */}
                    <div className="relative z-10">
                      <h3 className="text-xl md:text-2xl font-bold mb-3 text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-300 group-hover:bg-clip-text transition-all">
                        {benefit.title}
                      </h3>
                      <p className="text-gray-400 text-sm md:text-base leading-relaxed">
                        {benefit.description}
                      </p>
                    </div>

                    {/* Decorative corner accent */}
                    <motion.div
                      initial={{ scale: 0, rotate: 0 }}
                      whileHover={{ scale: 1, rotate: 45 }}
                      className="absolute top-4 right-4 w-20 h-20 opacity-5"
                    >
                      <Icon className="w-full h-full text-white" />
                    </motion.div>

                    {/* Border gradient glow */}
                    <div className="absolute inset-0 -z-10 opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className={`absolute inset-[-2px] bg-gradient-to-br ${benefit.gradient} rounded-3xl blur-sm`} />
                    </div>
                  </motion.div>
                </ScaleIn>
              )
            })}
          </div>
        </div>

        {/* Bottom CTA */}
        <FadeIn delay={0.4} className="text-center mt-16">
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <a
              href="#contact"
              className="inline-block px-8 py-4 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white font-semibold rounded-full hover:shadow-2xl hover:shadow-purple-500/50 transition-all"
            >
              Start Your Project Today
            </a>
          </motion.div>
        </FadeIn>
      </div>
    </section>
  )
}
