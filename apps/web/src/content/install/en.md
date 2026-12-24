---
title: How to install Sons of the Forest mods
seoTitle: "How to install Sons of the Forest mods (2026): step by step"
description: Install SotF Mods Launcher and get mods from inside the game, or set up RedLoader by hand. Step by step, with fixes for antivirus warnings and broken patches.
tldr: Download SotF Mods Launcher, run the installer and press Play in Steam. The launcher opens before the game and installs any mod or modpack from this site together with the mods it needs. RedLoader, the mod loader, is already included. You can also set everything up by hand; the guide covers both ways and the usual problems.
anchors: [check, redloader, mods, verify, antivirus, bepinex, update, dedicated, troubleshooting, oneclick]
nav:
  check: Check your game
  redloader: Install the launcher
  mods: Add mods
  verify: Verify in game
  antivirus: Antivirus warnings
  bepinex: BepInEx or RedLoader?
  update: Update and uninstall
  dedicated: Dedicated servers
  troubleshooting: Troubleshooting
  oneclick: Older installers
faq:
  - q: Do I need to own the game on Steam?
    a: Yes. Mods for Sons of the Forest run on the PC version of the game. RedLoader patches the game files in your Steam installation, so you need the game installed from Steam on Windows (or on Linux and Steam Deck through Proton).
  - q: Can I get banned for using mods?
    a: Sons of the Forest has no anti-cheat, and mods are used openly by the community. In multiplayer, only join or host games with players who agree to use mods, and keep everyone on the same mods and versions.
  - q: Will mods break my save?
    a: Most mods don't touch your save. Mods that add items, buildings or world changes may leave traces if you remove them mid-save; the mod page says whether a mod is safe to remove. Back up your save folder before trying big mods.
  - q: Why does nothing happen after I install a mod?
    a: Usually the launcher or RedLoader is not installed, the mod was extracted into the wrong folder, a required library is missing, or the mod was made for BepInEx. Follow the checks in the troubleshooting section, starting with the RedLoader console.
  - q: Where are my game files?
    a: In Steam, right-click Sons of the Forest, choose Manage and then Browse local files. The folder that opens contains SonsOfTheForest.exe; RedLoader and your mods go there.
  - q: Do mods work after a game update?
    a: Not always. A game patch can break RedLoader or individual mods until they are updated. Check the mod page, its comments and reviews to see whether it works on the current game version.
---

# Check your game

Mods work with the **PC version of Sons of the Forest on Steam** (Windows, or Linux and Steam Deck through Proton). Update the game in Steam before you start: the launcher and most mods follow the latest patch.

Find your game folder: in Steam, right-click **Sons of the Forest**, then choose **Manage** and **Browse local files**. The folder that opens contains `SonsOfTheForest.exe`. Usually it is:

`C:\Program Files (x86)\Steam\steamapps\common\Sons Of The Forest`

> [!TIP]
> Just had a game update? Check the mod page, its comments and reviews to see whether the mod already works on the new version.

# Install the launcher

Every mod on SOTF Mods needs RedLoader, the mod loader made for Sons of the Forest. SotF Mods Launcher already includes it, so the launcher is the only thing you install.

## Option A: SotF Mods Launcher (recommended)

1. Download the installer from the [launcher page](/launcher).
2. Run `SotF-Mods-Launcher-Setup.exe`. It finds the game in any Steam library, installs Visual C++ if it is missing and downloads the launcher.
3. Press **Play** in Steam. The launcher opens before the game. The first start takes a few minutes while RedLoader prepares the game; after that the menu appears in about a second.

## Option B: RedLoader by hand

