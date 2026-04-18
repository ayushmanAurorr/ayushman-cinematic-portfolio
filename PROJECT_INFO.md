# ReelDreams - Filmmaker Portfolio Website

A fully functional, psychedelic 80s/90s grunge-inspired portfolio website for filmmakers and cinematographers.

## 🎬 Features

### Pages
- **Home** - Cinematic hero section with parallax effects and featured projects
- **Work** - Filterable project gallery with category sorting
- **Project Detail** - Individual project pages with credits, stills gallery, and navigation
- **About** - Biography, skills, tools, clients, and awards
- **Contact** - Contact form, social links, and availability status
- **404** - Custom not found page

### Design Elements
- **Psychedelic Grunge Aesthetic** - Vintage vinyl cover art vibes with matte pastel tones
- **Film Grain Textures** - Animated noise overlay for authentic analog feel
- **Retro Typography** - Bold, distorted, experimental fonts (Bebas Neue, Oswald, Space Grotesk)
- **Vinyl Card Components** - Unique card design with hover effects
- **Custom Cursor** - Interactive cursor with blend modes (desktop only)

### Interactions
- **Smooth Page Transitions** - Using Motion (Framer Motion)
- **Parallax Scrolling** - On hero section
- **Hover Animations** - Scale, fade, and grain flicker effects
- **Micro-interactions** - Button states, form feedback
- **Responsive Design** - Mobile-first approach

## 🎨 Color Palette

```css
--grunge-cream: #F4E8D8     /* Warm cream background */
--grunge-rust: #C14F3A      /* Primary accent - rust red */
--grunge-mustard: #E0A458   /* Secondary accent - mustard yellow */
--grunge-sage: #9CAF88      /* Muted green */
--grunge-powder: #A4B5C4    /* Powder blue */
--grunge-plum: #8B5D79      /* Deep plum */
--grunge-teal: #5C8A8A      /* Vintage teal */
--grunge-charcoal: #2A2A2A  /* Dark charcoal */
--grunge-off-black: #1A1A1A /* Near black */
```

## 🔧 Tech Stack

- **React** - UI framework
- **TypeScript** - Type safety
- **React Router** - Multi-page navigation
- **Motion (Framer Motion)** - Animations and transitions
- **Tailwind CSS v4** - Styling
- **Lucide React** - Icons
- **Unsplash** - Stock imagery

## 📁 Project Structure

```
/src/app
  /components
    - Navbar.tsx           # Navigation bar
    - Footer.tsx           # Footer with social links
    - RootLayout.tsx       # Main layout wrapper
    - ProjectCard.tsx      # Reusable project card
    - CustomCursor.tsx     # Custom cursor effect
    - ScrollToTop.tsx      # Scroll restoration
    - LoadingSpinner.tsx   # Loading state
  /pages
    - HomePage.tsx         # Landing page
    - WorkPage.tsx         # Projects gallery
    - ProjectDetailPage.tsx # Individual project
    - AboutPage.tsx        # About section
    - ContactPage.tsx      # Contact form
    - NotFoundPage.tsx     # 404 page
  - routes.tsx            # Router configuration
  - App.tsx              # App entry point

/src/styles
  - grunge-theme.css      # Custom grunge aesthetics
  - fonts.css            # Typography imports
  - theme.css            # Design tokens
  - index.css            # Main CSS entry
```

## 🎯 Key Components

### Film Grain Effect
```tsx
<div className="film-grain grain-animate">
  {/* Adds animated film texture overlay */}
</div>
```

### Vinyl Card Style
```tsx
<div className="vinyl-card">
  {/* Creates retro vinyl record aesthetic */}
</div>
```

### Grunge Button
```tsx
<button className="btn-grunge bg-[#C14F3A] text-[#F4E8D8]">
  {/* Retro button with hover effects */}
</button>
```

### Text Effects
```tsx
<h1 className="text-grunge">    {/* Drop shadow text */}
<h2 className="text-distorted"> {/* Bold distorted text */}
```

## 🎥 Customization Guide

### Adding New Projects
Edit `/src/app/pages/WorkPage.tsx` and add to the `projects` array:
```tsx
{
  id: "project-slug",
  title: "Project Name",
  category: "Music Videos", // or other category
  year: "2025",
  image: "image-url",
  color: "#C14F3A", // accent color for card
}
```

### Changing Colors
Modify `/src/styles/grunge-theme.css` CSS variables in the `:root` selector.

### Adding New Pages
1. Create component in `/src/app/pages/`
2. Add route in `/src/app/routes.tsx`
3. Add navigation link in `Navbar.tsx` and `Footer.tsx`

### Replacing Images
Use the `ImageWithFallback` component for new images:
```tsx
import { ImageWithFallback } from "./components/figma/ImageWithFallback";

<ImageWithFallback src="your-image-url" alt="description" />
```

## 🚀 Content Editing Tips

All text, images, and project data can be easily edited:
- **Project names** - Update in project arrays
- **Bio text** - Edit in AboutPage.tsx
- **Contact info** - Modify contactInfo array in ContactPage.tsx
- **Social links** - Change in Footer.tsx and ContactPage.tsx
- **Skills/Tools** - Update arrays in AboutPage.tsx

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🎨 Design Philosophy

This portfolio blends:
- **A24 Film Branding** - Minimalist yet striking
- **Retro Album Covers** - Bold typography and layouts
- **Apple-level Polish** - Smooth interactions and attention to detail
- **Underground Grunge** - Raw, textured, authentic

## 🔥 Performance Features

- Lazy loading images
- Optimized animations
- Scroll restoration
- Smooth page transitions
- Responsive images

---

**Built with Figma Make** - A production-ready filmmaker portfolio website.
