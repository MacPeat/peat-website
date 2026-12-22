# Peat for Mac

[Peat website and game catalog](https://macpeat.github.io/peat-website/), built with [Hugo](https://gohugo.io/) and published on GitHub Pages.

## Local preview

Install Hugo 0.154.2 and put [peat-compatibility](https://github.com/MacPeat/peat-compatibility) beside this checkout. From this directory run

```sh
git clone https://github.com/MacPeat/peat-compatibility.git ../peat-compatibility
hugo server
```

Open the URL printed by Hugo. To build into `public/` and check links, catalog records and exports, run `hugo --printPathWarnings --panicOnWarning && node verify.mjs`. Node is only needed for verification.

## Editing

- Edit the homepage and guides in `content/`, templates in `layouts/` and CSS and JavaScript in `assets/`.
- The header and favicon use Peat’s 128 px export, and the touch icon uses the 512 px PNG. The homepage uses an original Highland landscape in `static/assets/highlands.webp`. Adjust the crop and shading in `assets/site.css`.
- [The content adapter](content/games/_content.gotmpl) joins games, reports and recipes from the directories mounted in `hugo.toml`. Change game data in the compatibility repository.
- Mac records take precedence over Linux predictions. Prediction pages stay out of the sitemap and use `noindex`.
- JSON downloads and license files are listed on the [catalog data page](https://macpeat.github.io/peat-website/docs/data/).

## Deployment

[GitHub Actions](.github/workflows/deploy.yml) builds on pushes to main, daily, on manual runs and on `db-updated` events. It checks the latest [Peat release](https://github.com/MacPeat/Peat/releases/latest) for a ZIP and checksum, then sets `HUGO_PARAMS_RELEASE` to update download links.

## Credits and licensing

Website code and copy are licensed under [GPL-3.0](LICENSE). The Peat icon and library screenshot are from the [app repository](https://github.com/MacPeat/Peat). Game artwork and trademarks belong to their owners.

Curated entries and reports are [CC0](https://github.com/MacPeat/peat-compatibility#data-licenses). Linux-based predictions by Highball use [ProtonDB community exports](https://github.com/bdefore/protondb-data) under ODbL 1.0. Anti-cheat information derives from [Are We Anti-Cheat Yet?](https://github.com/AreWeAntiCheatYet/AreWeAntiCheatYet) under the MIT license. The build ships the corresponding license texts.