1. Download the latest `RedLoader.zip` from the [official RedLoader releases](https://github.com/ToniMacaroni/RedLoader/releases).
2. Extract everything into your game folder, next to `SonsOfTheForest.exe`.
3. Launch the game once. RedLoader opens a console window and creates its folders: `_RedLoader`, `Mods` and `Libs`.

> [!WARNING]
> Only download the launcher from this site or its GitHub page, and RedLoader from its official GitHub page. Copies on other sites may be outdated or tampered with.

# Add mods

**With the launcher:** open **MODS**, find the mod and install it. The mods it needs are installed with it. On this site, the install button of a mod or modpack opens it straight in the launcher.

**By hand:**

1. On the mod page, read **Requirements** and install every required library first.
2. Click **Download** and open the `.zip`.
3. Extract it into your game folder, keeping the folders inside the zip. Mod files end up in `Mods` (a `.dll`, often with a folder of the same name) and libraries in `Libs` when they ship one.
4. If the zip contains only a `.dll`, put it directly in the `Mods` folder.

> [!IMPORTANT]
> Mods for dedicated servers go in the server's own folder, not in the game folder. See [Dedicated servers](#dedicated).

# Verify in game

1. Launch the game from Steam as usual. In the launcher, check that the mod is installed and turned on in your profile. With RedLoader by hand, its console opens next to the game and lists every mod it loads; errors appear in red.
2. On the title screen, press **F1** to open the RedLoader panel and check that your mods are listed. Mods with settings show them there.
3. Start or load a game and try the mod.

If a mod is missing from the list, go to [Troubleshooting](#troubleshooting).

# Antivirus warnings (false positives)

Some antivirus tools and Windows SmartScreen flag the launcher, RedLoader or a mod. Mod loaders inject code into the game, which is what heuristics look for, so warnings are common even for clean files.

Before you trust a file:

- **Download only from the official source**: the mod page on SOTF Mods, or the official GitHub releases of the launcher and RedLoader.
- **Compare the checksum.** Each version on SOTF Mods lists the file's SHA-256. On Windows, run `Get-FileHash .\file.zip` in PowerShell (or `certutil -hashfile file.zip SHA256`) and compare the result.
- **Check the scan.** Every published version is scanned with VirusTotal; the report is linked on the version page. You can also upload the file to [VirusTotal](https://www.virustotal.com) yourself.

If everything matches, you can restore the file from quarantine and add an exclusion **for the game folder only**. Never turn your antivirus off completely. If something looks wrong, report the mod from its page: moderators review reports quickly.

# BepInEx or RedLoader?

SOTF Mods lists mods for **RedLoader**. Mods made for BepInEx (common on other sites) need a different loader: placed in RedLoader's folders they simply do nothing and show no error.

- Check that a mod says it is made for RedLoader before installing it.
- Don't install both loaders at once. If you used BepInEx before, remove its files from the game folder (`BepInEx`, `doorstop_config.ini` and `winhttp.dll`).

# Update and uninstall

**Update a mod:** the launcher shows the updates of your mods and installs them. By hand, download the new version and overwrite the old files. Read the changelog first: some updates need a new library or a fresh config.

**Update the launcher or RedLoader:** the launcher updates itself. By hand, extract the new release over the old one. After a game patch, if the game no longer starts, wait for a new RedLoader release.

**Remove a mod:** remove it in the launcher, or delete its `.dll` and its folder from `Mods`. Check the mod page first: some mods are not safe to remove mid-save.

**Remove RedLoader completely:** delete `_RedLoader`, `Mods` and `Libs` and the other files the RedLoader zip added next to `SonsOfTheForest.exe`, then in Steam open **Properties**, then **Installed files**, and choose **Verify integrity of game files**.

# Dedicated servers

RedLoader also runs on the Sons of the Forest dedicated server.

1. Install RedLoader into the server folder (the one with `SonsOfTheForestDS.exe`), the same way as the manual installation.
2. Only install mods whose page says they support dedicated servers, into the server's `Mods` folder.
3. Check each mod's multiplayer note: some are needed only on the server, others on every player's game too. Everyone must use the same versions.

Many game-server hosts offer RedLoader as a one-click option in their panel. If yours doesn't, upload the files with its file manager or FTP.

# Troubleshooting

## Nothing happens: no console, no mods

The launcher or RedLoader is not running. Make sure their files are next to `SonsOfTheForest.exe` (not in a subfolder), that you launched the game from Steam, and that your antivirus didn't quarantine them. Run the installer again if in doubt.

## The game crashes or closes on start

This usually follows a game update. Look through the [RedLoader releases](https://github.com/ToniMacaroni/RedLoader/releases) for a version that supports the new game build. To find a faulty mod, move all mods out of `Mods` and add them back a few at a time.

## A mod is not in the list

The mod is probably in the wrong folder, missing a required library, or made for BepInEx. Read the red lines in the RedLoader console: they name the missing file or library.

## Windows protected your PC

SmartScreen warns about programs it hasn't seen often. If you downloaded the installer from the [launcher page](/launcher), click **More info** and then **Run anyway**. See [Antivirus warnings](#antivirus).

## The installer can't find the game

Install by hand: the [launcher page](/launcher) has a zip that you extract into the folder with `SonsOfTheForest.exe`.

## Players can't join or things desync in multiplayer

Joining a server from the launcher installs the exact mod versions that server runs. Without it, everyone must run the same mods and versions, unless a mod says only the host needs it. Compare your mod lists and update to the same versions.

# Older installers and managers

The old **SOTF Mods One-Click** installer (`sotfmodsoneclick-setup`) no longer works with the site. If you installed it, uninstall it from **Windows Settings**, in **Apps**.

[SotF Mods Launcher](/launcher) replaces it and SotF Mods Manager. The mods you already have become the launcher's Default profile. [RedManager](https://github.com/ToniMacaroni/RedManager/releases), the mod manager by the developer of RedLoader, still works if you prefer it.
