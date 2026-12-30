# Sameer Raj — Personal Portfolio

[![Live Demo](https://img.shields.io/badge/Live_Demo-Vercel-000000?style=flat&logo=vercel)](https://personal-portfolio-website-iota-five.vercel.app/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=flat&logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=flat&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

Source code for my personal portfolio website, showcasing my work, projects, technical skills, experience, and background in Artificial Intelligence and Data Science.

**Live Website:** [https://personal-portfolio-website-iota-five.vercel.app/](https://personal-portfolio-website-iota-five.vercel.app/)

## Preview

> **Screenshot placeholder:** Add a screenshot of the live portfolio (for example, `public/preview.png`) and link it here:
> `![Portfolio Preview](public/preview.png)`

## Features

- **Floating Navigation Bar:** Centered capsule navbar with active-section tracking and smooth anchor scrolling (`Home`, `Projects`, `Contact`).
- **Hero & Introduction:** Three-stage hero featuring a staggered intro reveal, CTA buttons (`Explore my work` and `View Resume`), centered Memoji visual anchor, animated orbital graphic, headline, and bio.
- **Professional Experience:** Highlighted internship card (`SmartScore`) with role details and skill tags.
- **Featured Projects:** Alternating project showcase cards with overlapping glass descriptions, tech stack tags, custom visual logos, and GitHub repository links.
- **Technical Skills Showcase:** Six categorized glass cards covering programming languages, AI/ML, Generative AI & NLP, data science & big data, databases/analytics, and backend/development tools.
- **Animations & Interactions:** Scroll-linked, reversible Framer Motion transitions, reduced-motion support, and a pointer-tracking radial cursor spotlight (disabled on touch devices).
- **Contact & Resume Download:** Direct links to GitHub, LinkedIn, and email, plus one-click local PDF resume download from both the hero and contact sections.

## Technologies Used

- **React 19** (`^19.1.0`) — UI components and state
- **Vite 6** (`^6.3.5`) — Development server and production bundler
- **Tailwind CSS v4** (`^4.1.10`, via `@tailwindcss/vite`) — Utility-first styling and theme tokens
- **Framer Motion** (`^12.23.0`) — Scroll-linked and entrance animations
- **Lucide React** (`^0.511.0`) — UI icons

## Project Structure

```text
├── index.html                        # Entry HTML, fonts, favicon, and SEO metadata
├── package.json                      # Dependencies and npm scripts
├── vite.config.js                    # Vite and Tailwind v4 configuration
├── public/
│   ├── favicon.png                   # Site icon
│   ├── Sameer_Raj_Resume.pdf         # Downloadable resume PDF
│   ├── robots.txt                    # Search engine crawling rules
│   ├── sitemap.xml                   # Site URL map
│   └── assets/                       # Memoji, hero SVGs, and project logo images
└── src/
    ├── main.jsx                      # React root mount
    ├── App.jsx                       # Top-level layout and MotionConfig wrapper
    ├── index.css                     # Theme variables, glass utilities, and keyframes
    ├── data/
    │   └── portfolioData.js          # Centralized portfolio copy, links, and structured data
    └── components/
        ├── Navbar.jsx                # Floating capsule navigation bar
        ├── Hero.jsx                  # Three-stage hero and introduction
        ├── WorkExperience.jsx        # Work experience section
        ├── Projects.jsx              # Featured projects showcase
        ├── Skills.jsx                # Categorized technical skills section
        ├── Contact.jsx               # Contact card, social links, and resume download
        └── CursorSpotlight.jsx       # GPU-accelerated cursor spotlight overlay
```

## Getting Started

### Prerequisites

- **Node.js** (v18 or later recommended)
- **npm** (included with Node.js)

### Run Locally

```bash
# 1. Clone the repository
git clone https://github.com/sameeeeer007/Personal-Portfolio-Website.git

# 2. Navigate into the project directory
cd Personal-Portfolio-Website

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
```

Open the local URL shown in your terminal (typically `http://localhost:5173/`).

### Build & Preview

```bash
# Create a production build in dist/
npm run build

# Preview the production build locally
npm run preview
```

## Deployment

This project is deployed on **Vercel**: [https://personal-portfolio-website-iota-five.vercel.app/](https://personal-portfolio-website-iota-five.vercel.app/)

To deploy your own copy, import the GitHub repository in Vercel and keep the default Vite settings (`npm run build` as the build command and `dist` as the output directory). No environment variables are required.

## Content Management

All editable portfolio content — including navigation links, hero text, experience details, project descriptions, tech tags, repository links, skill categories, and contact information — is centralized in:

```text
src/data/portfolioData.js
```

Updating this file lets you change website content without modifying any layout or animation components. To update the downloadable resume, replace `public/Sameer_Raj_Resume.pdf`.

## Contact

- **GitHub:** [https://github.com/sameeeeer007](https://github.com/sameeeeer007)
- **LinkedIn:** [https://www.linkedin.com/in/sameer-raj-753967286/](https://www.linkedin.com/in/sameer-raj-753967286/)
- **Email:** [sameerraj5005@gmail.com](mailto:sameerraj5005@gmail.com)
