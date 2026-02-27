# Cute Riddle App

A simple and charming React application built with Vite. It guides your loved one through a sequence of riddles, providing instant feedback and a playful experience.

## Features

- A set of riddles with hints and feedback
- Stylish, pastel-themed design with heart accents
- Easy to extend with new riddles or decorative elements

## Getting Started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

Enjoy making the app extra cute! 💖

## Deploying to GitHub Pages

1. **Ensure the repo is pushed to GitHub** (the project URL will determine the base path used by Vite). e.g.:
   ```bash
   git init
   git add .
   git commit -m "initial cute riddle app"
   git remote add origin git@github.com:hb1829/dev.git
   git push -u origin main
   ```
2. The `vite.config.js` file is already configured with `base: '/dev/'` (change `dev` if your repo name differs).
3. Install dependencies (done above) and run:
   ```bash
   npm run deploy
   ```
   This script builds the app and publishes the `dist/` folder to the `gh-pages` branch using the `gh-pages` package.
4. After a minute, your app should be available at:
   ```
   https://hb1829.github.io/dev/
   ```

To redeploy after changes, just commit and push as usual, then run `npm run deploy` again.
