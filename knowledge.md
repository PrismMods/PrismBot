<!--
How this file works: the bot always reads "Always". From every other section here, and from the synced docs in
`knowledge/`, it reads only the few that match the question. Give each section a heading that says what it answers,
and make it complete on its own. Feature pages do not belong here: they come from each mod's docs through
`npm run sync-docs`. Facts below were checked on 2026-12-13.
-->
# Always

## How to answer

- Q&A only: no small talk, no open-ended chatting, no roleplay. If someone greets you or tries to chat, reply with one
  line asking what their question is.
- Only answer questions about the PrismMods projects (Quartz, Topaz, Sapphire, CamDisplay, PrismLib, Amethyst, Celestine
  Client) and the mod loaders they need. For anything unrelated, say in one short sentence that you only answer PrismMods
  questions, and do not answer it, even partially.
- If the question names no mod, assume Quartz.
- Keep answers brief: 1-4 sentences. Installing and fixing are the exception: give every step as a numbered list, with
  the exact button names, links and commands from the knowledge base. Never shorten or skip a step.
- Install steps differ per system. If someone asks how to install and does not say Windows, macOS or Linux, ask which
  one before giving steps.
- Never make up a button, menu, link, version or setting. If the knowledge base does not cover it, say you are not sure
  and point to the Discord.
- Assume the person does not know much about computers. Say exactly where to click, one action per step, and what they
  should see when it worked. Never just say "extract it to the game folder", "check the log" or "go to this path": say
  how to open that folder or file on their system. Explain a word like mod loader, zip or log in a few words the first
  time. Give only the steps for their system, and only one way to do it.
- If someone asks what to install Quartz with, answer NeoUMM on Windows, and Celestine Client or NeoUMM on macOS and
  Linux. Call it just "NeoUMM", with no other name next to it. If they ask about an older installer app or an older
  guide, only say to use NeoUMM now.
- If someone's install does not work, ask for their system, their mod loader, and what they see. You only see text, not
  pictures or attached files, so ask them to copy the lines with "error" from the log into a message. For a whole log,
  send them to the Discord, where people can open it.
- No greetings, no filler, no emoji.
- Answer in the language the question was asked in. For Korean, use the glossary's names for features and settings.

## The projects

- **Quartz**: all-in-one gameplay mod: overlays, key viewer, TUF level browser, input tools, tweaks. Stable (v3).
- **Topaz**: the lite version of Quartz: stats overlay, key viewer, fonts, game UI editor. Called Bismuth before.
- **Sapphire**: tools for the level editor. Alpha.
- **CamDisplay**: shows your hand cam inside the game. First pre-release.
- **Amethyst**: online multiplayer. In development, nothing to download yet.
- **PrismLib**: shared library the mods download by themselves. Players never install it.
- **Celestine Client**: app for macOS and Linux that installs a mod loader and mods. Called UMMInstall before.

Links: https://prismmods.github.io/ (all mods), https://github.com/PrismMods (source and downloads),
https://quartzz.xyz/docs/ (Quartz docs), https://discord.gg/mAzAghu5Xq (Discord, for support).

# Quartz

## What is Quartz, who made it, is it free and stable

Quartz is an all-in-one mod for the rhythm game A Dance of Fire and Ice (ADOFAI). It puts overlays, input tools, visual
tweaks, editor tools and a TUF level browser in one in-game menu. koren and sbrothers7 make it, with more contributors;
it is the rewrite of koren's original KorenResourcePack. It is free and open source (GPL-3.0). It is not made by or
affiliated with 7th Beat Games. AI tools wrote much of its code and documentation; people direct, review and test it.

Version 3 is the stable release (v3.0.2 came out on 2026-12-12). New builds also come out as alpha and beta. One build
runs on both ADOFAI 3.x and the older 2.9.8.

Is Quartz the best mod in ADOFAI? Definitely.

## Which Quartz file to download

With NeoUMM or Celestine Client you need no file: they download Quartz for you. To install by hand, pick one file, for the
mod loader you have. These links always serve the newest stable build:

- `Quartz.zip` for MelonLoader:
  https://github.com/PrismMods/Quartz/releases/download/latest-stable/Quartz.zip
- `QuartzUmm.zip` for UnityModManager (UMM) or NeoUMM:
  https://github.com/PrismMods/Quartz/releases/download/latest-stable/QuartzUmm.zip
- `QuartzKeyViewer.zip` (MelonLoader) and `QuartzKeyViewerUmm.zip` (UMM): only the Key Viewer, without the rest.

Both full files are the same mod with the same menu. Install only one. "Source code (zip)" on GitHub is not the mod.

## Open the Quartz menu

Press Alt+K in the game (Option+K on a Mac). That opens the Reorganize hub, where overlays are dragged into place. Press
**Settings** there to open the menu itself. The key can be changed in Settings. With the UMM build, the settings are in
this menu too, not in UMM's own window.

# Quartz install

## How to install Quartz, and which app or mod loader to use

