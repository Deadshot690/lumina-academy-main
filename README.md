
# Elite Academy — Project Overview

Elite Academy is a modern, visually engaging website template designed for educational institutes, coaching centers, and academies. The project aims to provide a premium digital presence for institutions that want to showcase their courses, results, events, and team with a professional and interactive user experience.

## Purpose
This project was created to:
- Present an academy or coaching institute with a high-impact, modern web presence
- Highlight academic programs, achievements, and faculty
- Attract and engage students and parents with interactive animations and a clean UI
- Serve as a customizable starting point for similar educational websites

## Animation & Visual Effects
- **Animated Hero Section:** Features a custom LightRays WebGL effect for a dynamic, premium look
- **Smooth Navigation:** Animated navigation bar with gooey/particle effects
- **Scroll Reveal:** Text and sections animate into view as you scroll
- **Modern Buttons & Cards:** Subtle hover and focus animations throughout

## Tech Stack
- **React** — Component-based UI
- **Vite** — Lightning-fast development and build tool
- **TypeScript** — Type safety and modern JS features
- **Tailwind CSS** — Utility-first styling
- **shadcn-ui** — Modern, accessible UI components
- **GSAP** — Advanced animations
- **OGL** — WebGL rendering for custom hero effects

## Folder Structure

```
├── public/                # Static files (robots.txt, favicon, etc.)
├── src/
│   ├── assets/            # Images and static assets
│   ├── components/        # Reusable UI components
│   │   └── ui/            # UI primitives (buttons, dialogs, etc.)
│   ├── hooks/             # Custom React hooks
│   ├── lib/               # Utility functions
│   ├── pages/             # Page components (Home, About, Courses, etc.)
│   └── test/              # Test files and setup
├── index.html             # Main HTML entry
├── tailwind.config.ts     # Tailwind CSS config
├── vite.config.ts         # Vite config
├── package.json           # Project metadata and scripts
└── README.md              # Project documentation
```

## Customization
- Update content in `src/pages/` and `src/components/`
- Change theme/colors in `tailwind.config.ts` and `src/index.css`
- Replace images in `src/assets/`
- Adjust animations in `src/components/` as needed

## Getting Started

### Prerequisites
- Node.js (v18 or newer recommended)
- npm or bun

### Installation
1. Clone the repository:
   ```sh
   git clone https://github.com/Deadshot690/lumina-academy-main.git
   cd lumina-academy-main
   ```
2. Install dependencies:
   ```sh
   npm install
   # or
   bun install
   ```
3. Start the development server:
   ```sh
   npm run dev
   # or
   bun run dev
   ```
4. Open your browser at [http://localhost:8080](http://localhost:8080)

## Deployment
You can deploy this project to any static hosting provider (Vercel, Netlify, GitHub Pages, etc.).

## License
This project is open source and free to use for educational and non-commercial purposes.
