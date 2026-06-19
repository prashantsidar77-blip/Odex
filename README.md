# Elevate Coaching Institute Website

A static, animated landing page for a coaching institute. It uses plain HTML, CSS, and JavaScript, so it can be previewed locally or deployed to any static hosting provider.

## Preview locally

From the repository root, run one of these commands:

```bash
python3 -m http.server 4173 --bind 127.0.0.1
```

Then open this local URL in your browser:

```text
http://127.0.0.1:4173/
```

If you use VS Code, you can also install the **Live Server** extension and click **Go Live** from the repository root.

## Deploy and get a live link

This project does not need a build step. Deploy the repository root as a static site with `index.html` as the entry file.

### Option 1: GitHub Pages

1. Push this branch to GitHub.
2. Open the repository on GitHub.
3. Go to **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the branch and `/root` folder, then click **Save**.
6. GitHub will provide a live URL after the Pages deployment completes.

### Option 2: Netlify

1. Go to Netlify and choose **Add new site → Import an existing project**.
2. Connect the Git repository.
3. Leave the build command empty.
4. Set the publish directory to `.`.
5. Click **Deploy site** to receive a live Netlify URL.

### Option 3: Vercel

1. Go to Vercel and choose **Add New → Project**.
2. Import the Git repository.
3. Keep the framework preset as **Other**.
4. Leave the build command empty.
5. Set the output directory to `.` if prompted.
6. Click **Deploy** to receive a live Vercel URL.

## Main files

- `index.html` contains the page content and sections.
- `styles.css` contains the responsive layout, 3D visuals, and animations.
- `script.js` contains the cursor glow, card tilt, scroll reveal, and form feedback interactions.
