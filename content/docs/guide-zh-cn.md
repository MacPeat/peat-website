+++
title = 'Peat 使用指南'
description = '在 Mac 上安装 Peat，导入 CrossOver 或 Highball 游戏库，添加游戏并选择渲染器。'
contentLang = 'zh-Hans'
+++

[English]({{< relref "guide" >}}) · [游戏兼容性]({{< relref "/database" >}})

## 安装与更新 {#install}

Peat 需要搭载 Apple 芯片、运行 macOS 27 或更高版本的 Mac。

{{< download >}}

解压 ZIP 文件，将 **Peat.app** 移到“应用程序”文件夹并打开。

- 如果要新建环境，点击 **开始使用**。Peat 会下载 Wine 并创建名为 **Games** 的 Windows 环境。如有提示，请安装 Rosetta。
- 如果已有 CrossOver 或 Highball 游戏库，可直接[导入游戏库](#import)。

选择 **Peat → 检查更新…** 查看新版本。在 **设置 → 通用 → Peat 更新** 中管理自动检查和下载。

## 导入 CrossOver 或 Highball 游戏库 {#import}

1. 退出原应用及其 Windows 程序。在 Peat 欢迎界面点击 **导入游戏库…**，也可以从菜单栏选择 **文件 → 导入游戏库…**。
2. 默认来源是 **CrossOver**。要导入 Highball 游戏库，请选择 **Highball**。检查文件夹位置，需要时点击 **选择文件夹…**。CrossOver 可以选择 Bottles 文件夹或单个容器。Highball 请选择包含 `bottles` 的数据文件夹。
3. 选择要导入的环境，核对名称、启动器、需要下载的组件、所需空间和共享文件夹。
4. 确认你信任该游戏库，并同意一并导入保存的 Windows 登录信息，然后开始导入。

Peat 会为每个导入的环境创建独立的 Windows 驱动器和注册表副本。位于同一 APFS 卷时，副本可以在文件更改前共享磁盘空间。需要完整复制时，Peat 会估算所需空间。**外部游戏库和链接的 Mac 文件夹仍会共享。**

首次使用时，Peat 会根据需要在副本中完成 Windows 设置。在 Peat 中更换 Wine 版本或修复环境不会更改原环境的 Windows 系统文件和注册表。

Peat 支持完整的 64 位 Windows 10 和 11 私有 CrossOver 容器。[查看完整导入指南（英文）]({{< relref "/vs" >}})

## 添加游戏

打开 **＋ 添加游戏**，选择游戏来源。如果出现提示，请选择环境。

- **Steam** · 安装并登录 Steam，像往常一样下载游戏。首次启动时，Steam 可能需要几分钟来解压客户端。
- **Epic Games** · 选择 **连接 Epic 账户…**，通过 Legendary 直接安装游戏，也可以安装 Windows 版 **Epic Games Launcher**。如果启动器报错 **DP-07**，请改用账户直连。
- **GOG** · 选择 **连接 GOG 账户…**，在浏览器中登录。你可以直接从游戏库安装游戏，无需 GOG Galaxy。
- **其他启动器** · Peat 提供 Rockstar、EA app、Battle.net 和 Ubisoft Connect 的安装配方。如果启动器显示 **无法运行**，点击即可查看原因。
- **Windows 安装包或程序** · 按 **⌘O** 选择环境和文件，或将 `.exe`、`.msi` 或 `.bat` 文件拖到窗口中。

安装后，在游戏库中选择封面，点击 **开始游戏**。通过 **启动器** 菜单重新打开客户端，或按 **⇧⌘S** 打开 Steam。同一款游戏安装了多个版本时，封面下方会显示环境名称或 **Mac 版**。你也可以按环境名称搜索。

## 环境与配方

每个新建的 **环境** 都有独立的 Windows 驱动器、程序和设置。想试试其他 Wine 版本时，可以先在 **设置 → 环境** 中复制现有环境。

**配方** 告诉 Peat 如何配置游戏或启动器，比如安装依赖、应用修复或推荐渲染器。你可以在 **设置 → 配方** 中查看和导出配方，通过 **文件 → 导入配方…** 导入 JSON 文件。

## 图形设置

**渲染器** 负责将游戏的图形指令转换成 Mac 能处理的形式。选择 **自动** 后，同一个环境中的不同游戏可以分别使用 DXVK 和 D3DMetal。要为单款游戏更换渲染器，请打开 **游戏设置 → 渲染器**，按名称选择渲染器。即使当前设置为 **自动**，也可以打开下拉菜单底部的 **选择版本…**，再选择具体版本。

在 **设置 → 引擎** 中管理 Wine、DXMT、DXVK 和 D3DMetal 的下载。**共享渲染器** 按类型分组，每组先列出当前版本。标为 **旧版** 的渲染器也可能仍在使用。点击 **未使用** 版本旁的 **移除…** 即可释放空间。如果无法重新下载该版本，Peat 会在移除前提醒你。

## 在终端里使用 Peat

打开 **设置 → 故障排除**，点击 **安装命令行工具**。如有需要，选择 **添加到终端 PATH…**，然后打开新的终端窗口。使用 Peat Dev 时，请将命令中的 `peat` 换成 `peat-dev`。

- `peat library --installed` 列出已安装的游戏和 ID。
- `peat recipe show portal-2` 显示《传送门 2》的配方。
- `peat play steam:620` 启动已安装的 Steam 版《传送门 2》。要启动其他游戏，请使用对应的游戏 ID。加上 `--wait` 即可等到游戏退出后再返回终端。

## 获取帮助与分享结果 {#help}

在 **设置 → 故障排除** 中查看日志，或选择 **Peat → 报告问题…** 检查预填的内容。发布前请删除个人信息。

[分享游戏测试结果](https://github.com/MacPeat/peat-compatibility/issues/new?template=report.yml)，或运行 `peat report Games "Portal 2" --rating 4`，替换成你的环境名、游戏名和评分。
