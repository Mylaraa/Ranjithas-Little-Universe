# Ranjitha's Little Universe ♡

A romantic, gamified birthday website: welcome envelope, adventure map and six levels
(garden, gallery, quiz, heart-catching game, five sealed letters, birthday finale).
React + Vite + Framer Motion. No backend, no database, no login, no photos.
All artwork is original inline SVG. Music and sound effects are generated in the browser.

Made with love by hbdranju.

---

## 1. Repository URL vs. website URL (important)

| | Looks like | Who it's for |
|---|---|---|
| **Repository URL** | `https://github.com/YOUR-USERNAME/YOUR-REPO` | You. This is where the code lives. **Do not send this to Ranjitha.** |
| **Website URL** | `https://YOUR-USERNAME.github.io/YOUR-REPO/` | Ranjitha. This is the link that opens the game on her phone. |

Example: user `hbdranju`, repo `ranjitha-universe` gives
`https://hbdranju.github.io/ranjitha-universe/`
(GitHub lower-cases the username in the website URL.)

The **exact** URL is shown by GitHub after the first deployment (step 4 below).
If you copy it from there you cannot get it wrong.

The project uses a relative Vite base (`base: './'`), so it works under **any** repository
name without editing anything. The whole game is a single page (no router), so refreshing
the page can never produce a 404 on GitHub Pages.

---

## 2. Upload to GitHub (no command line needed)

1. Sign in at <https://github.com> and click **New repository**.
2. Name it (for example `ranjitha-universe`). Choose **Public**. Do **not** tick "Add a README". Click **Create repository**.
3. Unzip the project on your computer. On the new empty repo page click **uploading an existing file**.
4. Open the unzipped folder, select **everything inside it** and drag it into the browser.
   - **Check the hidden folder:** `.github/workflows/deploy.yml` must be uploaded. If your system hides folders starting with a dot,
     turn on "show hidden files" (Mac: Cmd+Shift+. ; Windows: View > Show > Hidden items). If the `.github` folder will not upload by drag and drop,
     see "Plan B" below.
5. Click **Commit changes** (to the `main` branch).

Command-line version, if you prefer:

```bash
cd ranjithas-little-universe
git init
git add .
git commit -m "Ranjitha's Little Universe"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
git push -u origin main
```

**Plan B for the workflow file:** in the repo click **Add file > Create new file**, type the name
`.github/workflows/deploy.yml` (typing the slashes creates the folders) and paste the contents of that file from this project.

---

## 3. Turn on GitHub Pages (one time)

1. In your repo open **Settings > Pages**.
2. Under **Build and deployment > Source** choose **GitHub Actions**.
   (Not "Deploy from a branch".)

## 4. Deploy and find the real URL

1. Open the **Actions** tab. A run called **Deploy to GitHub Pages** starts on every push to `main`.
   If it did not start, open it from the left list and press **Run workflow**.
2. Wait about 1 to 2 minutes for both steps (**build** and **deploy**) to show a green tick.
3. Click the **deploy** job. The **github-pages** box shows the live link. Or go to **Settings > Pages**: the URL is at the top.
4. Open that link on your own phone first and play through once. Then send it to Ranjitha.

If the build fails (red cross) click the failed run and read the red lines. The most common cause is the
`.github` folder or `package.json` not having been uploaded.

---

## 5. Customise (everything lives in one file)

Edit **`src/data/birthdayConfig.js`**. You can change:

- her name, your name, the birthday date,
- the garden messages, gallery cards, quiz questions and answers, the five letters,
- the heart-game length (`catchGame.seconds`) and target (`catchGame.goal`),
- the birthday letter,
- music.

You can edit the file directly on GitHub (pencil icon). Committing re-deploys automatically.

**Music:** by default a soft music-box lullaby is generated in the browser, nothing to upload.
To use your own song, upload an `.mp3` into a `public/music/` folder, then set `music: { src: 'music/song.mp3', volume: 0.5 }`.
Only use music you have the right to share. Phones only start sound after a tap, which is why the first button is the "Enter" button.

**Testing all levels quickly:** set `debugUnlockAll: true`, then put it back to `false` before sending the link.
Her progress is saved in her own phone's browser (localStorage). "Start over" on the map resets it.

## 6. Run it locally (optional)

```bash
npm install
npm run dev      # development
npm run build    # production build into dist/
npm run preview  # preview the production build
```
Requires Node 18 or newer.

## 7. Project layout

```
.github/workflows/deploy.yml   GitHub Pages deployment (official actions)
index.html, vite.config.js, package.json, .gitignore
public/favicon.svg
src/data/birthdayConfig.js     all editable content
src/lib/audio.js, storage.js   sound/music engine, saved progress
src/components/                Art (SVG), Background, UI, FinaleFx (fireworks/confetti)
src/levels/                    Welcome, MapScreen, Level1..Level6
```
