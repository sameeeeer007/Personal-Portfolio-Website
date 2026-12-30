# Sameer Raj — Personal Portfolio Website

Personal portfolio website for **Sameer Raj**, B.Tech in Data Science & Engineering at Manipal Institute of Technology (MIT), Manipal — showcasing projects and experience across Artificial Intelligence, Generative AI, Machine Learning, Computer Vision, and Data Science.

## Features

- **Floating Glassmorphic Navigation Bar:** Centered capsule navbar with active-section tracking and smooth anchor scrolling (`Home`, `Projects`, `Contact`).
- **3-Part Hero Section:** Staggered blur-to-focus reveal for the intro and CTAs (`Explore my work` and `View Resume`), centered Memoji anchor with curved arrow, and an animated orbital nucleus graphic.
- **Scroll-Linked Animations:** Reversible, GPU-friendly Framer Motion choreography (`useScroll` + `useTransform`) across sections, respecting `prefers-reduced-motion`.
- **Global Cursor Spotlight:** Soft radial purple light source driven by GPU-composited `translate3d` (disabled automatically on touch devices and reduced-motion preferences).
- **Work Experience:** Focused **SmartScore** (`AI Data Annotation Intern`) showcase card.
- **Featured Projects:** Three alternating project showcases with overlapping glass description cards, tech stacks, custom logos, and GitHub links:
  - **Apex Intelligence** — RAG-based knowledge & compliance auditing agent
  - **Trading Decision Classification & Stock Price Forecasting**
  - **Facial Emotion-Based Music Recommendation**
- **Categorized Skills:** Six glossy category cards covering Programming Languages, AI & ML, Generative AI & NLP, Data Science & Big Data, Databases/Analytics/Visualization, and Backend & Development Tools.
- **Contact & Résumé Download:** Direct links to GitHub, LinkedIn, email, and one-click local PDF résumé download (`public/Sameer_Raj_Resume.pdf`).

## Tech Stack

- **Framework:** React 19 (JavaScript / `.jsx`)
- **Build Tool:** Vite 6
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Animations:** Framer Motion 12
- **Icons:** Lucide React
- **Fonts:** `Preahvihear`, `Plus Jakarta Sans`, `Poppins` (Google Fonts)
- **Deployment Target:** Vercel

## Local Development

```bash
# Install dependencies
npm install

# Start the local dev server (default: http://localhost:5173/)
npm run dev

# Build for production
npm run build

# Preview the production build locally
npm run preview
```

## Updating Portfolio Content

All personal details, experience, project descriptions, tags, links, skills, and contact info are centralized in:

```text
src/data/portfolioData.js
```

To replace the résumé PDF, overwrite `public/Sameer_Raj_Resume.pdf`.

## Project Structure

```text
├── index.html                  # Document title, SEO meta tags, favicon, Google Fonts
├── package.json
├── vite.config.js
├── public/
│   ├── favicon.png
│   ├── Sameer_Raj_Resume.pdf
│   └── assets/                 # Memoji, hero SVGs, and project logo assets
└── src/
    ├── main.jsx
    ├── index.css               # Theme tokens, glassmorphism utilities, keyframes
    ├── App.jsx
    ├── data/
    │   └── portfolioData.js    # Centralized portfolio data
    └── components/
        ├── Navbar.jsx
        ├── Hero.jsx
        ├── WorkExperience.jsx
        ├── Projects.jsx
        ├── Skills.jsx
        ├── Contact.jsx
        └── CursorSpotlight.jsx
```

## Deployment (Vercel)

- **Framework Preset:** Vite
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Environment Variables:** None required
