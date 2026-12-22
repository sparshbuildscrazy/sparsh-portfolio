# Sparsh: Portfolio

My personal portfolio website, built with HTML, CSS and JavaScript.

## Files

| File | What it does |
| --- | --- |
| `index.html` | Page structure and most of the text |
| `data.js` | Contact links, skills and projects |
| `script.js` | Builds the cards, runs the mobile menu and animations |
| `style.css` | Colours, layout and animations |

## Run it on your computer

Unzip the folder and double-click `index.html`. Nothing needs to be installed.

## Publish free with GitHub Pages

1. Sign in at github.com and create a **public** repository named `sparshbuildscrazy.github.io`.
2. Click **uploading an existing file** (or **Add file > Upload files**).
3. Drag in the files themselves, not the folder, so `index.html` is at the top level. Commit.
4. Open **Settings > Pages**. Under **Build and deployment**, choose **Deploy from a branch**, then branch `main` and folder `/ (root)`. Save.
5. After a few minutes the site is at `https://sparshbuildscrazy.github.io`.

A repository with another name also works. Its address is `https://your-username.github.io/repository-name/`.

## Update it

To edit on GitHub, open a file, click the pencil icon, change it and commit.

**Add your links:** fill in `contact` at the top of `data.js`. An email here is visible to everyone.

**Add a project:** in `data.js`, copy one `{ ... }` block in `projects`, put a comma between blocks and change the text. Add `url` only when the link works.

**Change a skill level:** set `level` to `"Practiced"` once you have built something with it.

**Change other text:** edit `index.html`.

When this site is live, set the portfolio project's `status` to `"Completed"` and add its `url`.
