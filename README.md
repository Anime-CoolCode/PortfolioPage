# Animesh Singh — Portfolio

A dark-themed, zero-build static portfolio website designed for **GitHub Pages** and custom domain hosting.

## Local Preview

Open `index.html` directly in a browser, or serve it locally:

```bash
python -m http.server 8000
```

## Deploy to GitHub Pages

1. Commit and push these files to your repository (`Anime-CoolCode/PortfolioPage`).
2. On GitHub, go to **Settings → Pages**.
3. Under **Build and deployment**:
   - **Source**: `Deploy from a branch`
   - **Branch**: `master` (or `main`) / `/ (root)`
4. Click **Save**.

## Connect Your Personal Domain

1. Rename `CNAME.example` to `CNAME` and replace `yourdomain.com` with your real domain (for example, `animeshsingh.dev` or `www.animeshsingh.dev`).
2. At your domain registrar's DNS settings:
   - **For a root (apex) domain** (`yourdomain.com`), add these `A` records pointing to GitHub Pages:
     - `185.199.108.153`
     - `185.199.109.153`
     - `185.199.110.153`
     - `185.199.111.153`
   - **For a `www` subdomain** (`www.yourdomain.com`), add a `CNAME` record pointing to:
     - `anime-coolcode.github.io`
3. Back in **Settings → Pages**, enter your custom domain and check **Enforce HTTPS** once DNS propagation finishes.
