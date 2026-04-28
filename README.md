# Vaibhav Portfolio (3D Edition)

Personal portfolio website with a custom 3D hero visual, animated background, and responsive sections for experience, projects, and contact.

## Tech Stack

- HTML5
- CSS3
- JavaScript (ES Modules)
- Three.js (loaded from CDN)

## Local Run

Run from project root:

```bash
python -m http.server 4173
```

Open:

- `http://localhost:4173`

## Project Structure

```text
portfolio-vaibhav/
├── index.html      # Page structure and content sections
├── styles.css      # Theme, layout, responsive design, UI styling
├── app.js          # 2D ambient background + 3D hero scene (Three.js)
└── README.md       # Setup, deploy, and structure docs
```

## Push To GitHub

1. Initialize git:

```bash
git init
git add .
git commit -m "Initial portfolio with 3D UI"
```

2. Create an empty repository on GitHub (for example `portfolio-vaibhav`), then connect and push:

```bash
git remote add origin https://github.com/<your-username>/portfolio-vaibhav.git
git branch -M main
git push -u origin main
```

## Deploy To Vercel

1. Install Vercel CLI (optional local path):

```bash
npm i -g vercel
```

2. Deploy:

```bash
vercel
```

3. For production deployment:

```bash
vercel --prod
```

Vercel auto-detects this as a static site and hosts it directly.
