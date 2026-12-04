# Quick Download Site

A minimal, fast, orange-themed static website with a green download button. Designed for **GitHub + Netlify** so you can swap out the downloadable file anytime right from GitHub.

## How to Deploy on Netlify (Free & Automatic)

1. Push this folder to a **GitHub** repository.
2. Go to [Netlify](https://app.netlify.com/) -> **Add new site** -> **Import an existing project** -> select your GitHub repo.
3. Netlify reads `netlify.toml` automatically (`node scripts/build-manifest.js`, publish `.`) — just click **Deploy site**.

## How to Change the Downloadable File Later

1. Open your GitHub repository and go into the `downloads/` folder.
2. Delete the old file and upload your new file (any name, any format: `.zip`, `.pdf`, `.apk`, `.exe`, `.png`, etc.).
3. Commit the change on GitHub — Netlify automatically rebuilds in seconds and updates the website with your new file!
