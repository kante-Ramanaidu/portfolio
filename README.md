# Kante Ramanaidu | Cyberpunk Developer Portfolio
 
A **cyberpunk-themed developer portfolio** built with React and Vite. It showcases my skills, projects, experience, education, and ongoing learning journey through a futuristic, animated UI.
 
**Live Demo:** https://portfolio-beta-lovat-74.vercel.app/
 
---
 
## Features
 
- Cyberpunk UI with smooth animations and a custom neon theme
- Matrix rain background effect
- Custom cyber cursor
- Hero section with introduction
- Skills and project showcase
- Experience, education, and achievements sections
- Activity ticker showing DSA and learning progress
- Contact footer with external profile links (LeetCode, GFG)
- Fully responsive layout
 
---
 
## Tech Stack
 
| Area            | Technology                    |
| --------------- | ----------------------------- |
| Framework       | React                         |
| Build tool      | Vite                          |
| Styling         | Custom CSS (cyberpunk theme)  |
| Deployment      | Vercel                        |
| Version control | Git and GitHub                |
 
---
 
## Project Structure
 
```
portfolio/
├── public/                 # Static assets
├── src/
│   ├── App.jsx             # Root component, assembles all sections
│   ├── main.jsx            # React entry point
│   ├── App.css             # Component and layout styles
│   ├── index.css           # Global styles and theme variables
│   ├── Navbar.jsx          # Top navigation
│   ├── Hero.jsx            # Intro / landing section
│   ├── Skills.jsx          # Skills showcase
│   ├── Projects.jsx        # Project cards
│   ├── Sections.jsx        # Experience, Education, Achievements
│   ├── ActivityTicker.jsx  # DSA and learning progress ticker
│   ├── ContactFooter.jsx   # Contact links and footer
│   ├── MatrixRain.jsx      # Matrix rain canvas effect
│   └── CyberCursor.jsx     # Custom cursor effect
├── index.html
├── package.json
└── vite.config.js
```
 
---
 
## Getting Started
 
### Prerequisites
 
- **Node.js 20.19+ or 22.12+** (required by the current Vite version)
- npm (comes with Node.js)
 
Check your version with `node -v`.
 
### 1. Clone the repository
 
```bash
git clone https://github.com/kante-Ramanaidu/portfolio.git
cd portfolio
```
 
### 2. Install dependencies
 
```bash
npm install
```
 
### 3. Run locally
 
```bash
npm run dev
```
 
Open the URL shown in the terminal (usually http://localhost:5173).
 
### 4. Build for production
 
```bash
npm run build
```
 
The output is generated in the `dist/` folder. To preview the production build locally:
 
```bash
npm run preview
```
 
---
 
## Deployment (Vercel)
 
This project deploys automatically to Vercel on every push to `main`.
 
Recommended settings:
 
- **Framework Preset:** Vite
- **Install Command:** `npm install`
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Root Directory:** the folder containing `package.json`
 

 
---
 
## Contributing
 
This is a personal project, but suggestions are welcome. 
 
---
 
## License
 
This project is open for learning and inspiration. 
 
