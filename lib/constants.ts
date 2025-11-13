import {
  Sparkles, Code, Share2, ShoppingBag, Target, Zap, Shield, Globe,
  TrendingUp, Users, Lock, MessageCircle
} from 'lucide-react'

// Services Data
export const services = [
  {
    id: 1,
    icon: Sparkles,
    title: "AI Automation",
    description: "Transform your business with cutting-edge artificial intelligence solutions",
    features: [
      "Intelligent chatbots & virtual assistants",
      "Workflow automation & optimization",
      "AI-powered analytics & insights",
      "Custom AI model integration"
    ],
    gradient: "from-blue-500 to-cyan-500"
  },
  {
    id: 2,
    icon: Code,
    title: "Web Development",
    description: "Premium web applications built with the latest technologies",
    features: [
      "Custom web applications & platforms",
      "E-commerce solutions",
      "Progressive Web Apps (PWA)",
      "Full-stack development"
    ],
    gradient: "from-purple-500 to-pink-500"
  },
  {
    id: 3,
    icon: Share2,
    title: "Social Media Marketing",
    description: "Amplify your brand reach with strategic social media presence",
    features: [
      "Content strategy & creation",
      "Paid advertising campaigns",
      "Community management",
      "Analytics & optimization"
    ],
    gradient: "from-orange-500 to-red-500"
  },
  {
    id: 4,
    icon: ShoppingBag,
    title: "POS Systems",
    description: "Modern point-of-sale solutions for seamless transactions",
    features: [
      "Custom point-of-sale solutions",
      "Inventory management",
      "Payment integration",
      "Multi-location support"
    ],
    gradient: "from-green-500 to-emerald-500"
  }
]

// Process Steps
export const processSteps = [
  {
    number: "01",
    title: "Discovery",
    description: "Understanding your vision and goals",
    details: "We dive deep into your business needs, target audience, and objectives to create a solid foundation for success."
  },
  {
    number: "02",
    title: "Strategy",
    description: "Planning the perfect solution",
    details: "Our experts develop a comprehensive strategy tailored to your specific requirements and market positioning."
  },
  {
    number: "03",
    title: "Creation",
    description: "Building with excellence and precision",
    details: "Using cutting-edge technologies, we bring your vision to life with attention to every detail."
  },
  {
    number: "04",
    title: "Launch",
    description: "Delivering results that matter",
    details: "We ensure a smooth launch and provide ongoing support to guarantee your continued success."
  }
]

// Why Choose Us
export const benefits = [
  {
    icon: Zap,
    title: "Lightning-fast delivery",
    description: "Quick turnaround without compromising quality",
    gradient: "from-yellow-400 to-orange-500"
  },
  {
    icon: Target,
    title: "Precision & attention to detail",
    description: "Every pixel perfect, every interaction smooth",
    gradient: "from-blue-400 to-blue-600"
  },
  {
    icon: Code,
    title: "Cutting-edge technology",
    description: "Latest frameworks and best practices",
    gradient: "from-purple-400 to-purple-600"
  },
  {
    icon: Shield,
    title: "Premium quality guaranteed",
    description: "Enterprise-grade solutions for all clients",
    gradient: "from-green-400 to-green-600"
  },
  {
    icon: Globe,
    title: "International expertise",
    description: "Serving clients worldwide with excellence",
    gradient: "from-cyan-400 to-cyan-600"
  },
  {
    icon: TrendingUp,
    title: "Measurable results",
    description: "Data-driven approach to success",
    gradient: "from-pink-400 to-pink-600"
  },
  {
    icon: MessageCircle,
    title: "Transparent communication",
    description: "Always in the loop, always informed",
    gradient: "from-indigo-400 to-indigo-600"
  },
  {
    icon: Lock,
    title: "Secure & reliable",
    description: "Your data and privacy protected",
    gradient: "from-red-400 to-red-600"
  }
]

