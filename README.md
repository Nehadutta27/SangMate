# SangMate

React + Vite frontend project prepared from the original JSX file.

## Run locally

```bash
npm install
npm run dev
npm run build
```

## Deploy to Vercel

1. Extract this ZIP. Upload **all files and folders inside `sangmate/`** to the root of a GitHub repository (not the ZIP itself).
2. In Vercel, Add New > Project > Import the GitHub repository.
3. Framework: Vite. Build command: `npm run build`. Output directory: `dist`. Deploy.

## Important before public launch

This is a **frontend demonstration**. Login/signup, bookings, payments, membership selection and rewards are not backed by a server. Do not present them as functional transactions. Testimonials use example text and sample portraits; replace them with permission-based genuine reviews. The India map fetches GeoJSON from an external GitHub URL if `public/india-states.geojson` is not present; it requires internet access and can fail if the remote file changes. Add a locally licensed GeoJSON file at `public/india-states.geojson` for reliability. Social links and legal pages need real content.
