![Morse Commander](assets/banner.jpg)

# MORSE COMMANDER

**A 1942 radio-room puzzle game. Listen to the signal. Key it back. Fire.**

Play in your browser · Install on Android · Decode 60 missions across 6 sessions

[**▶ Play in browser**](https://tekatech.github.io/MorseCommander/) · [**⬇ Download APK**](../../releases/latest) · [**Read the story**](STORY.md)

> **Personal & learning project.** Published so people can play it and learn from the code — not for commercial use. No selling, no bundling into paid products, no ads or paywalls. See [LICENSE](LICENSE) if you want to do something commercial.

---

## It is 02:14, and the ghost frequency is awake

The station has been dark for three hours. Then the needle jumps.

Somewhere out past the breakwater, a transmitter nobody can find starts tapping — short, long, short — handing over a position it has no business knowing: a square of sea, a heading, a number of hulls. By dawn that square will be empty again. It always is.

You are the last operator still awake in the radio room, and the only one who can read it fast enough. Every night the signal comes in broken: the count is half-smudged, the square is half-erased, and something out on the water keeps imitating the rhythm to waste your time — a whale rolling under the swell, a parrot on the mast, a ghost in the headsets.

Decode the square. Confirm it. Call the battery. **LAUNCH.**

Miss, and the sea takes the shot. Wait too long, and the signal slips back into the static.

> The full field story — the ghost frequency, the six sessions, the things that imitate Morse — is in [STORY.md](STORY.md).

---

## How to play

1. **Listen** — tap 🎧 and the mission taps its code out loud. Short beeps are **DOT**, long ones are **DASH**.
2. **Key it** — tap `• DOT` / `— DASH` to type the code. Wrong symbol clears the line; you can replay the audio as often as you like.
3. **Confirm, then fire** — pick the square on the chart, tap 📍 to lock it, then hit **LAUNCH**. A hit is +50 and 1–3 stars by how much time was left.

Stuck? `👁` reveals a blank for a −5 penalty (two per mission), `CODEBOOK` lists every letter, and Training mode drills five words with no timer.

| Radio room | Decoding | Locked on target |
|---|---|---|
| ![gameplay](assets/game.png) | ![chart](assets/map.png) | ![confirm](assets/confirm.png) |

---

## What is in the box

- **60 missions, 6 sessions** — CADET (Junior 1–2), OFFICER (Intermediate 3–4), COMMANDER (Senior 5–6). Ten missions each, unlocking one after another.
- **Three fields per mission** — how many ships, which square (`W-13` style: letter + sea row), which heading.
- **Blanks that fill in as you decode** — early missions hide a single field, later ones hide two and speed the clock up (25s → 20s → 15s).
- **Decoys** — whales, parrots, aliens, crabs and ghosts tap out decoy words. Bagging one pays +5 once. Ignore the rest.
- **Real radio feel** — WebAudio Morse with adjustable tone, optional vibration on Android, and a paper-and-brass 1942 interface that fits a phone.
- **Saves itself** — progress and score live in `localStorage`; close the app and the next mission is still waiting.

Sessions are unlocked in order:

![sessions](assets/sessions.png)

---

## Install the Android build

Grab `MorseCommander-1.0-release.apk` from the [latest release](../../releases/latest) (7.1 MB, signed, Android 5.1+).

1. Copy the APK to the phone.
2. Open it and allow install from this source when prompted (sideloading).
3. Launch **Morse Commander** — it runs fully offline; the portrait lock keeps the chart upright.

The web build is the same code, wrapped with Capacitor, so the browser version and the APK play identically. Permissions are only `INTERNET` (WebView plumbing) and `VIBRATE` (the vibration mode); no analytics, no ads, no network calls to anywhere.

---

## Build it yourself

Nothing here needs Android Studio — the APK builds from the command line.

**Web build** — `index.html` is a single self-contained file; `icons/` and `manifest.json` sit beside it. Edit `src/app.js`, then:

```powershell
cd src
npx terser app.js --module -c -m -o app.out.js
pwsh -NoProfile -File build.ps1      # writes ../index.html from index.original.html
node serve.js .. 8123                # http://127.0.0.1:8123/index.html
```

**Logic tests** — two headless-Chrome scripts drive the real page and assert game state:

```powershell
cd src/test
node final.js    # 26 checks: decode → confirm → launch → score
node lost.js     # 11 checks: timer, signal loss, penalties
```

**Android build** — after changing the web files, sync them into the wrapper and build:

```powershell
$env:JAVA_HOME="C:\Program Files\Eclipse Adoptium\jdk-21.0.13.9-hotspot"
$env:ANDROID_HOME="C:\Tools\android-sdk"
# copy index.html, manifest.json, icons/ into www/
npx cap sync android
cd android
.\gradlew.bat assembleRelease --no-daemon
```

Release signing reads `android/keystore.properties` (git-ignored) with `storePassword`, `keyAlias`, `keyPassword`; the keystore itself is never published. Icons and splash screens come from `icons/apk-icon-512.png` via `src/gen-icons.ps1`.

---

## Layout

```
index.html            the shipped game (single file, 256 KB)
index.original.html   HTML shell used by the build (CSS + runtime shims)
icons/                art + PWA icons + APK icon source
src/app.js            readable React source (prettier-expanded build)
src/build.ps1         assembles index.html from shell + minified bundle
src/serve.js          tiny static server for local play
src/test/             headless logic tests (final.js, lost.js)
src/gen-icons.ps1     regenerates every Android icon density + splash
android/              Capacitor 6 Android project (no keystore, no build output)
assets/               README art and screenshots
```

---

## Licence

**Personal & learning use only — not for commercial use.** Read the code, run it, fork it for your own study or coursework, share it with friends; just keep the copyright line. Selling it, shipping it inside a paid product, or monetising it with ads or paywalls is not permitted. Full terms in [LICENSE](LICENSE); for anything commercial, open an issue and ask first.

*Built for the people who still think a short beep and a long beep can mean something.*