// Technologies
export const technologies = [
  { name: "Next.js", category: "Frontend" },
  { name: "React", category: "Frontend" },
  { name: "TypeScript", category: "Language" },
  { name: "Python", category: "Backend" },
  { name: "Node.js", category: "Backend" },
  { name: "TailwindCSS", category: "Styling" },
  { name: "Framer Motion", category: "Animation" },
  { name: "Three.js", category: "3D" },
  { name: "OpenAI", category: "AI" },
  { name: "Claude AI", category: "AI" },
  { name: "Google Gemini", category: "AI" },
  { name: "Stripe", category: "Payment" },
  { name: "PayPal", category: "Payment" },
  { name: "MongoDB", category: "Database" },
  { name: "PostgreSQL", category: "Database" },
  { name: "Firebase", category: "Backend" },
  { name: "Vercel", category: "Deployment" },
  { name: "AWS", category: "Cloud" },
  { name: "Docker", category: "DevOps" },
  { name: "GraphQL", category: "API" }
]

// Testimonials
export const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "CEO",
    company: "TechStart Inc.",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
    rating: 5,
    text: "JAFF STUDIO transformed our digital presence completely. The AI automation they implemented saved us 40 hours per week. Absolutely phenomenal work!"
  },
  {
    id: 2,
    name: "Michael Chen",
    role: "Founder",
    company: "EcoMarket",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Michael",
    rating: 5,
    text: "The e-commerce platform they built is stunning and performs flawlessly. Our sales increased by 200% in just 3 months. Highly recommend!"
  },
  {
    id: 3,
    name: "Emma Rodriguez",
    role: "Marketing Director",
    company: "StyleHub",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emma",
    rating: 5,
    text: "Their social media strategy and execution exceeded all expectations. Engagement up 350%, followers doubled. True professionals!"
  },
  {
    id: 4,
    name: "David Kim",
    role: "Owner",
    company: "Café Lumière",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=David",
    rating: 5,
    text: "The custom POS system revolutionized our operations. Fast, reliable, and exactly what we needed. Best investment we've made!"
  },
  {
    id: 5,
    name: "Lisa Anderson",
    role: "CTO",
    company: "DataFlow Solutions",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Lisa",
    rating: 5,
    text: "Working with JAFF STUDIO was seamless. They delivered on time, communicated clearly, and the code quality is exceptional. Will work with them again!"
  }
]

// Pricing Tiers
export const pricingTiers = [
  {
    id: 1,
    name: "Starter",
    popular: false,
    description: "Perfect for small businesses starting their digital journey",
    features: [
      "1 service focus",
      "2-week delivery timeline",
      "Basic support included",
      "Email support",
      "1 revision round",
      "Basic analytics setup"
    ]
  },
  {
    id: 2,
    name: "Professional",
    popular: true,
    description: "Best for growing businesses scaling operations",
    features: [
      "2-3 services combined",
      "4-week delivery timeline",
      "Priority support",
      "Dedicated project manager",
      "3 revision rounds",
      "Monthly check-ins",
      "Advanced analytics",
      "Performance optimization"
    ]
  },
  {
    id: 3,
    name: "Enterprise",
    popular: false,
    description: "For established businesses seeking full transformation",
    features: [
      "All services unlimited",
      "Ongoing partnership",
      "24/7 priority support",
      "Dedicated development team",
      "Unlimited revisions",
      "Custom integrations",
      "Strategic consulting",
      "White-glove service",
      "SLA guarantee"
    ]
  }
]

// FAQs
export const faqs = [
  {
    id: 1,
    question: "How long does a typical project take?",
    answer: "Project timelines vary based on scope and complexity. A typical website takes 2-4 weeks, while comprehensive solutions with multiple services may take 6-12 weeks. We provide detailed timelines during our discovery phase."
  },
  {
    id: 2,
    question: "What industries do you specialize in?",
    answer: "We work across diverse industries including e-commerce, hospitality, healthcare, finance, education, and technology. Our adaptable approach allows us to deliver exceptional results regardless of your sector."
  },
  {
    id: 3,
    question: "Do you provide ongoing support after launch?",
    answer: "Absolutely! We offer comprehensive maintenance packages and are always available for updates, improvements, and technical support. Your success is our long-term commitment."
  },
  {
    id: 4,
    question: "Can you integrate with our existing systems?",
    answer: "Yes, we specialize in seamless integrations. Whether it's CRM, ERP, payment gateways, or custom APIs, we ensure all your systems work together harmoniously."
  },
  {
    id: 5,
    question: "What is your development process?",
    answer: "We follow a proven 4-step process: Discovery (understanding needs), Strategy (planning solution), Creation (building with precision), and Launch (deploying and supporting). Throughout, we maintain transparent communication and regular updates."
  },
  {
    id: 6,
    question: "Do you offer training for our team?",
    answer: "Yes! We provide comprehensive training sessions, documentation, and video tutorials to ensure your team can confidently manage and utilize your new solutions."
  },
  {
    id: 7,
    question: "What are your payment terms?",
    answer: "We typically structure payments in milestones: 30% upon project kickoff, 40% at mid-point delivery, and 30% upon final completion. Custom arrangements are available for enterprise clients."
  },
  {
    id: 8,
    question: "Can we see examples of your previous work?",
    answer: "Absolutely! Browse our portfolio section to see case studies with detailed insights into our process, challenges overcome, and results achieved for various clients."
  }
]

