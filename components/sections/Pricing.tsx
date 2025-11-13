'use client'

import { motion } from 'framer-motion'
import { pricingTiers } from '@/lib/constants'
import FadeIn from '../animations/FadeIn'
import ScaleIn from '../animations/ScaleIn'
import { Check, Sparkles, Zap } from 'lucide-react'

export default function Pricing() {
  return (
    <section id="pricing" className="py-20 md:py-32 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/3 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4">
        <FadeIn className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gray-900 border border-gray-800 rounded-full mb-6">
            <Sparkles className="w-5 h-5 text-purple-500" />
            <span className="text-sm text-gray-400">Flexible Pricing Options</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Choose Your
            <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              {' '}Perfect Plan
            </span>
          </h2>
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto">
            Tailored solutions for businesses of all sizes. Every plan includes our commitment to excellence.
          </p>
        </FadeIn>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-6 md:gap-8 max-w-7xl mx-auto">
          {pricingTiers.map((tier, index) => (
            <ScaleIn key={tier.id} delay={index * 0.1}>
              <motion.div
                whileHover={{ y: -10 }}
                className={`relative bg-gray-900/50 backdrop-blur-sm border rounded-3xl p-8 h-full flex flex-col ${
                  tier.popular
                    ? 'border-purple-500 shadow-2xl shadow-purple-500/20'
                    : 'border-gray-800 hover:border-gray-700'
                } transition-all`}
              >
                {/* Popular badge */}
                {tier.popular && (
                  <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute -top-4 left-1/2 -translate-x-1/2"
                  >
                    <div className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white px-4 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
                      <Zap className="w-4 h-4" />
                      Most Popular
                    </div>
                  </motion.div>
                )}

                {/* Header */}
                <div className="text-center mb-8">
                  <h3 className="text-2xl md:text-3xl font-bold mb-3 text-white">
                    {tier.name}
                  </h3>
                  <p className="text-gray-400 text-sm mb-6">
                    {tier.description}
                  </p>

                  {/* Price display */}
                  <div className="mb-6">
                    <div className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent mb-2">
                      Custom
                    </div>
                    <p className="text-gray-500 text-sm">Get a personalized quote</p>
                  </div>
                </div>

                {/* Features list */}
                <div className="flex-grow mb-8">
                  <ul className="space-y-4">
                    {tier.features.map((feature, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.05 }}
                        className="flex items-start gap-3"
                      >
                        <div className="flex-shrink-0 w-5 h-5 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center mt-0.5">
                          <Check className="w-3 h-3 text-white" />
                        </div>
                        <span className="text-gray-300 text-sm leading-relaxed">
                          {feature}
                        </span>
                      </motion.li>
                    ))}
                  </ul>
                </div>

                {/* CTA Button */}
                <motion.a
                  href="#contact"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`block w-full text-center py-4 rounded-xl font-semibold transition-all ${
                    tier.popular
                      ? 'bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white shadow-lg shadow-purple-500/50 hover:shadow-2xl hover:shadow-purple-500/60'
                      : 'bg-gray-800 text-white hover:bg-gray-700 border border-gray-700'
                  }`}
                >
                  Get Custom Quote
                </motion.a>

                {/* Decorative gradient border on hover */}
                {!tier.popular && (
                  <div className="absolute inset-0 -z-10 opacity-0 hover:opacity-100 transition-opacity rounded-3xl overflow-hidden">
                    <div className="absolute inset-[-2px] bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-3xl blur-sm" />
                  </div>
                )}
              </motion.div>
            </ScaleIn>
          ))}
        </div>

        {/* Bottom note */}
        <FadeIn delay={0.4} className="text-center mt-12">
          <p className="text-gray-400 text-sm md:text-base">
            All plans include our standard support and quality guarantee.{' '}
            <a href="#contact" className="text-purple-400 hover:text-purple-300 underline">
              Contact us
            </a>{' '}
            for custom enterprise solutions.
          </p>
        </FadeIn>

        {/* Trust indicators */}
        <FadeIn delay={0.5}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 max-w-4xl mx-auto">
            {[
              { label: 'Money-back Guarantee', icon: '💰' },
              { label: 'Secure Payment', icon: '🔒' },
              { label: '24/7 Support', icon: '💬' },
              { label: 'Flexible Terms', icon: '✨' }
            ].map((item, i) => (
              <div key={i} className="text-center">
                <div className="text-3xl mb-2">{item.icon}</div>
                <p className="text-gray-400 text-sm font-medium">{item.label}</p>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
