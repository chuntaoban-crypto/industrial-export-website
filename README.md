# Industrial Export Company Website

A responsive English B2B company website starter for:
- Hydraulic Fittings
- PET Strapping
- HDPE Ground Protection Mats

The site is built with plain HTML, CSS and JavaScript. It is suitable for deployment on **Cloudflare Pages** for a commercial company website. GitHub is used to store and version-control the source code.

## 1. Before publishing: replace all placeholders

Open `config.js` and update:
- `companyName`: your registered English company name or chosen trading name.
- `email`: your real sales email.
- `whatsappNumber`: international number, digits only, e.g. `8613800000000`.
- `whatsappDisplay`: readable phone number.
- `formspreeEndpoint`: optional enquiry form endpoint.

Also search the project for `YOUR COMPANY` and replace any remaining placeholder text if needed. Update the page title and description in `index.html` with your final company name and accurate company details.

Do not publish unverified claims about certifications, factory capacity, years in business, test results or product performance.

## 2. Connect the enquiry form

The form has two modes:
- If `formspreeEndpoint` is blank and a real email is configured, submission opens the visitor's email application with the enquiry details (mailto fallback).
- For a web-based form submission, create a form at https://formspree.io/, verify your receiving email, copy the endpoint URL and paste it into `formspreeEndpoint` in `config.js`.

Test the form after deployment. A static website does not store enquiries by itself.

## 3. Upload to GitHub

1. Create or sign in to a GitHub account at https://github.com/.
2. Create a new **public** repository, e.g. `industrial-export-website`.
3. Upload all files and folders from this project (including `assets`, `index.html`, `styles.css`, `script.js`, `config.js` and `_headers`).
4. Commit the files to the `main` branch.

Keep `config.js` free of passwords, API secrets or private credentials. The website source is public.

## 4. Deploy on Cloudflare Pages

1. Create an account at https://dash.cloudflare.com/.
2. In the dashboard, open **Workers & Pages** (the label may vary slightly).
3. Choose **Create application** → **Pages** → **Connect to Git**.
4. Authorize GitHub and select your website repository.
5. Configure the build:
   - Production branch: `main`
   - Framework preset: `None`
   - Build command: leave blank
   - Build output directory: `/` or `.` (select the root directory option offered by the dashboard)
6. Start deployment.
7. Cloudflare will provide a temporary `*.pages.dev` address. Open it and check the desktop and mobile layouts.

Cloudflare's dashboard and plan limits can change. Check its current commercial-use terms and plan limits before launch.

## 5. Add a custom domain later

1. Register a domain such as `yourcompany.com` with a registrar.
2. In Cloudflare Pages, open your project → **Custom domains** → **Set up a custom domain**.
3. Enter your domain and follow the DNS instructions shown by Cloudflare.
4. Wait for DNS and HTTPS activation, then test both `yourcompany.com` and `www.yourcompany.com`.

You do not need to buy a domain before building or previewing the site.

## 6. Final launch checklist

- [ ] Replace company name, email and WhatsApp details.
- [ ] Replace generic product visuals with your own real product and factory photos.
- [ ] Verify product dimensions, materials, grades, standards and performance claims.
- [ ] Configure and test the enquiry form.
- [ ] Add a privacy policy appropriate to the markets you serve.
- [ ] Add real company address and legal business details where appropriate.
- [ ] Test all links and the website on mobile.
- [ ] Add Google Search Console and analytics only after reviewing their privacy implications.
- [ ] Set up a professional domain email address.

## Notes

This is a front-end website starter, not a complete e-commerce system. It does not include online payment, inventory, customer login, a database or a content management system. The sample brand and contact details are placeholders and must be replaced before publication.

My First Website Project

Products:
- Hydraulic Fittings
- PET Strapping
- HDPE Ground Protection Mats

Website management started with GitHub Desktop.
