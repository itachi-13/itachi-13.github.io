# Portfolio

The source of [ameeribrahim.com](https://ameeribrahim.com), built with Vite, React and Tailwind CSS.

## Commands

```bash
npm install
npm run dev      # development server
npm run build    # production build in dist/
npm run preview  # serve the production build
npm run lint
```

## Structure

- `index.html` and `contact.html` are the two pages. Each has its own entry in `src/` and page component in `src/pages/`.
- `src/components/` holds the sections. Jobs, projects and testimonials are arrays at the top of `Experience.jsx`, `Projects.jsx` and `Testimonials.jsx`.
- `src/links.js` holds the email address, phone number and profile URLs.
- `src/index.css` holds the Tailwind theme: colors, fonts and breakpoints.
- `public/` is copied to `dist/` as is. It includes the CV.

## Deployment

Every push to `master` builds the site and publishes `dist/` through `.github/workflows/deploy.yml`. It can also be run by hand from the Actions tab.

This needs **Settings > Pages > Source** set to **GitHub Actions**. The custom domain is set on the same page; GitHub ignores `CNAME` files for sites published this way.
