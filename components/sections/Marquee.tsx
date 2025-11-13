'use client'

export default function Marquee() {
  const items = [
    "AI Automation",
    "Web Development",
    "Social Media Marketing",
    "POS Systems",
    "Custom Solutions",
    "Digital Strategy"
  ]

  const MarqueeGroup = () => (
    <div className="flex items-center space-x-8 mr-8">
      {items.map((item, index) => (
        <div key={index} className="flex items-center space-x-8">
          <span className="text-2xl md:text-3xl font-bold text-gray-400 dark:text-gray-600 whitespace-nowrap">
            {item}
          </span>
          <span className="text-blue-600 dark:text-blue-400 text-2xl">•</span>
        </div>
      ))}
    </div>
  )

  return (
    <section className="py-12 border-y border-gray-200 dark:border-gray-800 overflow-hidden bg-gray-50 dark:bg-gray-950">
      <div className="flex whitespace-nowrap">
        <div className="marquee flex">
          <MarqueeGroup />
          <MarqueeGroup />
          <MarqueeGroup />
          <MarqueeGroup />
        </div>
      </div>
    </section>
  )
}
