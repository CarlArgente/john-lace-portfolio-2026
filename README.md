# John Lace Portfolio Website

A modern, cyberpunk-themed portfolio website built with React, TypeScript, and Tailwind CSS featuring:

## ✨ Features

- **Cyberpunk Design System**: Dark theme with neon accents (green, magenta, cyan), glitch effects, and chromatic aberration
- **Responsive Layout**: Fully mobile-friendly with adaptive navigation
- **Smooth Scrolling**: Navigation between sections with smooth scroll animations
- **Modern Stack**: React 18 + TypeScript + Vite + Tailwind CSS
- **Performance Optimized**: Code splitting, lazy loading, and optimized assets

## 📋 Sections

- **Hero Section**: Eye-catching introduction with animated effects
- **Featured Projects**: Showcase of portfolio projects with links
- **About Me**: Professional background and tech stack
- **Education**: Academic credentials and certifications
- **Testimonials**: Client and colleague feedback
- **Social Links**: Multiple social media platforms and contact methods
- **Contact Form**: Direct messaging with validation

## 🚀 Tech Stack

- **Frontend**: React 18, TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS, Custom CSS animations
- **UI Components**: Lucide React icons
- **Scrolling**: React Scroll
- **Fonts**: Orbitron (headings), JetBrains Mono (body)

## 🛠️ Installation & Setup

### Prerequisites
- Node.js 18+ and npm/yarn

### Install Dependencies
```bash
npm install
```

### Development Server
```bash
npm run dev
```
The site will open automatically at `http://localhost:3000`

### Build for Production
```bash
npm run build
```

### Preview Build
```bash
npm run preview
```

## 📁 Project Structure

```
src/
├── components/
│   ├── Hero.tsx              # Hero section with intro
│   ├── Projects.tsx          # Featured projects showcase
│   ├── About.tsx             # About me section with skills
│   ├── Education.tsx         # Education and certifications
│   ├── Testimonials.tsx      # Client testimonials
│   ├── SocialLinks.tsx       # Social media links
│   ├── Contact.tsx           # Contact form
│   ├── Navigation.tsx        # Main navigation bar
│   ├── Footer.tsx            # Footer
│   └── index.ts              # Component exports
├── styles/
│   └── globals.css           # Global styles and animations
├── App.tsx                   # Main app component
└── main.tsx                  # Entry point
```

## 🎨 Customization

### Update Personal Information
Edit the data in each component:
- **projects**: Update projects array in `Projects.tsx`
- **education**: Update education array in `Education.tsx`
- **testimonials**: Update testimonials array in `Testimonials.tsx`
- **social links**: Update socialLinks array in `SocialLinks.tsx`

### Modify Colors
Edit design tokens in `tailwind.config.ts`:
```typescript
colors: {
  accent: '#00ff88',      // Primary neon green
  'accent-secondary': '#ff00ff',  // Magenta
  'accent-tertiary': '#00d4ff',   // Cyan
}
```

### Change Fonts
Update font families in `tailwind.config.ts` or replace in `index.html`

## 🔧 Environment Variables

Create a `.env` file for:
```
VITE_CONTACT_EMAIL=your-email@example.com
```

## 📦 Dependencies

- **react**: UI library
- **react-dom**: React DOM renderer
- **typescript**: Type safety
- **vite**: Build tool
- **tailwindcss**: Utility-first CSS
- **lucide-react**: Icon library
- **react-scroll**: Smooth scrolling
- **@radix-ui**: Headless UI components

## 🚀 Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Netlify
Connect your GitHub repository and Netlify will auto-deploy on push

### GitHub Pages
```bash
npm run build
# Deploy the 'dist' folder
```

## 📝 Customization Tips

1. **Hero Section**: Update the main heading and subtitle
2. **Projects**: Replace with your actual projects and add real URLs
3. **About**: Customize the bio and tech stack
4. **Education**: Update with your credentials
5. **Testimonials**: Add real testimonials or remove the section
6. **Social Links**: Update all URLs to your profiles

## 🎯 Performance Tips

- Images are lazy-loaded
- CSS is scoped and optimized
- JavaScript is code-split for faster loading
- Production build is minified and optimized

## 📞 Contact

For questions or customizations, reach out via:
- Email: [email protected]
- LinkedIn: linkedin.com/in/johnlace
- GitHub: github.com/johnlace

## 📄 License

This project is open source and available under the MIT License.

---

Built with ❤️ using React, TypeScript, and a passion for great design.
