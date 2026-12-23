+++
title = 'Import a CrossOver or Highball library'
description = 'Bring existing Windows games into Peat with an independent copy or a live link to the original files.'
+++

Choose **Import Library…** on the welcome screen or **File → Import Library…** in the menu bar. Peat starts with **CrossOver** selected. Choose **Highball** to import from Highball. You can run the importer again for the other library.

If you see **File → Import Highball Library…**, your version supports Highball only. It can preselect **Live Link** when **APFS Copy** is unavailable. Check the selection before importing. The steps below describe **Import Library…**.

## Copy or Live Link

**Copy** is the default in **Import Library…** for both sources. Peat gets its own Windows drive and registry. Game updates, uninstalls and saves inside the copy stay separate. Mac folders and external game libraries remain shared.

On the same local APFS volume, Peat can make an independent copy that shares disk space until files change. If it needs a full copy, Peat checks free space and shows an estimate. If the estimate changes or cloning fails, Peat asks you to review the copy again. It never switches to a link automatically.

**Live Link shares the original Windows drive and registry.** Game updates, uninstalls, saves and sign-ins can affect both apps. Keep the original folder and use only one app at a time. Peat asks you to confirm this choice separately.

## Choose what to import

1. Quit CrossOver or Highball and its Windows programs.
2. Check the detected folder. For CrossOver, Peat looks in `~/Library/Application Support/CrossOver/Bottles`. Use **Choose Folder…** for a different location or a single bottle. For Highball, Peat follows the configured data location. To find it manually, choose the folder containing `bottles`.
3. Select the environments to include. Review their names, launchers, Wine builds and downloads. Peat identifies previous imports and explains why some environments are unavailable. If a name is taken, Peat adds the source name, for example **Games (CrossOver)**.
4. Choose **Copy** or **Live Link**. Confirm that you trust the library and want to include saved Windows sign-ins. Only import Windows programs you trust.
5. Start the import. You can click **Stop** in the progress bar. When you import from the welcome screen, Peat selects the first imported environment and skips creating an extra **Games** environment.

## What carries over

- **CrossOver** · Peat supports complete, private 64-bit Windows 10 and 11 bottles. It skips shared bottles, stubs, incomplete installations and other templates. Peat selects a compatible Wine build and automatic graphics. It ignores CrossOver’s Mac launch hooks and wrappers.
- **Highball** · Peat keeps compatible environment settings, pins, supported installation records and play history. It shows a substitute engine if the original version is unavailable. Existing Highball links still work.
- **Games and launchers** · Peat can find Steam, Battle.net, GOG and the Windows Epic Games Launcher. Open Epic games through the Windows launcher if individual titles are missing. Use **File → Run Windows Program…** for other programs. A launcher may ask you to sign in again. [Connect Epic or GOG in Peat]({{< relref "/docs/guide#add-games" >}}) for direct store support.

## Does changing Wine affect the original?

Updating Wine in Peat leaves the other app’s Wine installation and engine selection alone. Running a different Wine build, setting up Windows or repairing a bottle can change Windows system files and registry values. With a live link, the other app sees those changes.

Peat waits until first use to run Windows setup. Before setup or repair on a shared installation, Peat offers **Make a Copy** (the default), **Continue with Live Link** and **Cancel**. If a Terminal launch needs this approval, open Peat to confirm. Peat skips linked environments during automatic engine changes.

## Manage a live link

Open **Settings → Environments** and find the linked environment.

- **Reconnect…** locates the original folder if it becomes unavailable.
- **Duplicate Environment…** creates an independent copy. Keep the original available and close its Windows programs first.
- **Remove Link…** removes Peat’s local entry and settings, even when the drive is offline. The original stays in place.

[Player guide]({{< relref "/docs/guide" >}}) · [简体中文]({{< relref "/docs/guide-zh-cn#import" >}})
