# RehmeenCV Workspace Rules

This file outlines the context, architecture, tech stack, and key configuration of the **RehmeenCV** project to ensure consistency and context persistence across development sessions.

## Project Context
- **Project Name:** RehmeenCV
- **Owner:** Rehmeen Mubarak (Software Engineering Student & Creative Technologist)
- **Email:** rehmeenmubarak@gmail.com
- **Phone:** (+92) 329 429 2300
- **Location:** Faisal Town, Lahore, Pakistan
- **LinkedIn:** [https://linkedin.com/in/rehmeen-mubarak](https://linkedin.com/in/rehmeen-mubarak)
- **Goal:** Personal CV/Portfolio website with subscription and suggestion features.

## Technology Stack
- **Framework:** React 19 + Vite 8
- **Database/Backend:** Firebase (Firestore) for storing subscribers and suggestions/comments.
- **Email Service:** EmailJS (`@emailjs/browser`) for sending email notifications on new subscribers and comments.
- **Styling:** Inline CSS / Vanilla CSS (`src/index.css`, `src/App.css`).

## Project Structure
- `src/main.jsx`: Application entry point.
- `src/App.jsx`: Core application component containing:
  - `cvData`: Hardcoded CV content (Education, Experience, Projects, Skills, Languages).
  - UI Components:
    - `Section` & `Entry`: Reusable structural components.
    - `SubscribeSection`: Handled via Firestore (`subscribers` collection) and EmailJS templates.
    - `CommentSection`: Handled via Firestore (`comments` collection) and EmailJS templates.
    - `App`: Main layout wrapping all sections with print-to-PDF support.

## Configurations
- **Firebase Configuration:**
  - Project ID: `rehmeen-cv`
  - Collections: `subscribers`, `comments`
- **EmailJS Configuration:**
  - Public Key: `WDEW137erHd16Ld2Z`
  - Service ID: `service_gjkbgdf`
  - Subscribe Template ID: `template_azubmev`
  - Comment Template ID: `template_pttprga`

## Development Guidelines
- Maintain existing styles and responsive margins.
- Do not overwrite credentials/configs without prior consent.
- Keep comments and feedback functions integrated correctly with Firebase and EmailJS.
