# DARA.EXE

A small pastel retro visual-novel page. Plain HTML, CSS and JavaScript: no frameworks, no build step, no backend. Mobile-first, works on desktop too, and runs as-is on GitHub Pages.

## Files

```
index.html     page structure and the drawn room (inline SVG)
style.css      all styling, animations, CRT overlay
script.js      story text, settings and game logic
assets/
  yes.png      picture for the YES ending
  no.png       picture for the NO ending
  song.mp3     background song (loops)
```

The three files in `assets/` are optional. If one is missing the page still works: a missing picture is replaced by a small drawn sticker, and a missing song just means no music.

## Edit the words and settings

Everything you might want to change is at the top of `script.js`:

- `CONTACT_URL` is the link behind the "tell me" button in the YES ending. Use a chat link or a `mailto:` address. While it is empty or still contains `example.com`, the button stays hidden.
- `SONG_URL`, `YES_IMG`, `NO_IMG` are the file paths.
- `VOL_MAIN` and `VOL_NO` are the song volumes (0 to 1).
- `T` holds every line of dialogue, and `CARTS` holds the four memory cartridges (title, colour, icon, text).

Keep the quotes and commas as they are when you edit the text.

## Controls

- Click, tap, Enter or Space advances the dialogue (the first press finishes the line, the next one continues).
- Tap a cartridge on the shelf to open a memory. All four have to be opened to continue.
- The speaker button in the corner mutes and unmutes the song on every screen.
- "play again" at the bottom of either ending restarts from the boot screen.

## Preview on your computer

Open `index.html` in a browser. For the most accurate preview (sound and fonts behave exactly like the live site), run a tiny local server from this folder:

```
python -m http.server 8080
```

Then open http://localhost:8080.

## Put it on GitHub Pages (free)

1. Create a **public** repository. Pick a neutral name.
2. Upload `index.html`, `style.css`, `script.js` and the `assets` folder (with your files inside) to the root of the repository.
   - GitHub can't create an empty folder. To make `assets`, use **Add file → Create new file**, type `assets/readme.txt` as the name, commit, then upload your files into that folder.
3. Open **Settings → Pages**. Under **Build and deployment** choose **Deploy from a branch**, branch **main**, folder **/ (root)**, and save.
4. After a minute or two the address appears on that page. It looks like `https://YOUR_NAME.github.io/REPO_NAME/`.
5. After you change a file, upload it again and commit. The site updates in about a minute. Hard-refresh with Ctrl+F5 if you still see the old version.

## Notes

- The page asks search engines not to list it, but a public repository is still reachable by anyone who has the link.
- Music can only start after the first tap or click. That is a browser rule.
- On iPhones the browser ignores volume changes from code, so the fade-out in the NO ending may not apply there.
- Fonts (Press Start 2P, VT323, Patrick Hand, Homemade Apple) load from Google Fonts. Offline, the page falls back to system fonts.
- The page respects the "reduce motion" setting: glitch, shake, particles and long fades are switched off.
- Only use music and pictures you have the right to use.