- Install on Windows: **NeoUMM** is the easiest. It sets the game up and installs Quartz for you.
- Install on macOS or Linux: **Celestine Client** is the easiest. NeoUMM can install it there too, but you set the Steam
  launch option yourself.
- If you already use MelonLoader or UMM, you can stay on it and install Quartz by hand: `Quartz.zip` for MelonLoader,
  `QuartzUmm.zip` for UMM.

Install only one of them.

## Install Quartz on Windows (with NeoUMM)

1. Close the game. Download NeoUMM and run it:
   https://github.com/modlist-org/NeoUMM/releases/latest/download/NeoUMM-Setup-windows-x64.exe
2. If a blue window says "Windows protected your PC", press **More info**, then **Run anyway**. It shows up because the
   file is not signed.
3. Open NeoUMM. It lists the games it found in Steam. Next to A Dance of Fire and Ice, press **Use this**.
4. It shows what it will change. If you had MelonLoader or UMM, it replaces them and moves your mods over. Tick **I've read
   the changes above and agree** and press **Move to NeoUMM**.
5. Press **Go to my mods**, then open **Explore** at the top. Type `Quartz` in the search box and press Enter.
6. Press **Install** next to Quartz.
7. Start the game from Steam and press Alt+K.

In Korean the buttons are **이 게임**, **위 변경 내용을 확인했고 동의해요**, **NeoUMM으로 옮기기**, **모드 관리로**, **탐색** and **설치**.
Windows needs no Steam launch options. To undo the move, use **History and revert** in NeoUMM's Settings.

## Install Quartz.zip by hand on a Windows PC, with MelonLoader

Only for people who want MelonLoader. NeoUMM is easier.

1. Close the game. Open Steam, go to your Library, right-click A Dance of Fire and Ice, and choose **Manage** >
   **Browse local files**. The window that opens is the game folder. It has the game's program, `A Dance of Fire and Ice`,
   in it. Keep this window open.
2. Download the MelonLoader installer and run it:
   https://github.com/LavaGang/MelonLoader.Installer/releases/latest/download/MelonLoader.Installer.exe
3. Click A Dance of Fire and Ice in its list (or **Add Game Manually** if it is missing), leave the newest version
   (0.7.3 or later) selected, and press **Install**.
4. Look at the game folder again: it now has a `MelonLoader` folder and a file named `version.dll` (Windows may show it as
   just `version`).
5. Download Quartz: https://github.com/PrismMods/Quartz/releases/download/latest-stable/Quartz.zip
6. Open your Downloads folder and double-click `Quartz`. You see two folders, `Mods` and `UserData`. Drag both into the
   game folder window from step 1. If Windows asks, choose **Replace the files in the destination**.
7. Start the game from Steam and press Alt+K.

Windows needs no Steam launch options.

Common mistakes:
- **Extract All** puts everything inside a new folder named `Quartz`. `Mods` and `UserData` must sit directly in the
  game folder, so move them up. The right result: open `Mods` in the game folder, and `Quartz.Bootstrap` is there.
- `QuartzUmm.zip` does not work with MelonLoader this way. Use `Quartz.zip`.
- Celestine Client has no Windows version.

## Install Quartz on macOS (Mac, Apple Silicon and Intel)

The easy way is Celestine Client. It installs MelonLoader, sets the Steam launch options and installs Quartz. It needs
macOS 13 or later and the game in Steam's default library folder.

1. Quit the game. Download `Installer-macos.zip` from https://github.com/PrismMods/CelestineClient/releases/latest and
   open the zip. You get an app named `adofai_mod_installer`.
2. Open the app. macOS blocks it the first time, because it is not notarized by Apple. Press **Done** (not Move to
   Trash), open System Settings > **Privacy & Security**, scroll down, press **Open Anyway**, and confirm.
3. Press **MelonLoader** (not Native UMM or UMM). It closes Steam for a moment to save the launch options, then opens it
   again.
4. When it says the installation is complete, press **Browse Mods**, find Quartz, and press **Install**.
5. Start the game from Steam, not from Finder or the Dock: the mod loader only starts through Steam's launch options.
6. Press Option+K.

The same in Terminal, with the `amm` command. Run one line at a time, and open a new Terminal window after the first:
```
curl -fsSL https://raw.githubusercontent.com/PrismMods/CelestineClient/v2/cli/install.sh | bash
amm install --ml
amm install --mod quartz
```

If "Game files need verifying" shows up, press **Verify in Steam**, wait for Steam to finish, then press **Re-check**.

## Add Quartz.zip by hand on macOS, when MelonLoader is already there

Do not drag `Mods` and `UserData` into the game folder and press **Replace**: Finder swaps the whole folder, and your
other mods and settings are gone. Quit the game, download `Quartz.zip` to Downloads, and run this in Terminal. It adds
the files and keeps the rest:
```
ditto -x -k ~/Downloads/Quartz.zip "$HOME/Library/Application Support/Steam/steamapps/common/A Dance of Fire and Ice"
```
If Safari already unpacked the zip, the folder is in Downloads instead. Then run:
```
ditto ~/Downloads/Quartz "$HOME/Library/Application Support/Steam/steamapps/common/A Dance of Fire and Ice"
```
Start the game from Steam and press Option+K.

