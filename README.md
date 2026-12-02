# Alex Silva — portfolio

A plain website: HTML, CSS and JavaScript. No build step, no installs, no accounts, no server.

## Files

- `index.html` — the page
- `styles.css` — the look
- `script.js` — the gallery (tabs, pop-up viewer)
- `works.js` — **your content**: name, role, email and the list of works
- `media/` — put your own photos and videos here

## Run it in Visual Studio Code

1. Open this folder in VS Code (File → Open Folder).
2. Either double-click `index.html` in your file explorer, or install the
   "Live Server" extension, right-click `index.html` and choose "Open with Live Server".

## Add a work

Open `works.js` and add a block inside `WORKS = [ ... ]` (newest first):

```js
{
  title: "Campus open day reel",
  description: "30-second reel for the open day.",
  category: "video",            // video, web, code, photo, drawing or other
  media: "media/reel.mp4",      // a file in media/, or a YouTube / Imgur / direct image or .mp4 link
  link: "https://example.com",  // optional outside page
},
```

Save and refresh the page.

## Put it live with GitHub Pages

1. Create a new repository on GitHub and upload every file in this folder
   (keep `index.html` at the top level).
2. In the repository: Settings → Pages → Source: "Deploy from a branch",
   Branch: `main`, folder `/ (root)` → Save.
3. After a minute the site is live at `https://<your-username>.github.io/<repository-name>/`.

To update the site later, edit `works.js` (and add files to `media/`) and upload again.

GitHub rejects single files over 100 MB; for long videos use a YouTube link instead.

## Outside services used

Fonts load from Google Fonts. YouTube and Imgur are used only for works whose
`media` is one of their links.
