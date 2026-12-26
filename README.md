# Sandeep Reddy Yaramala — Portfolio

Personal portfolio built with React and Create React App, showcasing software engineering, full-stack, data engineering, and applied AI/ML work.

**Live website:** https://sandeepreddy0485.github.io/personal-portfolio/

## Portfolio sections

- Hero with animated role highlights and resume download
- About, education, and quick stats
- What I Do and categorized technical skills
- Internship experience
- Featured and other certifications
- Featured projects, including CivicFix AI, EdgeShield AI, CropSense, and DevGuard
- Achievements and contact information

The site uses the existing profile image, downloadable resume, certificate PDFs, responsive navigation, and scroll animations. The contact form opens an email draft in the visitor's default mail application; it does not submit to a server.

## Tech stack

- React 19 with Create React App (`react-scripts`)
- React Icons
- Typewriter Effect
- AOS (Animate On Scroll)
- GitHub Pages deployment with `gh-pages`

## Run locally

Requirements: Node.js and npm.

```bash
npm ci
npm start
```

The development server starts at http://localhost:3000. If that port is in use, choose another port before starting:

```powershell
$env:PORT=3001
npm start
```

## Test and build

Run the test suite once:

```bash
npm test -- --watchAll=false
```

Create an optimized production build:

```bash
npm run build
```

The generated site is written to `build/`.

## Deploy to GitHub Pages

The `homepage` field in `package.json` sets the project base path to `/personal-portfolio/`. The `deploy` script builds the app and publishes `build/` to the `gh-pages` branch.

```bash
npm run deploy
```

The live site is hosted at https://sandeepreddy0485.github.io/personal-portfolio/.

## Repository layout

```text
public/
  certificates/    Downloadable certification PDFs
  main_resume.pdf  Resume linked in the navigation and hero
  resume.pdf       Resume copy
  index.html       Page metadata and app entry point
src/
  App.js           Page sections, project data, navigation, and interactions
  App.css          Theme, layout, responsive rules, and animations
  App.test.js      Portfolio rendering and navigation tests
  index.js         React application entry point
  profile.jpg      Portfolio profile image
```
