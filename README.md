# Jigeon Park — Personal Developer Portfolio

A responsive, modular developer portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**, configured for static deployment on **GitHub Pages**.

🔗 **Live Site:** [https://jigeonpark.github.io](https://jigeonpark.github.io)

---

## ✨ Features

- **Data-Driven Content Architecture:** Personal details, work/volunteering history, education, skills, and project entries are decoupled from UI components inside `src/data/` for easy updates.
- **Modular Section Components:** Cleanly separated layout sections (`Navbar`, `Hero`, `About`, `Experience`, `Projects`, `Contact`, `Footer`) with reusable semantic utility classes in `globals.css`.
- **Smooth Motion & Navigation:** Scroll-triggered reveal animations and hover transitions powered by Framer Motion, paired with smooth anchor navigation.
- **Static Export & CI/CD:** Pre-configured with `output: "export"` and a GitHub Actions workflow for automated builds and deployment to GitHub Pages.

---

## 🛠️ Tech Stack

- **Framework:** Next.js (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Animation:** Framer Motion
- **Icons:** Lucide React
- **Deployment:** GitHub Pages & GitHub Actions

---

## 📂 Project Structure

```text
src/
├── app/
│   ├── globals.css          # Base styles & reusable @layer components classes
│   └── page.tsx             # Main homepage assembling section components
├── components/
│   ├── Navbar.tsx           # Sticky top navigation bar
│   ├── Hero.tsx             # Introduction & primary CTA links
│   ├── About.tsx            # Background summary & skills/certificate badges
│   ├── Experience.tsx       # Work experience, education & volunteering sections
│   ├── Projects.tsx         # Featured software engineering & web projects
│   ├── Contact.tsx          # Email, LinkedIn & GitHub contact links
│   └── Footer.tsx           # Copyright & tech stack footer
├── data/
│   ├── profile.ts           # Personal info, experience, education & skills data
│   └── projects.ts          # Featured project cards data
└── lib/
    └── animations.ts        # Shared Framer Motion animation variants
```

---

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone [https://github.com/jigeonpark/jigeonpark.github.io.git](https://github.com/jigeonpark/jigeonpark.github.io.git)
cd jigeonpark.github.io
```

*(If your repository uses a different name such as `portfolio`, update the URL and set `repoName` in `next.config.ts` accordingly.)*

### 2. Install dependencies

```bash
npm install
```

### 3. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to preview the site locally.

### 4. Build static export

```bash
npm run build
```

This generates the static production bundle inside the `out/` directory.

---

## 📦 Deployment (GitHub Pages)

1. Push your changes to the `main` branch.
2. In your GitHub repository, navigate to **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. The workflow in `.github/workflows/deploy.yml` will automatically build and publish the site on every push to `main`.

---

## 📬 Contact

- **Email:** [jnpk.zf@gmail.com](mailto:jnpk.zf@gmail.com)
- **GitHub:** [github.com/jigeonpark](https://github.com/jigeonpark)