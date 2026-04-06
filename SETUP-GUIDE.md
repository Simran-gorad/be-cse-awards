# 🎬 BE CSE Awards — Setup Guide
## Zero cost. Step by step. No tech experience needed.

---

## YOUR FILE STRUCTURE
```
be-cse-awards/
├── host.html          ← You open this on the projector
├── student.html       ← Students open this on their phones
├── firebase-config.js ← Your Firebase config goes here
└── sounds/
    ├── gong.mp3       ← Played when voting locks / ceremony starts
    ├── suspense.mp3   ← Loops during voting (KBC music)
    ├── reveal.mp3     ← Played when award title appears
    ├── winner.mp3     ← Dramatic sting when winner is revealed
    ├── crowd.mp3      ← Crowd cheer after winner
    ├── surge.mp3      ← Short zap sound when someone gets a surge
    └── join.mp3       ← When student joins on phone
```

---

## STEP 1 — GET FREE SOUNDS 🔊

Go to **freesound.org** (free, no cost) and download:
- `gong.mp3` → search "gong" or "temple bell"
- `suspense.mp3` → search "KBC music" on YouTube, download via yt-dlp OR search "suspense loop" on freesound
- `reveal.mp3` → search "dramatic reveal" or "drum roll"
- `winner.mp3` → search "fanfare" or "victory sting"
- `crowd.mp3` → search "crowd cheer"
- `surge.mp3` → search "electric zap" or "lightning"
- `join.mp3` → search "notification" or "ping"

Rename them exactly as shown above and put them in a folder called `sounds`.

**Even easier:** Just search YouTube for "KBC suspense music" and play it manually
from your laptop during voting. The website will still work without the sound files —
it just silently skips them.

---

## STEP 2 — SET UP FIREBASE (Free, 5 minutes) 🔥

Firebase is Google's free database. It handles all the live voting.

1. Go to **https://firebase.google.com**
2. Click **"Get started"** → Sign in with Google
3. Click **"Create a project"** → Name it anything (e.g. "be-cse-awards")
4. Disable Google Analytics (not needed) → **Create project**
5. Once created, click **"</> Web"** icon (Add app)
6. Give it a nickname → **Register app**
7. You'll see a code block with `firebaseConfig = { apiKey: "...", ... }`
8. **Copy those values** into `firebase-config.js` replacing the placeholder text

### Enable Realtime Database:
1. In Firebase left sidebar → **Build → Realtime Database**
2. Click **"Create Database"**
3. Choose any location → **Start in TEST MODE** (important!)
4. Click **Enable**

### Fix Security Rules (so voting works):
1. In Realtime Database → click **"Rules"** tab
2. Replace everything with:
```json
{
  "rules": {
    ".read": true,
    ".write": true
  }
}
```
3. Click **Publish**

✅ Firebase is done. This handles up to 100 simultaneous voters for free.

---

## STEP 3 — FILL IN YOUR NOMINEES 📝

Open `firebase-config.js` in any text editor (Notepad, VS Code, anything).

Find the `AWARDS` array. For awards with `mode: "nominees"`, change the nominee names:
```js
nominees: [
  { id: "n1", name: "Siddhi-Sujal" },   // ← Put real names here
  { id: "n2", name: "Name2" },
  { id: "n3", name: "Name3" },
]
```

For awards with `mode: "open"`, students' own names appear automatically
(pulled from whoever joins the room).

You can also add/remove awards directly from the HOST ADMIN PANEL during the ceremony!

---

## STEP 4 — HOST FOR FREE ON NETLIFY 🌐

Netlify hosts your website for free with a real URL your classmates can open.

1. Go to **https://netlify.com** → Sign up free (use GitHub or email)
2. After login, you'll see a big area that says **"Drag and drop your site folder here"**
3. Select your entire `be-cse-awards` folder → drag it into that box
4. In about 10 seconds, Netlify gives you a URL like: `https://amazing-tesla-3f8a2.netlify.app`
5. That's your live URL! Send it to your class.

### Make the URL shorter (optional but recommended):
1. In Netlify dashboard → click your site → **Site configuration**
2. **Change site name** → type something like `be-cse-2025`
3. Your URL becomes: `https://be-cse-2025.netlify.app` ✅

### Generate QR Code (free):
1. Go to **https://qr-code-generator.com** (free)
2. Paste your Netlify URL
3. Download the QR code image
4. Print it or show it on screen before the ceremony

---

## STEP 5 — NIGHT OF THE CEREMONY 🎬

**Before students arrive:**
1. Open `host.html` on your laptop → connect to projector
2. Open the ADMIN panel (top right button) → verify all nominee names
3. Put your Netlify URL/QR on screen so people can join

**During ceremony:**
1. Students scan QR / open link → enter their name → see "Waiting" screen
2. Watch player count go up on your intro screen
3. When ready → click **BEGIN THE CEREMONY**
4. Select an award from the left panel
5. Read the description dramatically (you're the host, go full filmy)
6. Click **▶ OPEN VOTING** — voting starts, 60 second timer
7. Watch the live bars go crazy
8. At 0 → auto locks → click **🏆 REVEAL**
9. BLACKOUT → dramatic pause → winner appears → confetti
10. Click **→ NEXT AWARD**

**Host powers:**
- **👿 VETO** → secretly adds 10 votes to someone. Pure chaos. Use wisely.
- **⚡ SUDDEN DEATH** → use when two people tie. 30 second revote.
- **🔒 LOCK** → manually lock votes early if you want drama
- **Confession Ticker** → type anonymous confessions in admin panel,
  they scroll along the bottom of the screen the whole ceremony.
  You can pre-type funny ones before the event.

---

## THEME CUSTOMIZATION 🎨

Open `firebase-config.js` and edit the `THEME` object at the top:

```js
const THEME = {
  bg:         "#0a0a0f",   // Main background — try "#0f0a00" for amber dark
  accent:     "#c9a84c",   // Gold — try "#00ffcc" for teal, "#ff6b6b" for red
  danger:     "#8b0000",   // Blood red — try "#4a0080" for purple
  text:       "#f0e6d3",   // Warm white — keep this or try "#ffffff"
  // ...
};
```

Change any color and both `host.html` and `student.html` update automatically.

---

## COST SUMMARY 💰

| Service | Cost |
|---|---|
| Firebase Realtime Database | FREE (Spark plan) |
| Netlify Hosting | FREE |
| QR Code Generator | FREE |
| Sound Effects (freesound.org) | FREE |
| **Total** | **₹0** |

---

## TROUBLESHOOTING

**"Votes not showing live"**
→ Check Firebase Rules are set to `.read: true, .write: true`
→ Check your `apiKey` in firebase-config.js is correct

**"Students can't open the site"**
→ Make sure they're opening the Netlify URL (not your local file)
→ Check they have internet connection

**"Sound not playing"**
→ Click anywhere on the host screen first (browser needs interaction to play audio)
→ Make sure sound files are in a `sounds/` folder next to your HTML files

**"I want to add more awards"**
→ Either edit `firebase-config.js` before the event
→ OR use the Admin Panel during the ceremony to add on the fly

---

*Good luck. Make it unforgettable. 🔥*
