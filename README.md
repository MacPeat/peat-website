# Peat for Mac

Source for [macpeat.github.io/peat-website](https://macpeat.github.io/peat-website/). The [Peat app](https://github.com/MacPeat/Peat) and [compatibility records](https://github.com/MacPeat/peat-compatibility) live in separate repositories. This site follows the [Highball website](https://github.com/gauthierpiarrette/highball-website) publishing model.

## Preview

Use Node.js 22 or later. The generator and tests use the Node standard library. The site works without a database server or a runtime API key.

```sh
git clone https://github.com/MacPeat/peat-compatibility.git ../peat-compatibility
SITE_URL=http://localhost:8000/ node build.mjs
SITE_URL=http://localhost:8000/ node verify.mjs
npx --yes serve dist --listen 8000
```

Pass the compatibility checkout as the first argument to `node build.mjs` if it lives elsewhere. With no environment variables the build targets `https://macpeat.github.io/peat-website/`. The output folder `dist/` is generated and ignored. Only rebuilds of a folder marked by the generator can replace it.

- Edit landing, setup, comparison, and help pages in `lib/pages.mjs`.
- Shared layout and icons live in `lib/ui.mjs`. The scripts and styles in `assets/` run directly in the browser.
- `build.mjs` joins games, matching recipes and player reports. `lib/games.mjs` renders game pages, the compatibility browser and the anti-cheat lookup.
- Mac records take precedence over Linux-derived predictions. Predictions have separate URLs, carry `noindex` and stay out of the sitemap.
- Data exports include `data/games.json`, `data/steam/<appid>.json`, `data/predictions.json` and `data/anticheat.json`.

## Deployment

The Pages workflow runs on pushes to main, daily, on manual requests and on a `db-updated` repository dispatch. It reads the latest stable Peat release, checks that the ZIP and SHA-256 files exist, then passes `PEAT_VERSION` to the generator. Download links point straight to the app repository. No installer is mirrored here.

To refresh after a data or release change, run the **Publish Peat website** workflow from the Actions tab. Scheduled builds need no cross-repository token.

## Credits and licensing

Website code and copy are licensed under [GPL-3.0](LICENSE). The Peat icon and library screenshot are from the [app repository](https://github.com/MacPeat/Peat). Game artwork and trademarks belong to their owners.

Curated entries and reports are [CC0](https://github.com/MacPeat/peat-compatibility#data-licenses). Linux-based predictions by Highball use [ProtonDB community exports](https://github.com/bdefore/protondb-data) under ODbL 1.0. Anti-cheat information derives from [Are We Anti-Cheat Yet?](https://github.com/AreWeAntiCheatYet/AreWeAntiCheatYet) under the MIT license. The build ships the corresponding license texts.