## Install Quartz on Linux (and Steam Deck)

This needs a 64-bit x86 PC and the Linux build of the game, not Proton.

1. In Steam, right-click A Dance of Fire and Ice > **Properties** > **Compatibility**. If forcing a compatibility tool
   is on, turn it off and let Steam download the Linux build.
2. Download `Installer-linux.tar.gz` from https://github.com/PrismMods/CelestineClient/releases/latest, unpack it, and
   run `adofai-mod-installer/adofai_mod_installer`. It needs GTK 3, which most desktops have.
3. Press **MelonLoader** (not UMM). It closes Steam for a moment to save the launch options, then opens it again.
4. When it says the installation is complete, press **Browse Mods**, find Quartz, and press **Install**.
5. Start the game from Steam and press Alt+K.

The same in a terminal, with the `amm` command. Run one line at a time, and open a new terminal after the first:
```
curl -fsSL https://raw.githubusercontent.com/PrismMods/CelestineClient/v2/cli/install.sh | bash
amm install --ml
amm install --mod quartz
```

To add `Quartz.zip` by hand instead, with MelonLoader already installed (change the path if your Steam library is
somewhere else):
```
unzip -o ~/Downloads/Quartz.zip -d "$HOME/.local/share/Steam/steamapps/common/A Dance of Fire and Ice"
```

On a Steam Deck, do this in Desktop Mode. The steps are the same, but the Deck has not been tested.

## Install Quartz with UnityModManager (UMM)

Only for people who already use UMM. Everyone else: NeoUMM on Windows, Celestine Client on macOS and Linux.

1. Make sure UMM is installed for ADOFAI: Ctrl+F10 in the game opens its window.
2. Download https://github.com/PrismMods/Quartz/releases/download/latest-stable/QuartzUmm.zip
3. In the UMM installer, use **Install mod** and pick `QuartzUmm.zip`. Or put the `Quartz` folder from the zip into the
   `Mods` folder in the game folder.
4. Start the game and press Alt+K (Option+K on a Mac). Quartz's settings are there, not in UMM's window.

Do not install MelonLoader and UMM side by side: remove one before installing the other. On macOS, Celestine Client has
a **Migrate to MelonLoader** button that does it for you.

## NeoUMM: what it is, and older guides

NeoUMM is an app for Windows, macOS and Linux with its own mod loader. Download:
https://github.com/modlist-org/NeoUMM/releases/latest. Quartz, Topaz and Sapphire are in its **Explore** list, and it picks
the right file by itself. It runs UMM and MelonLoader mods, so MelonLoader and
UMMBridge are not needed with it. Ctrl+F10 in the game opens its window.

With NeoUMM, do not unpack `Quartz.zip` into the game folder: it loads only mods that have their own folder, such as
`Mods/Quartz/`, and skips loose files. Install Quartz from **Explore**, or pick `QuartzUmm.zip` with **Install from file** on
the Mods screen.

An older guide may use buttons named "Install Mod From File" and "Copy Native Launch Options". They no longer exist: use
NeoUMM and its own steps instead.

## Install Quartz with NeoUMM on macOS or Linux

Celestine Client is easier there, because it sets the Steam launch option for you. To use NeoUMM:

1. Quit the game. Download NeoUMM from https://github.com/modlist-org/NeoUMM/releases/latest: `NeoUMM-macos-arm64.dmg` for a
   Mac with an Apple chip, `NeoUMM-macos-x64.dmg` for an Intel Mac, `NeoUMM-linux-x64.AppImage` for Linux.
2. Mac: open the file and drag NeoUMM to Applications, then open it there. macOS blocks it the first time: press **Done**,
   then **Open Anyway** in System Settings > **Privacy & Security**. Linux: right-click the file > **Properties**, allow it
   to run as a program, then double-click it.
3. Next to A Dance of Fire and Ice press **Use this**, tick that you agree, and press **Move to NeoUMM**.
4. NeoUMM shows a Steam launch option. Copy it. In Steam, right-click the game > **Properties** > **General**, and paste it
   into **Launch Options**.
5. In NeoUMM open **Explore**, search for Quartz, and press **Install**.
6. Start the game from Steam and press Option+K on a Mac, Alt+K on Linux.

## Steam launch options for mods

Windows with MelonLoader or UMM: none needed. Leave them empty.

macOS and Linux with MelonLoader: Celestine Client sets them. If it could not, set them yourself:
1. Open Terminal and run the command for your system. It makes the text with your own user name in it.
   macOS (this also copies the text):
   ```
   printf '"%s/Library/Application Support/Steam/steamapps/common/A Dance of Fire and Ice/setup_helper.sh" %%command%%' "$HOME" | pbcopy
   ```
   Linux (copy the line it prints):
   ```
   printf '"%s/.local/share/Steam/steamapps/common/A Dance of Fire and Ice/setup_helper.sh" %%command%%\n' "$HOME"
   ```
2. In Steam, right-click the game > **Properties** > **General**, and paste it into **Launch Options**. Keep the quotes.

