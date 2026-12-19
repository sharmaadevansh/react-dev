# Devansh Sharma — Minimal React Project Holder

Clean React portfolio showcasing topic-wise mini-projects built during **INT252**, ready for **Vercel** deployment. All practice code and study notes live inside `learning/` and `notes/`.

## Structure

```text
react-dev/
├── src/
│   ├── components/
│   │   ├── Header.jsx         # Minimal header + dark mode toggle
│   │   ├── ProjectCard.jsx    # Reusable card component
│   │   └── ProjectGrid.jsx    # Unit filter + project cards grid
│   ├── data/projects.js       # Project cards metadata
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── learning/                  # Untouched practice projects
│   ├── 01-js-toolkit/
│   ├── 02-components/
│   ├── 03-props/
│   ├── 04-jsx-styling/
│   ├── 05-bg-changer/
│   ├── 06-password-generator/
│   └── 07-routing-and-query/
├── notes/                     # Study notes in files
│   ├── react-basics.txt
│   └── unit-3-hooks-and-state.md
├── eslint.config.js
└── vercel.json
```

## Scripts

```bash
npm run dev       # Start local dev server
npm run lint      # Check React & Hooks ESLint rules
npm run build     # Production build for Vercel (dist/)
npm run devtools  # Launch React Developer Tools
```
