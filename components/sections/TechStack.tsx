'use client'

import { motion } from 'framer-motion'
import { technologies } from '@/lib/constants'
import FadeIn from '../animations/FadeIn'
import { Code2 } from 'lucide-react'

const categoryColors: Record<string, string> = {
  Frontend: 'from-blue-500 to-cyan-500',
  Backend: 'from-green-500 to-emerald-500',
  Language: 'from-purple-500 to-pink-500',
  Styling: 'from-orange-500 to-red-500',
  Animation: 'from-yellow-500 to-orange-500',
  '3D': 'from-indigo-500 to-purple-500',
  AI: 'from-pink-500 to-rose-500',
  Payment: 'from-green-400 to-teal-500',
  Database: 'from-blue-400 to-indigo-500',
  Deployment: 'from-cyan-500 to-blue-500',
  Cloud: 'from-sky-400 to-blue-600',
  DevOps: 'from-gray-500 to-slate-600',
  API: 'from-violet-500 to-purple-600'
}

export default function TechStack() {
  return (
    <section id="tech-stack" className="py-20 md:py-32 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/3 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/3 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4">
        <FadeIn className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gray-900 border border-gray-800 rounded-full mb-6">
            <Code2 className="w-5 h-5 text-purple-500" />
            <span className="text-sm text-gray-400">Technologies We Master</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Our
            <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              {' '}Tech Stack
            </span>
          </h2>
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto">
            Cutting-edge technologies powering innovative solutions for modern businesses
          </p>
        </FadeIn>

        {/* Floating Tech Cards */}
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap justify-center gap-4">
            {technologies.map((tech, index) => {
              const gradient = categoryColors[tech.category] || 'from-gray-500 to-gray-700'

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ delay: index * 0.03, duration: 0.4 }}
                  whileHover={{
                    y: -10,
                    scale: 1.05,
                    transition: { duration: 0.2 }
                  }}
                  className="group relative"
                >
                  {/* Card */}
                  <div className="relative bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-2xl px-6 py-4 hover:border-transparent transition-all overflow-hidden">
                    {/* Gradient background on hover */}
                    <motion.div
                      initial={{ opacity: 0 }}
                      whileHover={{ opacity: 1 }}
                      className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-0 group-hover:opacity-20 transition-opacity`}
                    />

                    {/* Content */}
                    <div className="relative z-10 flex items-center gap-3">
                      {/* Category dot */}
                      <motion.div
                        whileHover={{ scale: 1.2 }}
                        className={`w-2 h-2 rounded-full bg-gradient-to-r ${gradient}`}
                      />

                      {/* Tech name */}
                      <span className="text-white font-semibold text-sm md:text-base whitespace-nowrap">
                        {tech.name}
                      </span>

                      {/* Category badge */}
                      <span className="text-xs text-gray-500 bg-gray-800/50 px-2 py-1 rounded-md">
                        {tech.category}
                      </span>
                    </div>

                    {/* Border gradient glow */}
                    <div className="absolute inset-0 -z-10 opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className={`absolute inset-[-2px] bg-gradient-to-r ${gradient} rounded-2xl blur-sm`} />
                    </div>
                  </div>

                  {/* Floating animation */}
                  <motion.div
                    animate={{
                      y: [0, -10, 0],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      delay: index * 0.1,
                      ease: "easeInOut"
                    }}
                    className="absolute inset-0 pointer-events-none"
                  />
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* Bottom decorative element */}
        <FadeIn delay={0.5} className="mt-20">
          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 border border-gray-800 rounded-3xl p-8 md:p-12 text-center backdrop-blur-sm">
              <h3 className="text-2xl md:text-3xl font-bold mb-4 text-white">
                Always Learning, Always Evolving
              </h3>
              <p className="text-gray-400 text-base md:text-lg mb-6">
                We stay at the forefront of technology, continuously expanding our expertise to bring you the most advanced solutions available.
              </p>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <a
                  href="#contact"
                  className="inline-block px-8 py-4 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white font-semibold rounded-full hover:shadow-2xl hover:shadow-purple-500/50 transition-all"
                >
                  Let's Build Something Amazing
                </a>
              </motion.div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
