# Lantern Tide — 24 species, 12 upgrades, 5 spots, weather & streaks

[![make.fun](https://make.fun/badge/best-fishing-game-20261213-1200.svg)](https://make.fun/c/best-fishing-game-20261213-1200)
[![rank](https://make.fun/badge/best-fishing-game-20261213-1200/idhrafi70-lang/lantern-tide-fishing/rank.svg)](https://make.fun/c/best-fishing-game-20261213-1200)
[![reward](https://make.fun/badge/best-fishing-game-20261213-1200/idhrafi70-lang/lantern-tide-fishing/reward.svg)](https://make.fun/c/best-fishing-game-20261213-1200)

A complete fishing game in the browser, built for the
[make.fun best fishing game bounty](https://make.fun/c/best-fishing-game-20261213-1200).
Fish by lantern light, sell the day, buy better gear, chase the legendaries.

- **Play:** serve this folder (`node serve.ts`) and open `game/index.html` —
  static files, no build step, no network requests, all art and sound in code.
- **Loop:** hold Space/mouse to charge a cast, release (far = rarer, harder),
  press fast on the BITE flash for a PERFECT hook, then reel in the green
  tension zone while steering A/D against the fish's runs. Red snaps the line.
- **Depth:** 24 species (Common→Legendary, each with spot/time/weather
  affinities), 5 spots (Willow Dock → Storm Breakwater), 6 weathers,
  dawn→night, 12 upgrades × 3 levels, 3 daily quests, streak multipliers,
  a day quota, a catch log that shows what the day was worth, and a
  24-species book.
- **Keys:** Space/click cast+hook+reel · A/D steer · 1–5 spots · S sell ·
  B shop · L log · C book · N next day · M mute · H help.
- **Source:** `game/src/` — data.js (species/gear/spots), fishing.js (loop),
  art.js (painted lake + fish), hud.js (log/shop/book), audio.js (generated
  WebAudio), shots.js (screenshot states), main.js (input + loop).
