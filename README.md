# DARA.EXE

A small pastel retro game page. Plain HTML, CSS and JavaScript: no frameworks, no build step, no backend. Mobile-first, works on desktop too, and runs as-is on GitHub Pages.

## Files

```
index.html     page structure
style.css      all styling and animations
config.js      ALL the words, memories, photo captions, endings, contact link, songs  (edit this one)
scenes.js      the drawn places (inline SVG)
script.js      game logic
assets/
  song.mp3        main song in the rooms (loops)       optional
  song_star.mp3   song in the secret Star room         optional
  song_her.mp3    song in Her room                     optional
  song_after.mp3  song after CONTINUE and the endings  optional
  film1.jpg film2.jpg  posters for her favorite film   optional
  place.jpg       photo of the place you met           optional
  us.jpg          photo of you two, credits screen     optional
  yes.png  no.png  talk.png  later.png             ending pictures, optional
  photos/1.jpg ... 6.jpg                           photo wall pictures, optional
```

Every file in `assets/` is optional. A missing picture is replaced by a small drawing, and a missing song just means no music.

## Edit the words, memories and photos

Open `config.js`. Keep the quotes and commas as they are.

- `CONTACT_URL`: the link behind the "tell me" / "say hi" buttons (a chat link or `mailto:`). While it is empty or contains `example.com`, those buttons stay hidden.
- `memories`: every memory (title, text, which place it lives in). The first four are the original ones; replace the rest with real moments. `text` may be one line or a list of lines.
- `photos`: file names and captions for the six pictures on the attic wall.
- `notes`: the small things you can tap that don't count toward CONTINUE.
- `NEED_MEMORIES`: how many memories to open before CONTINUE appears.
- `songs`: add more tracks; the record player in the first room switches between them.
- `endings`: the text, mood and picture of each ending.

## Cards, Star room, reply box

- Every room has a small pinned **card**. Its text is `card_bedroom`, `card_spot`, `card_game`, `card_night`, `card_attic` in `config.js` under `memories`. Replace the placeholder text.
- Finding all six hidden stars opens a secret **Star room** (on the map). It has a telescope, a **sticker book** (one sticker per memory she opens; tap one to read it again) and a **mailbox**.
- The mailbox opens the **reply box**, and so do the YES and TALK FIRST endings. The NO, NOT YET and leave endings have none.
- Without setup, the reply box lets her copy her message and open your `CONTACT_URL` chat. For messages to arrive in your email, make a free form on formspree.io and paste its address into `REPLY_ENDPOINT` in `config.js`.

## More things to edit in config.js

- `thenNow`: the four "then / now" lines on the board in the Star room. The placeholders are in square brackets: replace them all.
- `placePhoto` and `creditsPhoto`: the photo on the shop sign in "Where we met", and the picture on the thank-you screen.
- `notes`: the small texts for her favorite things (phone, snack, black hoodie, anime poster) and for the objects in "Where we met".
- `posterImage`: optional picture for the anime poster.
- At night (or sunset) the Our spot scene changes with the visitor's local time, and tapping the bedroom window cycles it.

## Her room, outfit, postcards, secrets

- **Her room** (black and red, soft toys on the ceiling, anime poster, projector, record player) plays `assets/song_her.mp3`. The mirror there opens the outfit picker (also in the menu).
- **Postcards** on the shelf in Her room: she can write on them. The text stays in her own browser only.
- **Projector:** `projectorLines` in `config.js` (replace with lines from her favorite film). Film posters: `filmPosters`.
- **Secret card under the TV** in the Game room shows the date (`card_date` in `config.js`).
- Tapping Dara quickly makes her hop, wiggle, spin and bow.

## Controls

- Tap or click anything in a room. Tap the dialogue box (or press Enter / Space) to continue a line.
- MAP jumps between the five places. The menu (top left) has text speed, hints, skip ahead and leave. Esc opens it.
- Progress is saved in the browser, so coming back resumes where she left off.

## Preview on your computer

Open `index.html`, or run `python -m http.server 8080` in this folder and open http://localhost:8080.

## Put it on GitHub Pages (free)

1. Create a **public** repository with a neutral name.
2. Upload `index.html`, `style.css`, `config.js`, `scenes.js`, `script.js` and the `assets` folder to the root.
   - GitHub can't create an empty folder. Use **Add file → Create new file**, type `assets/readme.txt`, commit, then upload into it. Do the same with `assets/photos/readme.txt` for the pictures.
3. **Settings → Pages**: Deploy from a branch, `main`, `/ (root)`, Save.
4. After a minute or two the address appears: `https://YOUR_NAME.github.io/REPO_NAME/`.
5. After changing a file, upload it again. Hard-refresh (Ctrl+F5) if you still see the old version.

## Notes

- A public repository is reachable by anyone with the link, so only use photos you are both comfortable with.
- Music starts after the first tap (browser rule). iPhones ignore volume changes from code, so fades may not apply there.
- Fonts load from Google Fonts; offline, the page falls back to system fonts.
- The page respects "reduce motion".
- Only use music and pictures you have the right to use.
