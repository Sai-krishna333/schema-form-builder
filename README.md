# Schema-Driven Dynamic Form Builder

This project implements a schema-driven dynamic form engine using React, TypeScript, and Storybook.

## Features
- Schema-based form rendering
- Conditional field visibility
- Async field validation
- Autosave with resume (localStorage)
- Accessibility (keyboard + screen reader support)
- Storybook integration for isolated UI testing

## Tech Stack
- React
- TypeScript
- Vite
- Tailwind CSS
- Storybook

## Project Structure
src/
├─ form/
│ ├─ schema.ts
│ ├─ renderer.tsx
│ ├─ validator.ts
│ ├─ autosave.ts
├─ App.tsx
├─ main.tsx
## Run Locally

```bash
npm install
npm run dev
npx storybook dev -p 6006

