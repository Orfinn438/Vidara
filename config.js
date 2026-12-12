/* DARA.EXE v2 — EVERYTHING YOU MAY WANT TO EDIT LIVES HERE.
   Words, memories, photo captions, endings, contact link and songs.
   Keep the quotes and commas as they are. In text, {n}, {need}, {total} are filled in automatically. */
window.DARA_CONFIG = {

  /* The "tell me" / "say hi" buttons in the endings open this link (a chat, "mailto:you@example.org", ...).
     While it is empty or still contains "example.com", those buttons stay hidden. */
  /* Optional visit counter (GoatCounter: free, no cookies, nothing personal is stored).
     Make a free account at goatcounter.com, pick a code (e.g. "denno-dara"), and write that code here.
     It counts two things: the page being opened, and the PRESS START button. It never records what anyone chooses. */
  COUNTER_CODE: "denno-dara",

  CONTACT_URL: "https://t.me/Orfinn0",

  NEED_MEMORIES: 12,          // memories she has to open before CONTINUE appears (she can also use "skip ahead" in the menu)
  VOL_MAIN: 0.5,             // song volume after START

  /* Songs (three of them). "main" plays in the rooms, "star" in the secret Star room, "her" in Dara's room (the song she likes), "outro" after she presses CONTINUE
     and through the endings. If star or outro is missing, the main song just keeps playing. */
  songs: {
    main:  "assets/song.mp3",
    star:  "assets/song_star.mp3",
    her:   "assets/song_her.mp3",
    outro: "assets/song_after.mp3"
  },

  /* The big pop-up the first time she starts a new game from zero (shown once on her device).
     The number of days counts up by one every day. Day 0 is WAIT_START (2026-12-04 makes 2026-12-10 "6 days"). */
  WAIT_START: "2026-12-04",
  waitPopup: {
    before: "I've been waiting for you to open this game for",
    unitOne: "day", unitMany: "days",
    after: "Every room in here was made with you in mind. There's no deadline, so take all the time you want.",
    button: "OK"
  },

  /* ---------- the story ---------- */
  intro: [
    { save: "SAVE 01 — Hi, Dara.",
      text: "I know I'm maybe the last person you expected to hear from. I won't take much of your time." },
    { save: "SAVE 02 — What I'm sorry for",
      text: "A misunderstanding broke us. I let it grow into something bigger, and I didn't protect what we had the way I should have. That's on me. I'm not here to make excuses. I'm just sorry." }
  ],
  hubSave: "SAVE 03 — What I remember",
  hubIntro: "These are the places that still feel like us. Tap anything you like. Open {need} memories, then press CONTINUE. Skipping is fine too.",
  welcomeBack: "Welcome back, Dara. Everything is where you left it.",
  unlockToast: "You can press CONTINUE whenever you like.",

  outro: [
    { save: "SAVE 03 — What I remember",
      text: "It was toxic sometimes. It was beautiful too. Both are true, and I own my part in the toxic.",
      fx: "glitch" },
    { save: "SAVE 04 — What I've learned",
      text: "I've learned that when you tell someone 'I love you,' you stay loyal to that, no matter what. Not just in words, but in every choice. The girl you love should never have to wonder if she's loved or wanted. She should feel it every single day. I didn't always make you feel that, Dara. I'm sorry. I'm learning to do better." }
  ],
  promise: {
    save: "SAVE 05 — My promise",
    big: "But I said I'll always wait for you, no matter what.",
    small: "I meant it. I still do. Not as pressure. Just as the truth.",
    sign: "- Denno"
  },

  /* A real photo of the place you met. It goes on the shop sign in "Where we met" (tap it to enlarge). */
  placePhoto: { src: "assets/place.jpg", caption: "Where it all started." },
  /* Optional picture for the anime poster in Dara's room (leave empty to keep the drawn poster). */
  posterImage: "",

  /* ---------- the places ---------- */
  places: {
    bedroom: { name: "Living room",  enter: "The living room. The shelf has four cartridges, and a few other things want your attention." },
    spot:    { name: "Our spot",     enter: "Our spot. The grass, the tree, and a sunset that never waited for us." },
    game:    { name: "Game room",    enter: "The game room. Two controllers, one screen, and a TV that's still on." },
    night:   { name: "Balcony",      enter: "The balcony. Cool air, the whole city lit up, and nowhere else to be." },
    attic:   { name: "Memory attic", enter: "The memory attic. Photos, boxes, and a chest that's waiting for something." },
    meet:    { name: "Where we met", enter: "The place where it started. A bench, a street lamp, and a few things I couldn't leave out." },
    her:     { name: "Dara's room",  enter: "Dara's room. Black walls, red light, a ceiling full of soft toys. Everything in here is a little bit her." },
    star:    { name: "Star room",    enter: "The star room. A telescope, a mailbox, and a book with room for every memory." }
  },
  starLocked: "A door with six little stars on it. Maybe it opens when you find them all.",
  starOpened: "★ A new door opened. The Star room is on the map.",

  /* ---------- memories (these count toward CONTINUE) ----------
     The first four are your real ones. The others are PLACEHOLDERS in my words:
     please replace them with real moments (a place, a game, a joke). `text` can be one line or a list of lines.
     Optional: photo: "assets/photos/xyz.jpg" shows a small picture beside that memory. */
  memories: {
    chase:      { place: "bedroom", title: "The Chase",    text: "How I chased you, until I could finally call you mine." },
    spot:       { place: "bedroom", title: "Our Spot",     text: "Our spot. The grass where we always sat, laughing, talking, holding each other." },
    p2:         { place: "bedroom", title: "Player Two",   text: "The first time you ever played your favorite game, because I taught you. You were so proud." },
    nights:     { place: "bedroom", title: "Late Nights",  text: "The late nights when we talked for hours and time stopped existing." },

    tree:       { place: "spot",    title: "The Tree",     text: "Under this tree it felt like nothing else was waiting for us. Just us and the afternoon." },
    sunset:     { place: "spot",    title: "Golden Hour",  text: "Every sunset we watched, I hoped this one would last longer. It never did, and I never said so." },
    grass:      { place: "spot",    title: "Quiet Minutes", text: "The quiet between two people who don't need to fill it. That's what I miss most about this place." },

    controllers:{ place: "game",    title: "Two Controllers", text: "Two controllers, one screen. I never cared who won. I just liked hearing you celebrate." },
    win:        { place: "game",    title: "Level Cleared", text: "Player Two clears the level. Player One was too busy smiling to notice." },

    drafts:     { place: "night",   title: "Unsent Drafts", tag: "DRAFT",
                  text: ["I wrote you messages I never sent.",
                         "'I'm sorry' was the shortest one. It took me the longest.",
                         "Maybe this whole game is just the longest draft of all."] },
    stargaze:   { place: "night",   title: "The Sky",   text: "At 3 a.m. the whole world went quiet, and your voice was the only thing I wanted to hear." },

    /* The cards: each opens as a real card on the screen (card: true). Edit the text freely. */
    card_job:     { place: "meet",    card: true, title: "Your Job",
                    text: "I remember how I came to your job every single day, trying my luck to see if I'd see you today." },
    card_meet:    { place: "meet",    card: true, title: "Our First Place",
                    text: "I remember the place where we first met. It's still my favorite." },
    card_game:    { place: "game",    card: true, title: "June",
                    text: "I wish I had been different in June. Maybe then everything would be alright." },
    card_night:   { place: "night",   card: true, title: "What I Realized",
                    text: "I realized something in June: when you feel that a person is really trying, you give them a reward, even if you don't love or like them." },
    card_attic:   { place: "attic",   card: true, title: "The Kiss",
                    text: "I remember your first kiss. Even though it ended badly, that day you made me the happiest I'd been for a moment." },
    card_arcade:  { place: "game",    card: true, title: "Player Two",
                    text: "You don't need a high score for me. You just need to be next to me while I play." },
    card_date:    { place: "game",    card: true, title: "Under the TV",
                    text: "June 26, 2026." },
    herroom:      { place: "her",     title: "Dara's Room",
                    text: ["Black walls, red light, and a ceiling full of soft toys.",
                           "It's the coziest place I know, because it's the most you."] },
    card_star1:   { place: "star",    card: true, title: "Fireworks", fx: "fireworks",
                    text: "I once recorded fireworks for 3 minutes, but my eyes were looking for you in that moment. It turns out you were recording them too, just far from me, where my eyes couldn't catch you." },
    card_star2:   { place: "star",    card: true, title: "For You",
                    text: "You are the best girl that ever came into my life, and you taught me everything. Everything I do, every change I've made, is because of you and for you, Dara. I love you." },

    wish:       { place: "star",    title: "A Wish",
                  text: ["I made a wish on every star in this game.",
                         "They were all the same wish. I'll let you guess it."] },

    chest:      { place: "attic",   title: "The Last Cartridge",
                  text: ["One more thing I should have said sooner: thank you.",
                         "Thank you for the good parts. They were real, and they were yours."] }
  },

  /* ---------- small details to click (they don't count toward CONTINUE) ---------- */
  notes: {
    bear:      ["A very serious bear. He has opinions about everything.", "He's been guarding the bed all this time."],
    bunny:     ["The bunny's ears have heard a lot of late-night talking.", "Soft, loyal, and very good at keeping secrets."],
    cat:       ["A lilac cat. It watches the room like it owns it.", "It would like you to know it is not a plushie. It's a cat."],
    picture:   ["A tiny heart in a frame. Small, but meant."],
    drawer:    ["The drawer is stuck. Some things are better left closed.", "Inside: nothing important. Just a lot of good intentions."],
    basket:    ["A picnic basket. Empty now, but it used to be full of snacks and bad plans."],
    flowers:   ["Wildflowers. Nobody planted them. They just showed up, like good days do."],
    birds:     ["Two birds, flying home before the sun does."],
    arcade:    ["INSERT COIN. The machine has been waiting for a second player."],
    bag1:      ["The mint beanbag. Surprisingly hard to get out of."],
    bag2:      ["The coral beanbag. Somebody always claimed it first."],
    clock:     ["3:00 a.m. The clock stopped here. So did time."],
    nightbed:  ["A bed that heard a lot of 'five more minutes.'"],
    nightlamp: ["A tiny lamp. Just enough light to keep talking."],
    lights:    ["Fairy lights. They blink slowly, like they're listening."],
    boxes:     ["Boxes of things that were too good to throw away."],
    lantern:   ["An old lantern. It still glows if you believe in it."],
    mlbb:      ["Her phone, mid-match. I heard 'one more game' more times than I can count.", "I never minded."],
    snack:     ["Çubuq krakeri. A pack never lasts long when she's around."],
    hoodie:    ["A black hoodie. Black was always her color."],
    poster:    ["Ergo Proxy. A dome, a long strange story, and a character she loves: Re-l Mayer.", "I still don't understand the plot. I understand why she loves it."],
    couple:    ["Two people on a bench, sitting a little closer than they needed to.", "That's all I wanted to keep from that night."],
    flowerbench:["A single flower. Not much, but I meant it."],
    cigs:      ["A pack of cigarettes. I'm not proud of every habit I had back then."],
    gift:      ["A gift box. I hoped you'd like what was inside."],
    streetlamp:["The street lamp. It stayed on a little longer than the night did."],
    toybear:   ["A bear hanging from the ceiling. He has been hanging out here for a long time."],
    toybunny:  ["A bunny with very long ears, dangling and listening to everything."],
    toycat:    ["A black cat with red eyes. It looks like it knows something."],
    toystar:   ["A little star plush. Not the real kind, but just as hard to catch."],
    toyheart:  ["A red heart, right above where Dara stands."],
    herbed:    ["A bed with a black blanket and a red pillow. Cozy is an understatement."],
    spotcouple:  ["Two people on the grass, sitting closer than the blanket needed.", "That's the picture I'd keep, if I could only keep one."],
    spotkinder:  ["A Kinder Surprise. I never cared about the toy. I just liked watching you open it."],
    spotcola:    ["A can of Cola Zero. Somehow it was always the one we both reached for."],
    spotcigs:    ["A pack of Sobranie. A habit I'm not proud of, but it's part of those evenings."],
    spotcrackers:["Crackers. Always open, never finished, always somewhere between us."],
    balconycouple:["Two people on a balcony, hands together, with the city lit up behind them.", "We never needed many words out here."],
    balconychair: ["Nobody ever sat in the chair. We always stood."],
    moon:      ["The moon doesn't take sides. It just keeps the sky company.", "It's a good thing to look at when you can't sleep."]
  },
  windowLines: {
    day:    "Daylight. Everything looks easier in daylight.",
    sunset: "Golden hour. It always came too fast.",
    night:  "Night. The stars came out and the room got quiet."
  },
  lampLines:  { on: "The lamp is on again.", off: "Lights off. The room still feels warm." },
  recordLines:{ paused: "♪ Music paused.", resumed: "♪ Music back on.", now: "♪ Now playing: {title}" },
  daraLines: [
    "Dara blinks, then waits for you to pick something.",
    "She stands where the room is brightest.",
    "The little bounce isn't part of the story. It's just how she waits.",
    "Take your time. Nothing here is in a hurry."
  ],
  chestLocked: "Locked. Maybe the memories I've shown you so far are the key. ({n}/{need})",
  starFound:   "★ A tiny star! ({n}/{total})",
  starsAll:    "★ That's every star. Thank you for looking so closely. A door opened somewhere.",
  hint:        "Tap things around the room. Some of them have something to say.",

  /* ---------- the "then and now" board in the Star room (write your own: one honest line each) ---------- */
  thenNow: {
    title: "THEN AND NOW",
    sub: "What I did, and what I would do now.",
    items: [
      { then: "I was out of shape, with no achievements and no goals.",
        now:  "Everything has changed. I'm trying my best, just to be worthy of you, my love." },
      { then: "I was desperate, always on the wrong path, and I couldn't focus on what I wanted or why I was doing things.",
        now:  "Now I know the only thing I want is you, Dara. I love you so much." },
      { then: "I was so addicted to love that I forgot about myself.",
        now:  "Now I've let that go. I just hope my precious Dara will come back, and that we can be happy together." },
      { then: "I made a lot of mistakes that can't be taken back. I understand that.",
        now:  "I still love you despite my mistakes, and I still hope that maybe our paths will cross again." }
    ]
  },

  /* ---------- two framed pictures: the living room one is her favorite GAME, the game room one is her favorite film. Put the pictures in assets/ (portrait works best).
     Tap one to enlarge it with the caption. Missing pictures show a drawn film-reel frame. ---------- */
  filmPosters: [
    { src: "assets/film1.jpg", caption: "Her favorite game.", label: "Her favorite game", kind: "game" },
    { src: "assets/film2.jpg", caption: "Another one she loves." }
  ],

  /* ---------- small reactions when she taps Dara quickly ---------- */
  daraReact: [
    "Dara giggles.",
    "Okay, okay, she's ticklish.",
    "You found her favorite trick.",
    "One more tap and she'll start a dance party."
  ],

  /* ---------- the projector in Dara's room: each tap shows the next line (replace with real lines from her favorite film) ---------- */
  projectorLines: [
    "The projector hums. Somewhere, a film she loves is starting.",
    "Movie night: blankets, snacks, and a film she has seen twenty times.",
    "She knows every line. I don't mind hearing them again."
  ],

  /* ---------- outfit: pick Dara's sweater and ribbon (the mirror in Dara's room, or the menu) ---------- */
  outfit: {
    title: "OUTFIT", sub: "Pick Dara's sweater and ribbon.", sweater: "SWEATER", ribbon: "RIBBON", done: "DONE",
    sweaters: ["#d9c8ff", "#2a2a35", "#c0364b", "#b8f0d8", "#ffd1dc", "#ffd86b"],
    ribbons:  ["#ff6b81", "#14141c", "#6f93c4", "#ffd86b", "#ffffff", "#b8f0d8"]
  },

  /* ---------- postcard shelf in Dara's room: she can write on them. Text is kept only in her own browser. ---------- */
  postcards: {
    title: "POSTCARDS",
    hint: "Write anything on a card. It stays on this device only, and nobody else can see it.",
    placeholder: "Dear me...",
    save: "KEEP IT", close: "CLOSE",
    saved: "Kept, on this device only.", empty: "Nothing written yet. That's okay."
  },

  /* ---------- the hearts mini-game (arcade in the Game room) ---------- */
  catchGame: { title: "CATCH THE HEARTS", sub: "Tap the hearts as they fall. No timer, no rush.", count: "{n}/{total} caught", won: "You caught them all!" },

  /* ---------- sticker book (in the Star room): one sticker for every memory she opens ---------- */
  stickerBook: { title: "STICKER BOOK", sub: "{n}/{total} stickers. Tap one to read it again.", empty: "Not found yet." },

  /* ---------- the reply box (the Star room mailbox, and after the YES / TALK FIRST endings) ----------
     REPLY_ENDPOINT is optional. With a free Formspree form (formspree.io) her message arrives in your email:
     paste the form address here, like "https://formspree.io/f/abcdwxyz". Without it, the box offers to copy her
     message and open your CONTACT_URL chat instead. */
  REPLY_ENDPOINT: "",
  replyBox: {
    title: "WRITE ME SOMETHING",
    hint: "Anything you like. Or nothing at all. You can close this and nothing happens.",
    placeholder: "Dear Denno...",
    send: "SEND",
    copy: "COPY MESSAGE",
    open: "OPEN CHAT",
    close: "CLOSE",
    sent: "Sent. Thank you for writing.",
    failed: "That didn't go through. Your message is still here. You can copy it instead.",
    copied: "Copied. You can paste it into our chat.",
    empty: "Nothing written yet. That's okay."
  },

  /* ---------- photo wall in the memory attic ----------
     Put your pictures in assets/photos/ with these names (or change them). If one is missing, a small drawing
     is shown instead. Only use photos you are both happy to have on a public page. */
  photos: [
    { src: "assets/photos/1.jpg", caption: "A good day." },
    { src: "assets/photos/2.jpg", caption: "One of my favorites." },
    { src: "assets/photos/3.jpg", caption: "Before everything got loud." },
    { src: "assets/photos/4.jpg", caption: "You were laughing, I think." },
    { src: "assets/photos/5.jpg", caption: "I kept this one." },
    { src: "assets/photos/6.jpg", caption: "The last page of the album." }
  ],

  /* ---------- the question and the endings ---------- */
  choice: {
    text: "Dara... can we start again?",
    buttons: [ ["yes", "YES"], ["talk", "TALK FIRST"], ["later", "NOT YET"], ["no", "NO"] ]
  },
  endings: {
    yes: {
      banner: "SAVE LOADED", bannerStyle: "flash", theme: "yes", fx: "hearts", vol: 0.5,
      image: "assets/yes.png", alt: "A happy picture of the two of us", fallback: "yes",
      hand: "Thank you, Dara. I won't waste this.",
      small: "Tell me when you're ready, and we'll go slowly.",
      contact: "tell me", reply: true
    },
    talk: {
      banner: "NEW CHAT OPENED", bannerStyle: "soft", theme: "talk", fx: "ambient", vol: 0.5,
      image: "assets/talk.png", alt: "A picture of the two of us talking", fallback: "talk",
      hand: "Thank you for hearing me out, Dara.",
      small: "No promises and no pressure. Just a conversation, whenever you want one.",
      contact: "say hi", reply: true
    },
    later: {
      banner: "SAVE KEPT", bannerStyle: "soft", theme: "later", fx: "stars", vol: 0.35,
      image: "assets/later.png", alt: "A quiet picture", fallback: "later",
      hand: "That's a fair answer, and I'm grateful for it.",
      small: "Take all the time you need. There's no deadline here.",
      goodbye: "Whenever you're ready, or never. Both are okay."
    },
    no: {
      banner: "CONNECTION CLOSED", bannerStyle: "soft", theme: "no", fx: "rain", vol: 0.15,
      image: "assets/no.png", alt: "A sad picture", fallback: "no",
      hand: "I understand. Thank you for reading this.",
      small: "I'm sorry for the hurt. I won't chase you. I wish you peace, Dara. Take care of yourself.",
      goodbye: "Goodbye, for now."
    },
    leave: {   // when she presses "Leave" in the menu
      banner: "GAME CLOSED", bannerStyle: "soft", theme: "no", fx: "rain", vol: 0.15,
      hand: "That's okay. Thank you for stopping by.",
      small: "Take care of yourself, Dara.",
      goodbye: "Goodbye, for now."
    }
  },

  cardSign: "- Denno",
  cardClose: "tap to close",

  credits: ["Thank you for playing", "DARA.EXE · made by Denno", "for Dara"],
  creditsPhoto: "assets/us.jpg",   // a photo of the two of you, shown on the credits screen (hidden if the file is missing)
  secret: "You found every star. That's the kind of person you are: you notice the small things."
};
