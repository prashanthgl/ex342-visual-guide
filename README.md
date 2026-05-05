# EX342 Study Guide Website

A React-based visual study guide for the **Red Hat EX342** certification (Linux Diagnostics and Troubleshooting).

## What's in this repo

- Interactive topic pages for EX342 sections
- Command cards with copy-to-clipboard
- Practice scenarios and troubleshooting methodology
- Progress tracker saved in browser local storage

## Run the app locally

```bash
npm install
npm run dev
```

Then open the local URL shown in terminal (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
npm run preview
```

## Deploy to GitHub Pages

1. Create a GitHub repo and push this project.
2. Replace `<your-username>` in `package.json` `homepage` with your GitHub username.
3. Install dependencies:

```bash
npm install
```

4. Deploy:

```bash
npm run deploy
```

Your app will be available at:
`https://prashanthgl.github.io/ex342-visual-guide/`