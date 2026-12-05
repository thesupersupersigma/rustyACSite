---
title: "Vanilla is done: rustyAC 1.0, and what's next"
date: 2026-12-05
summary: rustyAC 1.0 is all of Assetto Corsa 1.16, rewritten in Rust and proven against the game in 2,389 cases. Since then, the first pieces of Custom Shaders Patch support, browser fixes, and a native Linux build.
draft: false
cover: hero_burnout
coverAlt: A Ferrari F2004 spinning its rear wheels under the start gantry at Spa, drawn by rustyAC
---

rustyAC 1.0 came out on 16 November 2026. It is the whole of Assetto Corsa 1.16, rewritten in Rust, and it behaves bit for bit like the original game.

<!-- docs/releases/v1.0.0.md; tag v1.0.0 (2026-11-16) -->

## What "the whole game" means

Version 1.0 has all of it:

- the physics of every car and track plain Assetto Corsa loads, with contacts, damage and the game's own AI drivers;
- the game's own sound banks, played the way the game plays them;
- the Direct3D 11 renderer with the game's shaders at every video setting, and the YEBIS post-processing: every filter the game ships;
- race rules, pit stops, the pit crew, replays and the ghost car;
- the HUD, the menus, the setup editor, the apps, and the Python app API, so the Python apps in your install run;
- Assetto Corsa's own launcher, with the theme from your install;
- online play on real Assetto Corsa servers;
- every game mode, every camera, triple screens, VR, TrackIR and the shared memory that tools such as SimHub read.

## How it was proven

Each part was ported from the game's code and then run next to the game itself: the original program loaded into the same process, its own functions called with the same inputs, every number compared. For the picture, every Direct3D 11 call and every pixel is compared frame by frame. For the sound, every call to the sound library. For online play, every message.

The last full proof run, on the release candidate, had **2,389 cases in 14 areas, and every one was identical**. It took 6 hours 26 minutes. 528 of those cases are the post-processing sweep alone: all ten filters at every setting.

<!-- docs/releases/v1.0.0.md, "How it's proven" -->

Some gaps are left, and they are rare: a b&w and sepia detail at an extreme replay zoom, a few glare sizes in VR, the Friends Leaderboard. Each one is listed with its size in the reports.

<!-- docs/releases/v1.0.0.md, "Known gaps"; docs/port/leftovers.md -->

## Since 1.0

The releases since, v1.1.0 to v1.1.7, brought:

- **Custom Shaders Patch, the first pieces.** `--csp` switches CSP mode on. With it, 15 more mod cars and 6 more track layouts that need CSP's extended data load. CSP's air density matches CSP's own, bit for bit. rustyAC also joins AssettoServer's CSP servers the way CSP does, byte for byte, with the server's AI traffic.
- **The browser build got faster and steadier.** The Full renderer runs about 40 % faster, and a memory leak that made Chrome's GPU process grow to 8-15 GB on Spa is gone: it now stays at 1.5-2.9 GB.
- **Your own cars and tracks.** The launcher and the browser take a folder or a zip of extra cars and tracks.
- **No Visual C++ runtime to install** any more.
- **Assetto Corsa's controls window.** In the launcher, on Windows and Linux, Options, Controls is now AC's own page: bind by clicking a box and moving the control, invert, degrees of rotation, the force-feedback settings and the calibration wizard.
- **H-pattern shifters**, set up in `controls.ini [SHIFTER]` as in AC.
- **Force feedback as AC sends it.** There is no 30 % cap any more, the wheel is damped as in AC, and AC's force post-processor is in. Every force was checked against AC's own code.
- **The automatic clutch works as in AC.** With the aid on, your clutch control does nothing, because the aid overwrites it. Start with `--clutch-override` to get the old way back, where a held clutch key or pedal takes over.

<!-- docs/releases/v1.1.0.md (15 cars, 6 layouts), v1.1.1.md (air density, about 40 % faster), v1.1.4.md (8-15 GB, 1.5-2.9 GB), v1.1.5.md (no VC++ runtime), v1.1.6.md (imports, AssettoServer), v1.1.7.md (controls window, shifters, force feedback, automatic clutch) -->

## What's next: CSP

Custom Shaders Patch changes Assetto Corsa itself, and it is the next big job. The plan has four parts:

1. **The physics core.** CSP runs its own physics engine for every car, so nothing can match CSP until that does. It is in rustyAC now as an experimental switch, `--csp-core`, and it matches CSP step by step up to the tyre step, which is being ported now.
2. **Config and Lua.** CSP's car configs (already read the way CSP reads them), its Lua host for car scripts, and its COSMIC suspension.
3. **AssettoServer and traffic.** Joining works; the Steam ticket, CSP's server messages, server scripts and weather are next.
4. **The look and the rest.** Weather and real night, lights and materials, rain, deformable damage, particles, sound and Lua apps.

By the plan's own estimate in work sessions, CSP is about 66 % done. It ships in pieces as 1.x releases, and when it is finished, that is rustyAC 2.0. The same rule holds as for the plain game: each part is checked against CSP itself, running inside the proof tool.

<!-- brainstorm.md, Roadmap and "CSP progress" (~66 %, 2026-12-04); docs/releases/v1.1.5.md and v1.1.6.md (--csp-core) -->

## Linux

rustyAC runs natively on Linux since v1.1.7: a 64-bit build you can get from the [download page](/download). It needs glibc 2.35 or newer (Ubuntu 22.04, Debian 12, Mint 21, Fedora 36 and up), Vulkan drivers and WebKitGTK 4.1. Unpack it and run `./rustyac-launcher`; `HOW_TO_RUN.txt` inside lists the packages for each distribution. No Assetto Corsa file comes with it: it reads your own, and finds a Steam install under Proton by itself.

It has the physics, giving the same bits as on Windows, the AI, the renderer on Vulkan, sound, the HUD and menus, the launcher with AC's own controls window, replays, online play, shared memory for telemetry tools, and wheels with force feedback and pads. A tester ran it on a real PC, on CachyOS with a G29 wheel.

Not in it yet: the YEBIS post-processing, Python apps, VR, TrackIR, Steam achievements and CSP. macOS is planned after Linux. What differs between the builds is listed in [platform_differences.md](https://github.com/thesupersupersigma/rustyAC/blob/master/docs/platform_differences.md).

<!-- docs/releases/v1.1.7.md ("Linux", "Known gaps"); docs/platforms.md section 1 and 4; docs/platform_differences.md -->

As always: try it, and tell us what broke on the [Discord](https://discord.gg/trvtVNWzaf).