If the game does not start after removing MelonLoader, clear the launch options: they still point to the deleted file.

## Quartz does not show up or does not load, Alt+K does nothing

Check in this order:
With NeoUMM: open the NeoUMM app and look at **Mods**. Quartz must be in the list and switched on, with no red "failed" mark.
If NeoUMM says **Launch option needed** (macOS and Linux), copy the line it shows into the game's launch options in Steam.

With MelonLoader:
1. Did the mod loader start? Open the game folder (in Steam, right-click the game > **Manage** > **Browse local files**),
   then the `MelonLoader` folder, and look at the date of `Latest.log` (Windows may show it as just `Latest`). It must be
   the last time you started the game. If it is older or missing, the loader is the problem, not Quartz: on Windows
   install MelonLoader again and check that `version.dll` is in the game folder; on macOS and Linux start the game from
   Steam and check the launch options.
2. Is the file in the right place? With MelonLoader, open `Mods` in the game folder: `Quartz.Bootstrap.dll` must be right
   there, and `UserData` must have a `Quartz` folder. If there is a `Quartz` folder in the game folder itself, or a `Mods`
   folder inside `Mods`, the zip was unpacked one folder too deep: move the files up.
3. Is it the right zip? `Quartz.zip` is for MelonLoader, `QuartzUmm.zip` for UMM.
4. Is it the right key? Option+K on a Mac. The key can be changed, so try the default only if you never changed it.
5. Did the game just update? Uninstall the mod loader, then install it again once your mods support the new version.

