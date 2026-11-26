# LACI – Lagos Aged-Care Institute (Holding Website)

Public holding website for **LACI – Lagos Aged-Care Institute** (Legal Entity: **LACI Academy Limited**, Company Registration No. 9864497, Nigeria).

---

## 1. Quick Start

### Prerequisites
- Node.js (v18+ recommended)
- npm or yarn

### Installation & Development
```bash
# Install dependencies
npm install

# Start local development server (http://localhost:3000)
npm run dev

# Run strict TypeScript build & Vite bundle
npm run build

# Preview production build locally
npm run preview

# Run ESLint validation
npm run lint

# Format code with Prettier
npm run format
```

---

## 2. Architecture & Directory Structure

```
├── docs/
│   ├── content-pack.md             # Verbatim source of truth copy & guidelines
│   └── assets/                     # Master raw assets (logo, placeholder photos)
├── public/
│   ├── assets/                     # Optimized static image assets
│   ├── favicon.svg                 # Heart badge favicon
│   ├── robots.txt                  # Search crawler directives
│   └── sitemap.xml                 # XML sitemap for holding routes
├── src/
│   ├── components/
│   │   ├── contact/                # ContactForm (Zod validated) & ContactDetailsTable
│   │   ├── layout/                 # Header, Footer, MobileNavDrawer, SkipLink
│   │   └── ui/                     # Reusable Button, Card, SectionHeading, PillarStrip, etc.
│   ├── content/                    # All copy is typed here — zero hardcoded JSX copy
│   │   ├── about.ts
│   │   ├── approach.ts
│   │   ├── contact.ts
│   │   ├── home.ts
│   │   ├── images.ts               # Central Image Manifest
│   │   ├── learning.ts
│   │   ├── legal.ts
│   │   ├── navigation.ts
│   │   └── types.ts
│   ├── lib/
│   │   ├── submitEnquiry.ts        # Enquiry service (reads VITE_ENQUIRY_ENDPOINT)
│   │   └── validation.ts           # Zod form validation schema
│   ├── pages/                      # Page route views
│   └── styles/
│       └── index.css               # Tailwind setup and custom tokens
```

---

## 3. How to Edit Content

All website copy is strictly decoupled from the presentation components. To update any headings, paragraphs, values, curriculum items, or contact details, edit the corresponding typed file under `src/content/`:

- **Header / Navigation**: `src/content/navigation.ts`
- **Home Page**: `src/content/home.ts`
- **About LACI**: `src/content/about.ts`
- **Learning & Development**: `src/content/learning.ts`
- **Our Approach**: `src/content/approach.ts`
- **Partnerships**: `src/content/partnerships.ts`
- **Contact & Enquiry Options**: `src/content/contact.ts`
- **Legal & Footer**: `src/content/legal.ts`

TypeScript will validate content structures at build time.

---

## 4. How to Swap Images

All images and their descriptive metadata are declared in a single typed manifest: **`src/content/images.ts`**.

### Current Placeholder Photography Note
> [!IMPORTANT]
> The current photography assets in `public/assets/` (`photo-hero.png`, `photo-dashiki.png`, `photo-classroom.png`, `photo-homevisit.png`, `photo-team.png`) are placeholder visuals. They contain subtle AI-generated text artefacts (on scrubs, books, screens) and should be replaced with approved, licensed photography before full institutional launch.

### Logo Note
The current logo (`public/assets/logo.png`) is presented on white/ivory containers to prevent box boundaries. It should ideally be replaced with an SVG or transparent PNG before production launch.

To swap an asset:
1. Place the new image file in `public/assets/`.
2. Update the `src` path and dimensions in `src/content/images.ts`.
3. Provide a dignified, respectful `alt` text that describes the scene and treats older people with dignity without defining them by illness or impairment.

---

## 5. Environment Variables & Form Submission

Enquiry submissions are managed through `src/lib/submitEnquiry.ts`.

Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

| Variable | Description |
| :--- | :--- |
| `VITE_ENQUIRY_ENDPOINT` | The HTTP POST endpoint URL to which contact and expression-of-interest forms will be submitted. |

- When `VITE_ENQUIRY_ENDPOINT` is left blank in local development, the service simulates a successful submission after 850ms latency.
- In production, personal data is never logged to the browser console.
- An invisible honeypot field (`_honey`) traps automated bot submissions.

---

## 6. Hosting & Single-Page Application (SPA) Fallback

Because this website uses client-side routing (`react-router-dom`), any direct navigation to deep links (e.g. `/learning-development` or `/contact`) requires the host server to route requests back to `index.html`.

- **Netlify**: A `_redirects` file is included in `public/`:
  ```
  /*    /index.html   200
  ```
- **Vercel**: Add a `vercel.json` rewrite:
  ```json
  { "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }
  ```
- **Nginx**:
  ```nginx
  location / {
    try_files $uri $uri/ /index.html;
  }
  ```
- **Apache (.htaccess)**:
  ```apache
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
  ```

---

## 7. Pre-Launch Checklist (From Content Pack)

Before taking the website live for public launch, confirm the following items:

- [ ] Approved LACI logo (vector SVG or transparent high-res PNG) and high-resolution image assets.
- [ ] Final brand colours and typography confirmation.
- [ ] Website domain, DNS, SSL certificate, and production hosting arrangements.
- [ ] Official institutional email and telephone number to replace "To be confirmed".
- [ ] Approved institutional address, if it is to be displayed publicly.
- [ ] Final public wording for founding ownership and the Medilag Consult relationship (`src/content/about.ts`).
- [ ] Approved photographs or licensed image library replacing AI-generated placeholders.
- [ ] Finalised Privacy Policy and Terms of Use documents, including data-controller and enquiry-retention details (`src/content/legal.ts`).
- [ ] Contact-form backend endpoint routing and confirmation emails for general, learning, partnership, and investment enquiries (`VITE_ENQUIRY_ENDPOINT`).

---

## 8. Content Safeguards Enforced

- **Enrolment Status**: Positioned strictly as *"anticipated Q2 2027"*, with dates and fees *"to be confirmed"*.
- **Accreditation**: No claims that LACI or programmes are accredited, approved, recognised, or qualification-awarding.
- **Institutions**: No mention or implication that the University of Lagos or its College of Medicine owns or endorses LACI.
- **Placements**: No implication of secured placement sites or guaranteed placements.
- **Corporate Transparency**: Incorporation date (16 September 2026) is omitted from public copy; company registration number (9864497) is published accurately.
