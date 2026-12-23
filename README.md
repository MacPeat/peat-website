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

- Keep player instructions here. The [app READMEs](https://github.com/MacPeat/Peat) link to these guides and GitHub Releases. Build and test instructions belong in the app repository.
- Edit the homepage and guides in `content/`, templates in `layouts/` and CSS and JavaScript in `assets/`.
- After building, run `node verify.mjs ../Peat/README.md ../Peat/README.zh-CN.md` to check the app’s links against the generated pages and section headings. This is optional and uses a local Peat checkout.
- The header and favicon use Peat’s 128 px export, and the touch icon uses the 512 px PNG. The homepage uses an original Highland landscape in `static/assets/highlands.webp`. Adjust the crop and shading in `assets/site.css`.
- [The content adapter](content/games/_content.gotmpl) joins games, reports and recipes from the directories mounted in `hugo.toml`. Change game data in the compatibility repository.
- Mac records take precedence over Linux predictions. Prediction pages stay out of the sitemap and use `noindex`.
- JSON downloads and license files are listed on the [catalog data page](https://macpeat.github.io/peat-website/docs/data/).

## Deployment

[GitHub Actions](.github/workflows/deploy.yml) checks the latest [stable Peat release](https://github.com/MacPeat/Peat/releases/latest) every ten minutes. It verifies the versioned ZIP and checksum are uploaded and nonempty. If the version differs from the [deployed version](https://macpeat.github.io/peat-website/data/release.txt), it builds and publishes the site. A failed deployment leaves the old version live, so the next check retries. GitHub can delay scheduled checks.

Pushes to `main`, manual runs, `db-updated` events and the daily catalog refresh always rebuild. Each build sets `HUGO_PARAMS_RELEASE` from GitHub. The version in `hugo.toml` is a local preview default and needs no release-time edit. To preview a different version locally, run `HUGO_PARAMS_RELEASE=1.2.3 hugo server`.

## Credits and licensing

Website code and copy are licensed under [GPL-3.0](LICENSE). The Peat icon and library screenshot are from the [app repository](https://github.com/MacPeat/Peat). Game artwork and trademarks belong to their owners.

Curated entries and reports are [CC0](https://github.com/MacPeat/peat-compatibility#data-licenses). Linux-based predictions by Highball use [ProtonDB community exports](https://github.com/bdefore/protondb-data) under ODbL 1.0. Anti-cheat information derives from [Are We Anti-Cheat Yet?](https://github.com/AreWeAntiCheatYet/AreWeAntiCheatYet) under the MIT license. The build ships the corresponding license texts.
