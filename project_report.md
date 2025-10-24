# Project Report: Personal Portfolio — Soham Choudhury

Date: October 24, 2025
Author: Soham Choudhury
Repository: Personal_Portfolio (Owner: Sohamch09)

---

## 1. Project Title

Personal Portfolio — Responsive front-end portfolio site showcasing projects, experience, certificates, and contact information.

## 2. Abstract

This project is a personal portfolio website that presents my (Soham Choudhury) web development projects, skills, experience, and contact details. The site is designed to be responsive and performant on both desktop and mobile platforms, with a focus on modern UI/UX and fast load times. It includes interactive features such as animated particles (desktop), smooth section navigation, project cards, and downloadable resume.

## 3. Objectives

- Create a professional portfolio to showcase projects and experience.
- Use modern web technologies and responsive design principles.
- Ensure strong performance on mobile and desktop (particles disabled on mobile, optimized scripts).
- Provide clear contact and downloadable resume for recruiters.

## 4. Scope and Features

- Home section with hero message and links to LinkedIn/GitHub.
- About section with profile image and downloadable CV.
- Projects section showcasing multiple projects (Interview-AI, Neuronix-AI, Recommendation System, Netflix UI Clone, TIGRANZ, Mini Projects) with descriptions, tags, and links to demos/GitHub.
- Certificates section listing relevant courses and credentials.
- Tech Stack section listing technologies used.
- Experience section with internship and job details, responsibilities, and supporting documents.
- Contact section with email, LinkedIn, and GitHub links.
- Performance optimizations (particles disabled on mobile, optimized canvas and scripts).

## 5. Technologies Used

- HTML5
- CSS3 (custom styles, responsive layout)
- JavaScript (vanilla ES6+)
- External: Font Awesome, Google Fonts
- Hosting: Netlify (as used)
- Tools: Git/GitHub for version control

## 6. Implementation Details

- Project files (root):
  - `index.html` — main single-page layout broken into sections.
  - `style.css` — styling and responsive breakpoints (large, tablet, mobile).
  - `script2.js` — navigation, smooth transitions, particle system, optimized animations, and form handling.
  - `performance-test.html` — small test file used for quick performance checks and validations.
  - `assests/` — images, resume PDF, and screenshots used in the site.

- Navigation is implemented by showing/hiding section containers and animating cards when a section becomes active. The header background changes on scroll for readability.

- Particle canvas (`particle-canvas`) is initialized in `script2.js` only on desktop (window width &gt; 768px). The animation uses optimized draw loops and multiple particle types for visual depth.

- Mobile optimizations:
  - Particle canvas hidden on small viewports to avoid unnecessary CPU/GPU usage.
  - Reduced animations and faster transition durations for mobile device responsiveness.

## 7. File Structure

Root folder (key files):

- `index.html` — main page
- `style.css` — stylesheet
- `script2.js` — JavaScript
- `performance-test.html` — performance checks
- `project_report.md` — this report
- `README.md` — submission summary (in repository root)
- `assests/` — contains images and `Soham_Resume_3 UPDATED.pdf`

Sample `assests/` contents (relevant files included):
- `logo.png` — site favicon/logo
- `mypic.jpg` — profile image
- `Soham_Resume_3 UPDATED.pdf` — downloadable CV
- Project screenshots: `Screenshot 2025-08-12 222936.png`, `Recmm_Sys.PNG`, `Tigranz.png`, `marquee-agentforce-ai-chatbot.webp`, `original-c7690064e38e06c2023a3434b7f2923e.webp`, `mini-project-copy_orig.jpg`

## 8. How to Run / Host Locally

1. Ensure you have a simple static file server or open `index.html` directly in a modern browser.
2. Recommended (for development): Use VS Code Live Server extension or run a simple static server (e.g., Python) to test CORS and loading behavior.

Notes:
- The site is static and does not require a backend to present the content shown.
- If you use Live Server or a static host (Vercel/Netlify/Hostinger), deploy by pointing to the project root.

## 9. Testing and Performance

- A small in-repo test file `performance-test.html` runs quick checks:
  - Verifies `particle-canvas` behavior on mobile vs desktop.
  - Checks script loading and presence of `script2.js`.
  - Measures page load timing via the Navigation Timing API.

- Key performance decisions:
  - Particle effects are skipped on mobile (window width <= 768px) to prevent jank.
  - Animations and transitions are shortened on mobile using media queries.
  - Scripts are optimized for minimal reflow and use requestAnimationFrame loops.

## 10. Challenges & Solutions

- Challenge: Maintaining good visual animations without harming mobile performance.
  - Solution: Disable heavy canvas animations on mobile, reduce animation durations and use efficient draw/update loops.

- Challenge: Ensuring readable header on top of complex backgrounds.
  - Solution: Add header.scrolled with semi-opaque backdrop and blur to improve contrast on scroll.

## 11. Future Work / Enhancements

- Add language/locale support and accessibility improvements (ARIA attributes, keyboard navigation tests).
- Convert the site to a JAMstack deployment with Next.js for SSG (faster first paint and SEO improvements).
- Add unit/integration tests for interactive components and CI checks.
- Add server-side resume download analytics (if needed) and contact form backend.

## 12. Screenshots (for submission)

Please include the following screenshots when you prepare the final PDF submission (images are located in `assests/`):

- `assests/Screenshot 2025-08-12 222936.png` — Interview-AI project screenshot
- `assests/marquee-agentforce-ai-chatbot.webp` — Neuronix-AI screenshot
- `assests/Recmm_Sys.PNG` — Recommendation System screenshot
- `assests/original-c7690064e38e06c2023a3434b7f2923e.webp` — Netflix UI Clone screenshot
- `assests/Tigranz.png` — TIGRANZ screenshot
- `assests/mini-project-copy_orig.jpg` — Mini projects screenshot

Tip: For the final PDF submission, use high-resolution screenshots (desktop and mobile views) and crop to highlight features.

## 13. References

- Fonts: Google Fonts (Poppins, Playfair Display)
- Icons: Font Awesome
- Sample live demo links included in project cards (e.g., Interview-AI live demo)


End of report.