// Portfolio Projects (Placeholder data)
export const portfolioProjects = [
  {
    id: 1,
    title: "AI-Powered Customer Service Platform",
    category: "AI",
    image: "/portfolio/ai-platform.jpg",
    description: "Revolutionary chatbot system that reduced support tickets by 70%",
    tags: ["AI", "Automation", "Customer Service"],
    results: "70% reduction in support tickets, 24/7 availability"
  },
  {
    id: 2,
    title: "Luxury E-commerce Platform",
    category: "Web",
    image: "/portfolio/ecommerce.jpg",
    description: "High-converting e-commerce site with custom features",
    tags: ["E-commerce", "Next.js", "Stripe"],
    results: "200% increase in conversions, 3s load time"
  },
  {
    id: 3,
    title: "Social Media Campaign Success",
    category: "Social",
    image: "/portfolio/social-campaign.jpg",
    description: "Multi-platform campaign generating 5M impressions",
    tags: ["Social Media", "Marketing", "Content"],
    results: "5M+ impressions, 350% engagement increase"
  },
  {
    id: 4,
    title: "Restaurant POS System",
    category: "POS",
    image: "/portfolio/pos-system.jpg",
    description: "Modern POS with inventory management and analytics",
    tags: ["POS", "Inventory", "Payments"],
    results: "40% faster checkout, real-time inventory"
  },
  {
    id: 5,
    title: "SaaS Dashboard Platform",
    category: "Web",
    image: "/portfolio/saas-dashboard.jpg",
    description: "Analytics dashboard with real-time data visualization",
    tags: ["SaaS", "Analytics", "Dashboard"],
    results: "10K+ active users, 99.9% uptime"
  },
  {
    id: 6,
    title: "AI Content Generator",
    category: "AI",
    image: "/portfolio/content-ai.jpg",
    description: "AI tool generating SEO-optimized content at scale",
    tags: ["AI", "Content", "SEO"],
    results: "1000+ articles generated, 95% quality score"
  },
  {
    id: 7,
    title: "Brand Identity Campaign",
    category: "Social",
    image: "/portfolio/brand-campaign.jpg",
    description: "Complete brand refresh with social media strategy",
    tags: ["Branding", "Design", "Strategy"],
    results: "400% follower growth, viral campaign"
  },
  {
    id: 8,
    title: "Multi-Location POS Network",
    category: "POS",
    image: "/portfolio/multi-pos.jpg",
    description: "Cloud-based POS managing 15+ locations",
    tags: ["POS", "Cloud", "Management"],
    results: "15 locations, centralized control"
  }
]

// Stats
export const stats = [
  { number: "500+", label: "Projects Delivered" },
  { number: "98%", label: "Client Satisfaction" },
  { number: "50+", label: "Global Clients" },
  { number: "24/7", label: "Support Available" }
]

// Contact Info
export const contactInfo = {
  email: "hello@jaffstudio.com",
  phone: "+964 XXX XXX XXXX",
  location: "Kurdistan",
  officeHours: "Mon - Fri: 9:00 AM - 6:00 PM",
  social: {
    instagram: "https://instagram.com/jaffstudio",
    linkedin: "https://linkedin.com/company/jaffstudio",
    twitter: "https://twitter.com/jaffstudio",
    github: "https://github.com/jaffstudio",
    dribbble: "https://dribbble.com/jaffstudio"
  }
}