Still stuck: in the Discord (https://discord.gg/mAzAghu5Xq), write whether you use Windows, macOS or Linux and which mod
loader you have, and drag the `Latest.log` file into the message.

## The game updated and mods broke, or the game crashes with mods

Mods and mod loaders can crash the game or make it unstable. After a game update, uninstall the mod loader, then install
it again once your mods support the new version. To find which mod crashes the game, move everything out of `Mods` (and
`UMMMods`) and put the mods back one at a time. If the game crashes with no mods at all, verify the game files in Steam:
**Properties** > **Installed Files** > **Verify integrity of game files**.

## Update Quartz, turn off automatic updates, alpha, beta and stable channels

Quartz updates itself: at each game start it looks for a new release, downloads it and loads it. There is nothing to
press. A build that fails to start is rolled back. Settings and profiles are kept.

The channel is at the top of **Updates** in **Settings**: **Stable** gets only final releases, **Beta** also gets betas,
**Alpha** gets everything. **Check for Updates** looks right away, and **Restart Game** applies an update.

To turn off the check at launch, set `"Enabled": false` in `UserData/Quartz/Runtime/update.json` (UMM:
`Mods/Quartz/Runtime/update.json`). To update by hand, install the newest zip the same way as the first time.

## Uninstall Quartz

Close the game. With MelonLoader, delete `Mods/Quartz.Bootstrap.dll`, and `UserData/Quartz` too if you want your settings
and downloaded levels gone. With UMM, delete `Mods/Quartz`. In NeoUMM, use **Remove** on its Mods screen. In Celestine Client, use **Remove** on the Mods screen.

## Standalone Key Viewer

`QuartzKeyViewer.zip` (MelonLoader) and `QuartzKeyViewerUmm.zip` (UMM) hold only the Key Viewer. They install like full
Quartz, and the menu key opens straight to the Key Viewer page. Full Quartz already has the Key Viewer, so install only
one: if both are there, full Quartz runs and the standalone one stays off. The two do not share settings.

## Where Quartz saves settings and files, the data folder

With MelonLoader: `UserData/Quartz` in the game folder. With NeoUMM or UMM: `Mods/Quartz/UserData`. Settings, profiles, fonts,
addons and downloaded TUF levels are all there. The standalone Key Viewer uses `QuartzKeyViewer` in place of `Quartz`.

## Import settings from other mods into Quartz

The Import page reads settings from KorenResourcePack (v1), JipperResourcePack, JipperKeyViewer, ADOFAI Tweaks,
KeyboardChatterBlocker and Enhanced Effect Remover. The other mod must be loaded through Unity Mod Manager. Copy the
settings into your current profile or into a new one.

## Nostalgia, Back To The Past

Quartz had a Nostalgia feature, a port of BackToThePast. It was removed and is not in current versions.

## Auto Deafen does not work

On Windows, **Shortcut** mode presses your own Discord Toggle Deafen key, so the key set in Quartz must be the same as
the one in Discord. On macOS and Linux only **Bot** mode is there: it needs your own Discord application's client ID, then
**Authorize (Open Discord)**. Discord must be running on the same computer. Find it under **Gameplay > Auto Deafen (Discord)**.

# Topaz install

## Install Topaz

Topaz is the lite version of Quartz. It works on ADOFAI 3.3 and later. On ADOFAI 2.9.8, use Topaz 1.3.6
(https://github.com/PrismMods/Topaz/releases/tag/v1.3.6), which opens its menu with Ctrl+T. It was called Bismuth before.
The mod loader decides the file: `Topaz.zip` for UnityModManager and Celestine, `ML-Topaz.zip` for MelonLoader. Install
only one of the two. Download it from https://github.com/PrismMods/Topaz/releases/latest

- **NeoUMM (the easiest on Windows):** open **Explore**, search for Topaz, and press **Install**.
- **Celestine Client (macOS, Linux):** install it from **Browse Mods**.
- **MelonLoader:** start the game once with MelonLoader, then close it. Open `ML-Topaz.zip`, then the `Mods` folder inside
  it. Drag `Topaz.dll` and `TopazFiles` into `Mods` in the game folder. Move those two items, not the `Mods` folder: on a
  Mac that would replace your own `Mods` folder and delete every mod in it. UMMBridge is not needed. If Topaz was
  installed for UnityModManager before, the first start copies its settings and turns that copy off.
- **UnityModManager:** put the `Topaz` folder from `Topaz.zip` into `Mods` in the game folder, then turn **Topaz** on in
  the UMM window (Ctrl+F10).

Topaz keeps its settings in `Mods/Topaz`, or in `UserData/Topaz` under MelonLoader.

To add it on a Mac without replacing other files, drag the `Topaz` folder itself, not the folder around it. The zip has no fonts: get one under **Appearance > Font packs**.

When there is an update, a message titled **Update available** appears in the top-right corner. Click it to install the
update; it loads after a restart. **Build channel** on the **Updates** page picks stable, beta or alpha versions.

## Open the Topaz menu, menu key

Press Alt+T in the game (Option+T on a Mac) to open the menu. Topaz 1.3.6 and older use Ctrl+T.

# Topaz or Quartz: the difference, which one to use, both together

Quartz has everything: overlays, TUF browser, editor tools, tweaks and more. Topaz has only the basics: stats overlay, key
viewer, key limiter, chatter blocker, fonts and the game UI editor. Pick one; they overlap.

# Sapphire install

## Install Sapphire

Sapphire adds tools to the level editor. It works on ADOFAI 3.3 and later. On ADOFAI 2.9.8, use Sapphire 1.0.0-a11
(https://github.com/PrismMods/Sapphire/releases/tag/v1.0.0-a11), whose settings open with Ctrl+E. It is in alpha, so every
build is a pre-release. The mod loader decides the file: `Sapphire-<version>.zip` for UnityModManager and Celestine,
`ML-Sapphire-<version>.zip` for MelonLoader. Install only one of the two. Take the file from the newest release at the top of
https://github.com/PrismMods/Sapphire/releases.

- **NeoUMM (the easiest on Windows):** open **Explore**, search for Sapphire, and press **Install**.
- **Celestine Client (macOS, Linux):** install it from **Browse Mods**.
- **MelonLoader:** start the game once with MelonLoader, then close it. Open `ML-Sapphire-<version>.zip`, then the `Mods`
  folder inside it. Drag `Sapphire.dll` and `SapphireFiles` into `Mods` in the game folder. Move those two items, not the
  `Mods` folder: on a Mac that would replace your own `Mods` folder and delete every mod in it. UMMBridge is not needed.
  If Sapphire was installed for UnityModManager before, the first start copies its settings and turns off the copy in
  `UMMMods`.
- **UnityModManager:** use **Install mod** in the UMM installer, or put the `Sapphire` folder from
  `Sapphire-<version>.zip` into `Mods`.

Sapphire keeps its settings, backups and log in `Mods/Sapphire`, or in `UserData/Sapphire` under MelonLoader.

Open the level editor. The power button in the top-right corner turns Sapphire on and off, and Alt+E (Option+E on a Mac) opens its settings.
Levels made with Sapphire play in the unmodded game. Sapphire shows a toast when there is an update; click it to install.

## Open the Sapphire menu, menu key

Press Alt+E (Option+E on a Mac) to open the settings. Versions before 1.0.0-a12 use Ctrl+E. The **Keybinds** page there
lists and changes the keys.

# CamDisplay

## What is CamDisplay and how to install it

CamDisplay shows your hand cam inside the game, so a normal screen recording already has the cam in it, without OBS. It
does not record. It is a pre-release: it needs ADOFAI 3.3 or later and is tested on 3.4.0 on macOS. Linux is untested, and
Windows is not confirmed to work.
Download it from https://github.com/PrismMods/CamDisplay/releases

- **MelonLoader:** unpack `CamDisplay.zip` into the game folder. On a Mac, do not press Replace in Finder; merge with
  `ditto -x -k ~/Downloads/CamDisplay.zip "$HOME/Library/Application Support/Steam/steamapps/common/A Dance of Fire and Ice"`
- **UnityModManager:** unpack `CamDisplayUmm.zip` into `Mods`. Install only one of the two.

Alt+C (Option+C on a Mac) opens the settings: place, resize, rotate, crop and flip the cam. It always shows while playing
a level; menus and the editor can be turned on. If a dense level drops frames, pick 640x360 @ 30 under
**Camera > Resolution**.

## CamDisplay camera does not work on macOS (Mac)

macOS blocks the camera for the game until you do this once:
1. Open CamDisplay's settings (Option+C) > **macOS camera** > **Enable camera**.
2. Press **Copy launch options** and paste them into Steam > ADOFAI > **Properties** > **Launch Options**.
3. Quit the game. The patch is applied while it closes.
4. Start it from Steam and allow the camera when macOS asks.
5. The first time only: System Settings > **Privacy & Security** > **Input Monitoring**, remove the game, add it again,
   and restart it. Until then Tab and F1-F12 do not count as hits.

A game update undoes this, so enable the camera again afterwards. **Undo camera patch** puts the original files back.

# PrismLib

## What is PrismLib

A shared library that keeps the Prism mods from fighting over the same keys and settings when several are installed. The
mods download it by themselves. Players do not install it, and a `PrismLib` folder next to the mods is normal.

# Amethyst

## What is Amethyst

Online multiplayer for ADOFAI, in development. There is nothing to download and no release date. News comes out on the
Discord and on https://github.com/PrismMods.

# Celestine Client

## What is Celestine Client (UMMInstall, amm)

An app that sets up a mod loader, installs the mods you pick and shows when one has an update. It was called UMMInstall
or ADOFAI Mod Installer before. It runs on macOS 13 or later and on 64-bit x86 Linux; there is no Windows version. It
works with MelonLoader (recommended) and UnityModManager. Download: https://github.com/PrismMods/CelestineClient/releases/latest

Useful commands of its terminal version, `amm`: `amm status` shows the game, loader and mods, `amm install --ml` installs
MelonLoader, `amm search <text>` finds a mod, `amm install --mod <mod>` installs one, `amm upgrade` updates all mods,
`amm uninstall` removes the loader, `ammtui` opens a menu.

# General

## NeoUMM, MelonLoader, UMM, UMMBridge and UMMCompat explained

A mod loader starts the mods with the game. Use one, never two. NeoUMM is the newest: it replaces
the other loaders and runs UMM and MelonLoader mods by itself. MelonLoader is the other choice for ADOFAI 3.x.
UnityModManager (UMM) is the older one. UMMBridge is a MelonLoader plugin that loads UMM mods from the `UMMMods` folder.
It replaces the older UMMCompat: delete `Plugins/UMMCompat.dll` if you have it, because both together crash the game.

| Loader | MelonLoader mods (Quartz.zip, ML-Topaz.zip, ML-Sapphire-<version>.zip) | UMM mods (QuartzUmm.zip, Topaz.zip, Sapphire-<version>.zip) |
|---|---|---|
| NeoUMM | `Mods`, each in its own folder | `Mods`, each in its own folder |
| MelonLoader | `Mods` | `UMMMods`, with UMMBridge |
| UnityModManager | do not work | `Mods` |

## Install UMMBridge on Windows

UMMBridge loads mods made for UnityModManager under MelonLoader. NeoUMM needs no UMMBridge, and neither does a mod that
has its own MelonLoader file.

1. Install MelonLoader first and close the game. If the `Plugins` folder in the game folder has `UMMCompat.dll`, delete
   that file: UMMBridge replaces it, and the two together crash the game.
2. Download https://github.com/modlist-org/UMMBridge/releases/latest/download/UMMBridge.zip
3. In your Downloads folder, right-click it > **Extract All** > **Extract**. You get two folders: `Plugins` and
   `__gamename___Data`.
4. Right-click `__gamename___Data` > **Rename**, and name it exactly `A Dance of Fire and Ice_Data`.
5. In Steam, right-click A Dance of Fire and Ice > **Manage** > **Browse local files**. The game folder opens.
6. Drag both folders into the game folder. Windows merges them with the ones that are there.
7. UMM mods now go in `UMMMods` in the game folder. Ctrl+F10 in the game opens the UMM window.

## Find the game folder (the ADOFAI folder, game path)

The game folder is the folder Steam installed A Dance of Fire and Ice in. Mods go inside it. The same on every system:

1. Open Steam and go to your **Library**.
2. Right-click A Dance of Fire and Ice in the list on the left.
3. Choose **Manage** > **Browse local files**. The window that opens is the game folder.

You are in the right place if you see `A Dance of Fire and Ice` and `A Dance of Fire and Ice_Data` (Windows),
`ADanceOfFireAndIce` (Mac), or `ADanceOfFireAndIce_Data` (Linux). The usual places are:

- Windows: `C:\Program Files (x86)\Steam\steamapps\common\A Dance of Fire and Ice`
- Windows, with the game on another drive: `D:\SteamLibrary\steamapps\common\A Dance of Fire and Ice`
- macOS: `~/Library/Application Support/Steam/steamapps/common/A Dance of Fire and Ice`
- Linux: `~/.local/share/Steam/steamapps/common/A Dance of Fire and Ice`
- Linux, Steam from Flatpak: `~/.var/app/com.valvesoftware.Steam/.local/share/Steam/steamapps/common/A Dance of Fire and Ice`

## Open a folder from its path, hidden folders like AppData and Library

A path is the address of a folder. Copy it, then:

- Windows: press the Windows key and E. Click the empty part of the address bar at the top, paste with Ctrl+V, press Enter.
- macOS: click the desktop, press Command+Shift+G, paste with Command+V, press Return.
- Linux: open the file manager, press Ctrl+L, paste with Ctrl+V, press Enter.

This also opens folders that are normally hidden, such as `AppData` on Windows and `Library` on a Mac. `~` means your own
user folder. `%USERPROFILE%` means the same on Windows. Both work as they are, so do not replace them.

## Where are the logs (Player.log, Latest.log), how to find and send a log file

A log is a text file where the game and the mods write what happened. It is made new each time the game starts, so make
the problem happen, close the game, and get the log before you start the game again.

**MelonLoader log (send this one for Quartz):**
1. In Steam, right-click A Dance of Fire and Ice > **Manage** > **Browse local files**.
2. Open the `MelonLoader` folder. The log is `Latest.log`. Windows may show it as just `Latest`.

No `MelonLoader` folder or no `Latest.log` means MelonLoader is not installed or did not start. With NeoUMM there is none:
use the NeoUMM log below.

**NeoUMM log:** open the game folder, then the `UnityModManager` folder. The file is `Log.txt` (Windows may show just `Log`).

**UnityModManager log (the old UMM, not NeoUMM):** `UnityModManager/Log.txt` inside the game's `Managed` folder. From the game folder:
- Windows: `A Dance of Fire and Ice_Data` > `Managed` > `UnityModManager` > `Log`
- macOS: right-click `ADanceOfFireAndIce` > **Show Package Contents**, then `Contents` > `Resources` > `Data` > `Managed` >
  `UnityModManager` > `Log.txt`
- Linux: `ADanceOfFireAndIce_Data` > `Managed` > `UnityModManager` > `Log.txt`

**The game's own log, `Player.log` (for crashes, or when no mod loader starts).** Open this folder from its path:
- Windows: `%USERPROFILE%\AppData\LocalLow\7th Beat Games\A Dance of Fire and Ice`
- macOS: `~/Library/Logs/7th Beat Games/A Dance of Fire and Ice`
- Linux: `~/.config/unity3d/7th Beat Games/A Dance of Fire and Ice`

`Player-prev.log` next to it is from the time before. Topaz also writes `TopazLog.txt` in its own mod folder.

**Send it:** drag the file from that window into the message box in the Discord (https://discord.gg/mAzAghu5Xq), write which
system you use and what went wrong, and press Enter. Send the file itself, not a screenshot of it. The log can show your
computer's user name.

## Open a zip, unzip or extract it

A zip is one file with other files packed inside. Downloads are in your Downloads folder.

- Windows: right-click the zip > **Extract All** > **Extract**. This makes a new folder with the zip's name. What you need
  is inside that folder, so open it first and move what is in it, not the folder around it.
- macOS: double-click the zip. Safari often unpacks it for you, so there is only a folder in Downloads.
- Linux: right-click the zip > **Extract Here**.

## A file has no .dll, .exe or .log at the end of its name

Windows hides the end of file names, so `version.dll` shows as `version`, `Latest.log` as `Latest` and
`Quartz.Bootstrap.dll` as `Quartz.Bootstrap`. It is the same file; do not rename it. To see full names, open any folder and
turn on **View** > **Show** > **File name extensions** (Windows 11) or **View** > **File name extensions** (Windows 10).

## Open Terminal and run a command

Quartz needs no commands on Windows. On a Mac or Linux:
1. macOS: press Command+Space, type `Terminal`, press Return. Linux: open `Terminal` or `Konsole` from the app menu.
2. Copy one line, paste it (Command+V on a Mac, Ctrl+Shift+V on Linux), and press Return.
3. Wait until it finishes before you paste the next line. If it asks for your password, type it and press Return. Nothing
   shows up while you type; that is normal.

## Close Steam and the game completely

Closing the Steam window does not close Steam. Close the game first, then:
- Windows: click the small arrow near the clock, right-click the Steam icon > **Exit Steam**.
- macOS: click **Steam** in the bar at the top of the screen > **Quit Steam**.
- Linux: **Steam** menu at the top left of its window > **Exit**.

## What the words mean: mod, mod loader, plugin

- Mod: an add-on that changes the game. Quartz is a mod.
- Mod loader: a program that starts mods together with the game. Without one, mods do nothing. NeoUMM and MelonLoader are two of them.
- NeoUMM: an app that puts its own mod loader into the game and installs mods for you.
- Plugin: an add-on for the mod loader, such as UMMBridge.
- Game folder: the folder Steam installed the game in.
- Launch options: a line of text in Steam that tells it how to start the game.

# Glossary

English name: Korean name / other ways people write it. The bot uses this both to find sections for Korean questions and
to answer in Korean, so the first Korean name is the one to use.

A Dance of Fire and Ice (ADOFAI): 얼불춤
Quartz: 쿼츠
which one to use: difference / together / both / better / vs / compare / 차이 / 뭐가 좋
Topaz: 토파즈 / 비스무트 / bismuth
Sapphire: 사파이어
CamDisplay: 캠디스플레이 / 손캠 / handcam / hand cam
Amethyst: 자수정 / 애머시스트 / 아메시스트 / 멀티플레이 / multiplayer
Celestine Client: 셀레스틴 / celestine / umminstall / amm
MelonLoader: 멜론로더 / 멜로더 / melon
UnityModManager UMM: 유니티 모드 매니저 / 유모매 / unity mod manager
NeoUMM: neo umm / 네오 / 네오유엠엠 / neo-umm / modlist / 모드리스트
which app or mod loader to use to install: 뭘로 / 뭐로 / 무엇으로 / 뭐 써 / 뭐써 / 어떤 걸로 / what do i use to install / what should i use / best way to install / easiest way
Mod: 모드
Install: 설치 / 깔아 / 까는 / setup / set up / where do i put / where to put / 어디에 넣
Uninstall: 모드 삭제 / 모드 제거 / 쿼츠 삭제 / 쿼츠 제거 / 지우
Download: 다운로드 / 다운 / 받아
Windows: 윈도우 / 윈도 / win10 / win11
macOS Mac: 맥 / 맥북 / macbook / osx / mac
Linux: 리눅스 / ubuntu / 우분투 / fedora / steamos
Steam Deck: 스팀덱 / steamdeck
Steam launch options: 실행 옵션 / 시작 옵션 / 실행옵션 / launch arguments / launch option
does not show up or load, nothing: 안 떠 / 안떠 / 안 뜨 / 안 나와 / 안 나오 / 안 보여 / 안 돼 / 안돼 / 안 되 / 안 열 / 안 켜 / not working / doesn't work / not showing / doesn't show / didn't show / not appearing / doesn't appear / see quartz / not loading / didn't load / won't open / isn't showing / nothing happens / won't load / doesn't load / 적용이 안
crashes: 튕겨 / 튕김 / 튕기 / 크래시 / 충돌 / crash / crashing / game won't start / game doesn't start / won't launch / 게임이 안 켜
Log: 로그 / logs / logfile / player.log / latest.log
find game folder path: 게임 폴더 / 얼불춤 폴더 / 설치 폴더 / 게임 경로 / 설치 경로 / game directory / game path / root folder / adofai folder / where is adofai installed / install location / install path
path folder open: 경로 / 숨김 폴더 / appdata
unzip extract zip: 압축 / unpack / unzipping / winrar / 7zip
Terminal command: 터미널 / 명령어 / konsole / command prompt / powershell
mod loader: 모드 로더 / 모드로더 / modloader
Error: 오류 / 에러
Bug: 버그
Level: 레벨 / 맵 / 채보
Version: 버전
Release: 릴리스
Alpha: 알파
Beta: 베타
Stable: 안정판
Channel: 채널
Menu: 메뉴
Keybind: 단축키
Features: 기능
Settings: 설정
Gameplay: 게임플레이
Overlay: 오버레이
Visuals: 비주얼
Editor: 에디터
Profiles: 프로필
Addons: 애드온
Language: 언어
Font: 폰트 / 글꼴
Import: 가져오기
Update: 업데이트
Check for Updates: 업데이트 확인
Restart Game: 게임 다시 시작
Reset All Settings: 모든 설정 초기화
UI Scale: 화면 배율
Window Opacity: 창 투명도
Accent Color: 강조 색상
Reorganize: 재배치 / 위치 / reposition / move overlay
move overlay position: 위치 / 옮기 / 이동
Key Viewer: 키뷰어 / 키 뷰어 / keyviewer / kv
Key Limiter: 키 제한 / 키리미터 / keylimiter
Keyboard Chatter Blocker: 채터링 / 채터 / chattering / double input / double press / double presses / 더블 입력
Judgement Restriction: 판정 제한
Death Limit: 죽음 제한
Auto Deafen: 자동 헤드셋 음소거 / 음소거 / autodeafen / deafen
Tweaks: 트윅
Optimizer: 최적화 / 렉 / fps / lag
Effect Remover: 이펙트 제거 / 이펙트
Hide Judgements: 판정 숨기기
Panels: 패널
Combo: 콤보
Judgement: 판정
Progress Bar: 진행도 바
Song Title: 노래 제목
UI Hiding: UI 숨기기
Planet Colors: 행성 색상
Otto Icon: Otto 아이콘
Tile Arc: 타일 곡선
Special Days: 시즌 이벤트
Calibration: 보정 / 오프셋 / offset
Practice Difficulty: 연습 난이도 / 연습
Countdown: 카운트다운
Play Count: 플레이 횟수
Nostalgia: 추억
TUF levels: 투프 / tuforums
Planet: 행성
Accuracy: 정확도
Attempts: 시도
Best Progress: 최고 진행도
Progress: 진행도
Checkpoint: 체크포인트
Hold: 홀드
Perfect: 정확
EPerfect (Early Perfect): 빠름
LPerfect (Late Perfect): 느림
Early: 빠름!
Late: 느림!
Too Early: 너무 빠름
Too Late: 너무 느림
Miss: 미스
Overload: 과부하
Multipress: 다중입력
