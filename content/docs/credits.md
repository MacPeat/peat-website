+++
title = 'Credits'
description = 'Peat contributors, sources and licenses.'
+++

Peat is a fork of [Highball](https://github.com/gauthierpiarrette/highball) by Gauthier Piarrette and contributors. [Peat Runtimes](https://github.com/MacPeat/peat-runtimes) builds on [Highball Engine](https://github.com/gauthierpiarrette/highball-engine).

## Wine engines

- **CrossOver** · [Wine](https://gitlab.winehq.org/wine/wine) built from [CodeWeavers’ CrossOver sources](https://www.codeweavers.com/crossover/source) with [Highball and Peat patches](https://github.com/MacPeat/peat-runtimes/tree/main/patches).
- **Sikarugir** · [Gcenx](https://github.com/Gcenx) maintains [Sikarugir’s Wine builds](https://github.com/Sikarugir-App/Engines).
- **MetalSharp** · [MetalSharp Wine](https://github.com/metalsharp/MetalSharp-Wine) supplies the Rosetta and FEX builds and their [bundled components](https://github.com/metalsharp/MetalSharp-Wine/blob/v17.0/docs/LICENSES.md).
- **FEX preview** · [Highball’s Arm build](https://github.com/gauthierpiarrette/highball-engine/tree/fc628ae108aead7270812088a38b9ef942ba6970) combines [WineHQ Wine](https://gitlab.winehq.org/wine/wine) with [FEX-Emu](https://github.com/FEX-Emu/FEX).

CrossOver r39 and Sikarugir r33 share [Peat’s runtime libraries](https://github.com/MacPeat/peat-runtimes/tree/shared-runtime-x86_64-v1/shared-runtime). Older installations may include [Sikarugir Template](https://github.com/Sikarugir-App/Template).

## Graphics

[Peat’s standalone DXVK build](https://github.com/MacPeat/peat-runtimes/tree/dxvk-1.10.3-async-r1/shared-dxvk) combines [Gcenx’s macOS DXVK](https://github.com/Gcenx/DXVK-macOS) for Direct3D 10 and 11 with [Sikarugir’s D9VK](https://github.com/Sikarugir-App/d9vk) for Direct3D 9.

[DXMT](https://github.com/3Shain/dxmt) and [Highball’s fork](https://github.com/gauthierpiarrette/dxmt) · [DXVK](https://github.com/doitsujin/dxvk) · [D3DMetal by Apple](https://developer.apple.com/games/game-porting-toolkit/) · [Mullion](https://github.com/dttdrv/mullion) · [MetalVulkan](https://github.com/metalsharp/MetalVulkan) · [WineMetalGL](https://github.com/metalsharp/WineMetalGL)

[Builds and source versions](https://github.com/MacPeat/Peat/tree/main/Packages/PeatCatalog#engine-sources) · [Runtime notices](https://github.com/MacPeat/peat-runtimes/blob/main/NOTICE.md)

## Licenses

[Peat](https://github.com/MacPeat/Peat) and this [Hugo website](https://github.com/MacPeat/peat-website) use GPL-3.0. The icon and screenshot come from Peat. Game artwork and trademarks belong to their owners.

[Third-party notices](https://github.com/MacPeat/Peat/blob/main/Vendor/README.md) · [Data licenses]({{< relref "data" >}})
