# CCPO Portal — Personal Portfolio Demo

A responsive personal portfolio website designed as an interview showcase. It presents professional values, transferable strengths, learning goals, and sample project work in a clean, accessible layout.

## View the website

- Open `index.html` in a browser, or enable GitHub Pages to publish it as a live site.
- Repository: https://github.com/Johnsmithdev-lab/CCPO-portal

## Important note

This is an independent personal portfolio/demo project. It is **not** an official Punjab Police or CCPO Lahore website, recruitment portal, verification system, or endorsement.

## Personalize before sharing

Replace generic details with your own verified information:
- Add your name and a short professional introduction.
- Include real skills, experience, certificates, and achievements only.
- Add a professional email or other contact details you are comfortable sharing publicly.
- Remove any placeholder sections that do not apply.

## Built with

HTML and CSS. Responsive layout, no external dependencies.


## Secure candidate login (Cloudflare Pages)

This project now includes Cloudflare Pages Functions for server-side login and a protected `/portfolio` route. **GitHub Pages does not execute these backend functions**, so deploy this repository to Cloudflare Pages to use the secure login. Do not enable GitHub Pages as the live private portfolio host.

### Deploy
1. Import this GitHub repository into Cloudflare Pages and use the standard static build (no build command; output directory `/`). Ensure Pages Functions are enabled by keeping the `functions/` directory at the repository root.
2. In Cloudflare Pages → Settings → Variables and Secrets, add these as encrypted secrets (not in code or Git):
   - `LOGIN_USERNAME`: your chosen login username
   - `LOGIN_PASSWORD`: your chosen strong password
   - `SESSION_SECRET`: a long random secret (at least 32 random bytes)
3. Redeploy. Visit the site root; successful login sets a signed, HttpOnly, Secure, SameSite session cookie. The protected portfolio is served at `/portfolio` and expires after 8 hours. Logout clears the cookie.

The login credentials are not stored in this repository. The login route compares against server-side environment secrets. This is a private personal portfolio demo—not an official police/CCPO service, recruitment portal, or identity verification system. Avoid adding CNIC, DOB, or other sensitive personal records to public repository files. For production-grade access, add rate limiting and consider a managed identity provider.
