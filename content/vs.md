+++
title = 'Import a CrossOver or Highball library'
description = 'Copy your Windows games, launchers and settings into Peat while keeping your original library intact.'
+++

Choose **Import Library…** on the welcome screen or **File → Import Library…** in the menu bar. Peat starts with **CrossOver** selected. Choose **Highball** to import from Highball. You can run the importer again for the other library.

## What Peat copies

Each imported environment gets its own Windows drive and registry. Game updates, uninstalls and saves inside the copy stay separate. **Mac folders and external game libraries remain shared.**

On the same local APFS volume, Peat can make an independent copy that shares disk space until files change. If it needs a full copy, Peat checks free space and shows an estimate. If the estimate changes or cloning fails, Peat asks you to review the copy again.

## Choose what to import

1. Quit CrossOver or Highball and its Windows programs.
2. Check the detected folder. For CrossOver, Peat looks in `~/Library/Application Support/CrossOver/Bottles`. Use **Choose Folder…** for a different location or a single bottle. For Highball, Peat follows the configured data location. To find it manually, choose the folder containing `bottles`.
3. Select the environments to include. Review their names, launchers, Wine builds and downloads. Peat identifies previous imports and explains why some environments are unavailable. If a name is taken, Peat adds the source name, for example **Games (CrossOver)**.
4. Review the space needed and any shared folders or drives. Confirm that you trust the library and want to include saved Windows sign-ins.
5. Click **Create APFS Copy** or the **Copy** button showing the estimated size. You can click **Stop** in the progress bar. When you import from the welcome screen, Peat selects the first imported environment and skips creating an extra **Games** environment.

## What carries over

- **CrossOver** · Peat supports complete, private 64-bit Windows 10 and 11 bottles. It skips shared bottles, stubs, incomplete installations and other templates. Peat selects a compatible Wine build and automatic graphics. It ignores CrossOver’s Mac launch hooks and wrappers.
- **Highball** · Peat keeps compatible environment settings, pins, supported installation records and play history. It shows a substitute engine if the original version is unavailable.
- **Games and launchers** · Peat can find Steam, Battle.net, GOG and the Windows Epic Games Launcher. Open Epic games through the Windows launcher if individual titles are missing. Use **File → Run Windows Program…** for other programs. A launcher may ask you to sign in again. [Connect Epic or GOG in Peat]({{< relref "/docs/guide#add-games" >}}) for direct store support.

## Does changing Wine affect the original?

Peat runs any required Windows setup on first use of the copy. Changing Wine or repairing the environment in Peat leaves the original app’s Wine installation, Windows system files and registry alone.

[Player guide]({{< relref "/docs/guide" >}}) · [简体中文]({{< relref "/docs/guide-zh-cn#import" >}})
