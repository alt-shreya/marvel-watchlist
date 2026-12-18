# 🦸 Marvel Watchlist

**Every MCU film, series and one-shot, in story order, as a phone app you can tick off.** I built it to catch up before *Avengers: Doomsday*.

It's a single-file PWA: one `index.html`, no framework and no build step. Your progress is saved in your browser.

## What it does

- **Chronological order, not release order.** Entries start with *Eyes of Wakanda* (1260 BC onwards) and run forward from there. Each one shows when it's set and when it came out.
- **Colour-coded by phase.** Phases 1–6 each get a colour, with a key at the top and a progress bar so you can see how far you've got.
- **Films, series and shorts.** The Marvel One-Shots and Agent Carter are in there too.
- **Posters.** Paste a free [OMDb](https://www.omdbapi.com/) API key to fill in posters automatically, or tap any card to use your own photo.
- **Where to watch.** Tag each entry with its streaming service and save a deep link from the streaming app, so "watch" opens the right title.
- **Upcoming releases** pinned at the top.
- **Backup & restore.** Your ticks are saved per browser, so export them before switching phones.
- **Installable & offline.** It has a manifest and service worker, so it works from your home screen.

## Run it

```bash
cd marvel-watchlist
npx serve .        # or: python3 -m http.server
```

Or drop the `marvel-watchlist/` folder on any static host (GitHub Pages, Netlify, Vercel). Open it on your phone and choose **Add to Home Screen**.

## Editing the list

All entries live in one array in `index.html`, in story order:

```js
// [title, phase (0 = outside the phases), release year, set in, type]
["Iron Man", 1, 2008, "2010", ""],
```

Ticks are saved under the title, so **don't rename existing entries** or you'll lose their checkmarks. Add new ones wherever they fall in the timeline.

## Tech

Vanilla HTML/CSS/JS · `localStorage` · OMDb API (optional) · Web App Manifest + service worker

---

*Fan project, not affiliated with Marvel or Disney. Poster data from OMDb.*
