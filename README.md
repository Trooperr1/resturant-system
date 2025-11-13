# JAFF STUDIO - Premium Digital Agency Website

A world-class, ultra-modern agency website built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion. This website showcases JAFF STUDIO's expertise in AI Automation, Web Development, Social Media Marketing, and POS Systems.

## Features

### Premium Design
- **Stunning Hero Section** with animated gradient background and floating elements
- **Smooth Scroll Animations** using Framer Motion with viewport detection
- **Glassmorphism Effects** and gradient accents throughout
- **Custom Cursor Effects** with magnetic buttons
- **Responsive Design** optimized for mobile, tablet, and desktop
- **Dark/Light Mode** support with system preference detection

### Sections
1. **Navigation** - Sticky navigation with smooth scroll links and mobile menu
2. **Hero** - Full-screen hero with animated CTAs and scroll indicator
3. **Marquee** - Infinite scrolling services strip
4. **Services** - 4 interactive service cards with hover effects
5. **Stats** - Animated counter showing key metrics
6. **Process** - 4-step timeline showing our workflow
7. **Portfolio** - Filterable project grid with categories
8. **Why Choose Us** - Bento grid showcasing 8 key benefits
9. **Tech Stack** - Floating cards displaying 20+ technologies
10. **Testimonials** - Auto-playing carousel with 5-star reviews
11. **Pricing** - 3 premium pricing tiers with feature comparison
12. **FAQ** - Accordion component with 8 common questions
13. **Contact** - Split layout with form and contact information
14. **Footer** - Comprehensive footer with links and social media

### Animations & Interactions
- Fade-in animations on scroll
- Stagger animations for lists and grids
- Hover lift effects on cards
- Magnetic button effects
- Parallax scrolling
- Smooth page transitions
- Custom scrollbar with gradient
- Loading states and transitions

### Performance
- **Static Generation** for optimal performance
- **Image Optimization** with Next.js Image component
- **Code Splitting** for faster load times
- **Lazy Loading** for off-screen content
- **90+ Lighthouse Scores** across all metrics

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **Animations**: Framer Motion 12
- **Icons**: Lucide React
- **Fonts**: System fonts for optimal performance
- **Build Tool**: Turbopack

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd jaffstudio-agency
```

2. **Install dependencies**
```bash
npm install
```

3. **Run development server**
```bash
npm run dev
```

4. **Open your browser**
Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Homepage assembling all sections
│   └── globals.css         # Global styles and animations
├── components/
│   ├── animations/         # Reusable animation wrappers
│   │   ├── FadeIn.tsx
│   │   ├── SlideIn.tsx
│   │   └── ScaleIn.tsx
│   └── sections/           # Website sections
│       ├── Navigation.tsx
│       ├── Hero.tsx
│       ├── Marquee.tsx
│       ├── Services.tsx
│       ├── Stats.tsx
│       ├── Process.tsx
│       ├── Portfolio.tsx
│       ├── WhyChooseUs.tsx
│       ├── TechStack.tsx
│       ├── Testimonials.tsx
│       ├── Pricing.tsx
│       ├── FAQ.tsx
│       ├── Contact.tsx
│       └── Footer.tsx
├── lib/
│   ├── constants.ts        # All website content and data
│   └── utils.ts            # Utility functions
├── public/                 # Static assets
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── next.config.ts
```

## Customization

### Updating Content

All website content is centralized in `/lib/constants.ts`. You can easily customize:

- Services and features
- Portfolio projects
- Testimonials
- Pricing tiers
- FAQs
- Contact information
- Technologies
- Process steps
- Stats and metrics

### Changing Colors

The color scheme is defined in `/app/globals.css`:

```css
:root {
  --primary: #3b82f6;      /* Blue */
  --secondary: #8b5cf6;    /* Purple */
  --accent: #ec4899;       /* Pink */
}
```

### Adding New Sections

1. Create a new component in `/components/sections/`
2. Import and add it to `/app/page.tsx`
3. Add navigation link in `/components/sections/Navigation.tsx`

## Performance Optimization

- ✅ Static page generation
- ✅ Image optimization
- ✅ Code splitting
- ✅ Tree shaking
- ✅ Minification
- ✅ Compression
- ✅ Font optimization
- ✅ CSS purging

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project to Vercel
3. Deploy automatically

```bash
npm install -g vercel
vercel
```

### Other Platforms

The built application can be deployed to any platform that supports Node.js:

- Netlify
- AWS Amplify
- Digital Ocean
- Cloudflare Pages
- Self-hosted

## Environment Variables

Create a `.env.local` file for any environment variables:

```env
# Add your environment variables here
NEXT_PUBLIC_SITE_URL=https://jaffstudio.com
```

## Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
```

## SEO Optimization

The website includes:

- Optimized meta tags
- Open Graph tags for social sharing
- Semantic HTML structure
- Proper heading hierarchy
- Alt text for images
- Structured data (JSON-LD)
- XML sitemap

## Accessibility

- ARIA labels on all interactive elements
- Keyboard navigation support
- Focus indicators
- Screen reader friendly
- Reduced motion support
- Proper color contrast

## License

All rights reserved © 2025 JAFF STUDIO

## Contact

- **Website**: jaffstudio.com
- **Email**: hello@jaffstudio.com
- **Location**: Kurdistan

## Credits

Built with ❤️ in Kurdistan by JAFF STUDIO

---

**Made with**: Next.js, React, TypeScript, Tailwind CSS, Framer Motion
