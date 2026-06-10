# Nuraiym's Portfolio

A modern, premium dark-themed personal portfolio website for Nuraiym - a Software Engineer and AI Developer.

## 🎨 Features

✨ **Modern Design**

- Dark theme with glassmorphism effects
- Smooth animations and transitions
- Responsive design (mobile, tablet, desktop)
- Professional developer aesthetic

🚀 **Key Sections**

- **Hero** - Animated introduction with profile card
- **About** - Personal introduction with key strengths
- **Skills** - Animated skill cards with progress indicators
- **Projects** - Filterable project showcase with live demos
- **Experience** - Timeline of education and professional journey
- **Contact** - Contact form and social links
- **Footer** - Footer with quick links and tech stack

✨ **Interactive Elements**

- Animated particle background
- Smooth scroll navigation
- Hover effects and animations
- Contact form
- Project filtering
- Responsive navigation menu

## 🛠️ Tech Stack

- **React 18+** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - Smooth animations
- **Vite** - Lightning-fast build tool

## 📁 Project Structure

```
src/
├── components/          # Reusable components
│   ├── Header.tsx      # Navigation header
│   └── ParticleBackground.tsx # Animated background
├── sections/           # Page sections
│   ├── Hero.tsx
│   ├── About.tsx
│   ├── Skills.tsx
│   ├── Projects.tsx
│   ├── Experience.tsx
│   ├── Contact.tsx
│   └── Footer.tsx
├── data/              # Data files
│   ├── personal.ts    # Personal information
│   ├── projects.ts    # Projects data
│   ├── skills.ts      # Skills data
│   └── experience.ts  # Experience data
├── utils/             # Utility functions
├── App.tsx            # Main app component
├── index.css          # Global styles
└── main.tsx           # Entry point
```

## 🚀 Getting Started

### Prerequisites

- Node.js 16+
- npm or yarn

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd portfolio
```

2. Install dependencies:

```bash
npm install
```

3. Start development server:

```bash
npm run dev
```

The application will open at `http://localhost:5173`

## 📝 Customization

### Update Personal Information

Edit `src/data/personal.ts` with your information:

- Name
- Title
- Email
- GitHub and LinkedIn URLs
- Location
- Education details

### Add/Edit Projects

Modify `src/data/projects.ts` to add your projects with:

- Project title and description
- Technologies used
- Features
- Links to GitHub and live demos
- Project images

### Update Skills

Edit `src/data/skills.ts` to list your skills by category with proficiency levels.

### Modify Experience

Update `src/data/experience.ts` with your education and work experience.

### Change Colors

Customize the color palette in `tailwind.config.ts`:

- Primary background: `#0B0F19`
- Secondary background: `#111827`
- Accent color: `#3B82F6`
- Text colors as needed

## 🎯 Build for Production

```bash
npm run build
```

This generates optimized production files in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## 📦 Deployment

The portfolio is ready to deploy to popular platforms:

### Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

### Netlify

1. Connect your GitHub repository
2. Build command: `npm run build`
3. Publish directory: `dist`

### GitHub Pages

Update `vite.config.ts` with your repository name, then:

```bash
npm run build
```

## 📱 Responsive Design

- **Mobile** (320px - 768px) - Single column layout
- **Tablet** (768px - 1024px) - Two column layout
- **Desktop** (1024px+) - Full multi-column layout

## ♿ Accessibility

- WCAG 2.1 compliant
- Keyboard navigation support
- Focus management
- Semantic HTML
- Color contrast ratios meet standards

## 📊 Performance

- **Lighthouse Score**: 95+ performance
- **Fast loading**: Optimized bundle size
- **SEO Ready**: Meta tags and structured data
- **Mobile Optimized**: Responsive and touch-friendly

## 🎬 Animation

Animations are powered by Framer Motion:

- Smooth page transitions
- Scroll-triggered animations
- Hover effects
- Interactive particle background

## 📄 License

This project is open source and available under the MIT License.

## 👤 About

Portfolio created for Nuraiym - a Software Engineer and AI Developer passionate about backend development, machine learning, and cloud computing.

## 📧 Contact

Have questions or want to collaborate? Reach out via the contact form or social links on the portfolio.

---

Built with ❤️ and code.
