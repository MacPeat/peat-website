+++
title = 'Player guide'
description = 'Add and launch games, manage Windows environments, choose a renderer and use Peat from Terminal.'
+++

[Install Peat]({{< relref "install" >}}) · [Import from CrossOver or Highball]({{< relref "/vs" >}}) · [简体中文]({{< relref "guide-zh-cn" >}})

Before a big download, [look up your game]({{< relref "/database" >}}) to see which settings worked for other players and what problems they ran into.

## Add games

Open **＋ Add Games** and choose an environment if prompted.

- **Steam** · Install Steam, sign in and download your game. The first launch can take a few minutes while Steam unpacks its client.
- **Epic Games** · Choose **Connect Epic account…** to install games directly with Legendary, or install the Windows **Epic Games Launcher**. If the launcher reports **DP-07**, use the direct connection.
- **GOG** · Choose **Connect GOG account…** and sign in through your browser. You can install games directly without GOG Galaxy.
- **Other launchers** · Peat has setup recipes for Rockstar, EA app, Battle.net and Ubisoft Connect. If a launcher says **Blocked**, click it to see why.
- **Windows installers and programs** · Press **⌘O** to choose an environment and a file, or drop an `.exe`, `.msi` or `.bat` onto the window.

Select the game's cover in your library and click **Play**. Use **Launchers** to reopen a client or **⇧⌘S** to open Steam.

## Environments

Each environment has its own Windows drive, programs and settings. [Imported environments]({{< relref "/vs#what-peat-copies" >}}) can still share Mac folders and external game libraries with the original. To try a different Wine build in isolation, duplicate the environment in **Settings → Environments** first.

If you have several copies of a game, look under the cover for the environment name or **Mac version**. You can also search by environment name.

## Graphics

A renderer translates the game's graphics calls for your Mac. With **Automatic**, Peat can use DXVK for one game and D3DMetal for another in the same environment.

To change one game, open **Game settings → Renderer**. Select a renderer by name or use **Choose version…** at the bottom of the menu to pin a specific build. This works even when **Automatic** is selected.

Manage Wine, DXMT, DXVK and D3DMetal downloads in **Settings → Engines**. Under **Shared renderers**, the current release appears first for each renderer. A previous build can still be **In use**. Choose **Remove…** on an **Unused** build to free space. Peat warns you if it can’t download the build again.

## Recipes

A recipe can set launch options, install components, apply fixes or recommend a renderer. Review and export recipes in **Settings → Recipes**. Import a JSON file with **File → Import Recipe…**.

## Use Peat from Terminal

In **Settings → Troubleshooting**, click **Install Command-Line Tool**. Choose **Add to Terminal PATH…** if needed, then open a new Terminal window. For Peat Dev, use `peat-dev` in place of `peat`.

- `peat library --installed` lists installed games and their IDs.
- `peat recipe show portal-2` shows the recipe for Portal 2.
- `peat play steam:620` launches the Steam copy of Portal 2 if installed. Substitute another ID from your library to play a different game. Add `--wait` to wait for the game to quit.

## Share a result

[Report how a game ran](https://github.com/MacPeat/peat-compatibility/issues/new?template=report.yml) or use `peat report Games "Portal 2" --rating 4` with your own environment, game and rating.

For help with a launch or a bug report, see [Troubleshooting]({{< relref "troubleshooting" >}}).
