# Prabhat Maurya — Premium 3D Portfolio

A React + Vite portfolio with an animated hero, hinged 3D door navigation, project showcase, skills, journey, social links and a downloadable profile PDF.

## Included
- Responsive desktop and mobile layout
- CSS 3D door panels (hover to swing open; click to navigate)
- Framer Motion entrance, floating and hover animations
- Prabhat's supplied portrait
- Projects: UPPAY, NearNow, VoteNow, DocuMind AI, Student Management / AWS S3
- GitHub and LinkedIn links
- Downloadable profile PDF
- SEO metadata and favicon
- Cloudflare Workers static-assets configuration (`wrangler.jsonc`)

## Deploy to the existing Cloudflare Worker
Upload/replace all files from this folder directly into the repository root (not inside an extra nested folder), commit the changes, then let the connected Cloudflare build run. All project files and assets are at the same root level to make GitHub browser upload simpler.

Build command: `npm run build`
Deploy command: `npx wrangler deploy`
Root directory: `/`

`wrangler.jsonc` points the Worker static assets binding at `./dist`.

## Run locally
`npm install`
`npm run dev`

## Notes
- No email address or phone number was supplied, so the contact actions point to the user's LinkedIn and GitHub profiles instead of inventing contact details.
- NearNow and VoteNow are presented as project demos available on request; no public demo URLs were supplied.
- UPPAY's payment flow is accurately described as currently in test mode.
