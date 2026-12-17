# Yashwanth Portfolio

Personal portfolio built with React, TypeScript, Vite, TanStack Router, and Tailwind CSS.

## Project structure

- `src/components/portfolio/` - Portfolio sections and browser-only UI behavior
- `src/components/ui/` - Shared reusable interface components
- `src/lib/resume.ts` - Profile, skills, projects, experience, education, and achievements
- `src/routes/` - Application routes
- `src/test/` - Vitest and Testing Library coverage
- `public/` - Downloadable resume, certificates, logo, and browser assets
- `.github/workflows/` - Deployment automation

Update portfolio content in `src/lib/resume.ts` instead of editing individual sections. The application
reads those values automatically.

## Development

```bash
npm install
npm run dev
```

## Validation

```bash
npm test
npm run build
```

## Deployment

The project uses the GitHub Actions workflow in `.github/workflows/deploy.yml`.
