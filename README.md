# ultramarineking.com

Website for Ultramarine King and the album *Stand Strong*. It's plain HTML and CSS, hosted free on GitHub Pages.

## What's here

| File | What it is |
|---|---|
| `content.js` | **The file you'll edit most.** Your released albums, artworks and videos. |
| `index.html` | The page itself, including the Stand Strong tracklist, the poem and the credits. |
| `render.js` | Builds the Music, Art and Live & Video sections from `content.js`. You shouldn't need to edit it. |
| `style.css` | Colours, fonts and layout. |
| `stars.js` | Scatters the gold stars. |
| `assets/` | Cover, paint texture, line art, stars, signature and fonts. |

## Adding albums, artworks and videos

Open `content.js`. Each album, artwork or video is a block between `{` and `}`.

- **To add one:** copy a whole block, paste it after the last one (with a comma between blocks), and change the details.
- **Images:** put album covers in `assets/albums/`, artworks in `assets/art/` and gig photos in `assets/media/`, then type the file name into the block. Keep images under about 1–2 MB each (around 1600 px on the long side is plenty).
- **Artwork status:** `"available"` shows the price and an Enquire button that opens an email with the artwork's title. `"sold"` and `"not for sale"` show a label instead.
- **Songs:** put audio files (.m4a or .mp3) in `assets/audio/` and add them to the album's `tracks` list with `title` and `file`.
- **Videos:** short clips can go in `assets/media/` as .mp4 (keep each under about 20 MB, since GitHub's browser upload stops at 25 MB per file). For longer videos, upload to YouTube and use the `youtube` code instead.
- **YouTube:** paste just the code from the end of the video link (the part after `v=`).
- **Delete the placeholder blocks** once you've added real ones.

On GitHub you can edit `content.js` right in the browser (open the file and click the pencil icon), and upload images with **Add file → Upload files** inside the right folder.

## Before going live, fill in

- In `index.html`: the two `[NAME TBC]` entries in the credits.

## Putting it online (GitHub Pages)

1. On github.com, create a new repository called `ultramarineking` (Public).
2. Click **Add file → Upload files** and drag in everything in this folder. The site is about 55 MB with the songs and videos, so if the upload stalls, do it in two goes: first the `assets` folder, then the rest (`index.html`, `style.css`, `stars.js`, `README.md` and the whole `assets` folder). Commit.
3. Go to **Settings → Pages**. Under "Build and deployment", choose **Deploy from a branch**, branch **main**, folder **/ (root)**. Save.
4. After a minute or two the site is live at `https://YOUR-USERNAME.github.io/ultramarineking/`.

## Connecting your domain

1. Buy `ultramarineking.com` from any registrar.
2. In GitHub, go to **Settings → Pages → Custom domain**, type `ultramarineking.com` and save. GitHub adds a `CNAME` file for you.
3. At your registrar, add these DNS records:
   - Four **A** records for `@` pointing to `185.199.108.153`, `185.199.109.153`, `185.199.110.153` and `185.199.111.153`.
   - One **CNAME** record for `www` pointing to `YOUR-USERNAME.github.io`.
4. Wait for DNS to update (from minutes up to a day), then tick **Enforce HTTPS** in the Pages settings.

Check GitHub's own guide ("Managing a custom domain for your GitHub Pages site") in case the addresses have changed.

## Credits

Artwork: original tattoo design and line art by Chernade Lenon, colour by Ultramarine King. Fonts: Pinyon Script and Courier Prime, both under the SIL Open Font License (see `assets/fonts`).

## Order and message forms

The pre-order form and the "Say hello" form send straight to your Gmail through FormSubmit (formsubmit.co), a free service. You don't need an account.

- **The first time anyone submits a form,** FormSubmit emails you an activation link. Click it once, then send a test order yourself to check.
- Each order arrives as a neat table: package, quantity, name, email, address, date paid, and news yes/no.
- Customers automatically get a thank-you email with your PayID details, and they see a thank-you page with the same details.
- To change the wording of that automatic email, edit the text after `order-autoresponse` in `render.js`.
