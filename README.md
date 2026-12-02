# Zeeshan Akram — Portfolio

Personal portfolio for **Zeeshan Akram, Cloud Platform & DevOps Engineer**.
Built with Next.js (App Router), React, TypeScript, Tailwind CSS v4, Motion and Lucide icons.
It runs in Docker on **port 8090**.

---

## 1. Run with Docker (recommended)

Requirements: Docker Desktop (or Docker Engine with the Compose plugin).

```bash
# from this folder
docker compose up -d --build
```

Open **http://localhost:8090**

Useful commands:

```bash
docker compose logs -f          # view logs
docker compose down             # stop
docker compose up -d --build    # rebuild after you edit content
```

Without Compose:

```bash
docker build -t zeeshan-portfolio .
docker run -d -p 8090:8090 --name zeeshan-portfolio zeeshan-portfolio
```

The container has a health check (`/api/health`) and runs as a non-root user.

## 2. Run without Docker (for editing)

Requirements: Node.js 20.9+ (22 recommended).

```bash
npm install
npm run dev        # http://localhost:3000 — updates as you save
```

Production build locally: `npm run build && npm start`

---

## 3. How to update the website

**All text lives in `src/content/`.** You don't need to touch the components.

| File | What it controls |
|---|---|
| `profile.ts` | Name, titles, typing words, hero text, status pill, email, phone, photo, social links, About section, SEO |
| `skills.ts` | Technical Expertise tabs and skill cards |
| `experience.ts` | Career timeline (jobs and bullet points) |
| `projects.ts` | Project cards and project details |
| `architecture.ts` | "How I Engineer Modern Cloud Platforms" diagrams |
| `certifications.ts` | Certifications and training |
| `education.ts` | Degrees and Final Year Project |
| `philosophy.ts` | Engineering philosophy cards |
| `index.ts` | Navigation menu items |

After editing, rebuild: `docker compose up -d --build`.

### Common tasks

- **Add your photo:** save it as `public/images/profile.jpg` (square, at least 600×600), then in `profile.ts` set `photo: "/images/profile.jpg"`.
- **Replace the CV:** overwrite `public/cv/Zeeshan_Akram_Resume.pdf` (keep the same name, or update `cvFile` in `profile.ts`).
- **Add GitHub:** in `profile.ts` fill in the GitHub `url`. It then appears in the hero, contact section and footer.
- **Show your phone number:** set `phone` in `profile.ts` (it's hidden while empty).
- **Add a project:** copy one `{ ... }` block in `projects.ts` and edit it. Give it a unique `slug`. Use `type` to label it honestly: `"Professional"`, `"Platform Engineering"`, `"PoC / R&D"`, `"Personal"` or `"Academic"`. Paste a repo link in `github` to show a button.
- **Add a skill:** copy an item inside a category in `skills.ts`. The optional `tag` is for context such as `"Production"` or `"PoC / R&D"`.
- **Icons:** use any name listed in `src/lib/icons.ts`. To add more, pick one at https://lucide.dev/icons, then import it and add it to that file.
- **Colours / theme:** edit the CSS variables at the top of `src/app/globals.css`.
- **Final Year Project details:** fill `tools` and `results` in `education.ts`. Empty lists stay hidden.

The editor or `npm run typecheck` flags mistakes such as a misspelled icon name.

---

## 4. Contact form

The form validates input in the browser and on the server, and has a hidden spam trap. It **never pretends** to send:

- **Not configured (default):** the visitor is told the message wasn't sent and gets an "open in your email app" button with their message pre-filled.
- **Configured:** messages are delivered to your inbox through [Formspree](https://formspree.io) (free tier available).

To turn on delivery:

1. Create a form at formspree.io with your email address.
2. Copy `.env.example` to `.env`.
3. Set `FORMSPREE_FORM_ID=` to the ID from your form URL (`https://formspree.io/f/<ID>`).
4. Restart: `docker compose up -d`. This is a runtime setting, so no rebuild is needed.

---

## 5. Going live (later)

Set the public URL so SEO tags, the sitemap and social previews point to your domain:

```bash
SITE_URL=https://your-domain.com docker compose up -d --build
```

(or put `SITE_URL=...` in `.env`). Serve it behind a reverse proxy or a cloud service with HTTPS, such as Azure Container Apps, App Service or Front Door.

---

## Project structure

```
src/
  app/            layout, page, SEO (sitemap, robots, OG image, favicon), API routes
  content/        ← ALL EDITABLE CONTENT
  components/
    layout/       navbar, footer, theme toggle, loader, scroll progress, back-to-top
    hero/         hero, animated network background, typing title
    sections/     about, expertise, experience, projects, architecture, certs, education, philosophy, contact
    visuals/      architecture diagram engine, workflow steps, skill illustrations
    ui/           shared building blocks
  lib/            icons registry, helpers
public/
  cv/             downloadable CV
  images/         put profile.jpg here
Dockerfile, docker-compose.yml, .env.example
```
