// The roadmap on /progress, and the one-line titles the changelog shows next to each version.
//
// How to update it:
// - The sources are rustyAC's brainstorm.md (a private notes file: its CURRENT STATE, the Roadmap
//   under it and the "CSP progress" table), the release notes in rustyAC's docs/releases/ and the
//   reports in docs/port/ (Vanilla) and docs/csp/ (CSP). Rewrite a row for the public here: no
//   server or network details, no names of people, no mod makers' names or cars, none of the
//   private side ideas.
// - When a task is finished: set `status: 'done'`, add `version` (the rustyAC tag it shipped in) and
//   `report` (its file under docs/: a bare name is in docs/port/, "csp/core.md" is in docs/csp/). The
//   page links the report once that version is on GitHub's release list, so a task that is tagged
//   but not pushed yet shows no dead link.
// - `detail` is one plain sentence. Every number in it must be in the task's report or release notes.
// - A new phase or task is a new entry in PHASES; the page draws whatever is here.
// - PROGRESS_NOTE: Vanilla is done; the CSP percentage is the "CSP progress" table's total in
//   brainstorm.md (work sessions done of the estimate). Change it when that table does.
// - Every release task updates this file and status.ts for what it ships (rustyAC's prompts/_rules.md).

export type TaskStatus = 'done' | 'progress' | 'planned' | 'parked';

export interface RoadmapTask {
  /** the task number as the reports use it ("17", "20w", "C5") */
  id: string;
  title: string;
  detail: string;
  status: TaskStatus;
  /** the rustyAC tag it shipped in */
  version?: string;
  /** the report's path under rustyAC's docs/: "sctm.md" means docs/port/sctm.md */
  report?: string;
}

export interface Phase {
  n: number;
  title: string;
  status: TaskStatus;
  intro: string;
  tasks: RoadmapTask[];
}

export const STATUS_TEXT: Record<TaskStatus, string> = {
  done: 'done',
  progress: 'in progress',
  planned: 'planned',
  parked: 'parked',
};

/** brainstorm.md, CURRENT STATE (Vanilla done, v1.0.0) and its "CSP progress" table: 57 of ~90 sessions, ~63 % (2026-12-03) */
export const PROGRESS_NOTE = {
  text: 'Vanilla is done. Custom Shaders Patch: about 63 %.',
  detail:
    'Plain Assetto Corsa 1.16 is complete and proven since v1.0.0. CSP support is about 63 % of the way: an estimate in work sessions (57 done of about 90), and it gets revised as the work goes. It ships piece by piece in 1.x releases, and as v2.0 when it is done.',
};

export const PHASES: Phase[] = [
  {
    n: 1,
    title: 'One car, one track',
    status: 'done',
    intro: 'The Ferrari F2004 at Spa: physics that match the game bit for bit, crashes and damage, keyboard and gamepad, automatic releases.',
    tasks: [
      // docs/port/sctm.md
      { id: '03', title: 'The tyre formula', detail: '329,734 rows of the tyre formula match the game.', status: 'done', report: 'sctm.md' },
      // docs/port/tyre_step.md
      { id: '04', title: 'The whole tyre', detail: 'One full tyre step, with its data loader: 97,800 steps match.', status: 'done', report: 'tyre_step.md' },
      // docs/port/ode_stage1.md
      { id: '07', title: 'The rigid-body solver', detail: 'The physics library the game uses (ODE), ported to Rust: bodies, joints and the solver.', status: 'done', report: 'ode_stage1.md' },
      // docs/port/rolling_chassis.md
      { id: '08', title: 'A rolling chassis', detail: 'Double wishbones, heave springs, anti-roll bars, steering and force feedback.', status: 'done', report: 'rolling_chassis.md' },
      // docs/port/drivetrain.md
      { id: '09', title: 'Engine and drivetrain', detail: 'Brakes, engine and turbo, clutch, gearbox, differential and the shifting aids.', status: 'done', report: 'drivetrain.md' },
      // docs/port/whole_car.md
      { id: '10', title: 'The whole car', detail: 'Aero, driving aids and the car’s own step: a complete car that matches the game.', status: 'done', report: 'whole_car.md' },
      // docs/port/track.md
      { id: '12', title: 'Spa', detail: 'The track’s model, ray casts against it, surfaces and lap timing.', status: 'done', report: 'track.md' },
      // docs/port/contacts.md
      { id: '13', title: 'Contacts and damage', detail: 'Walls, the floor, rollovers and damage.', status: 'done', report: 'contacts.md' },
      // docs/release.md
      { id: '14', title: 'CI and automatic releases', detail: 'Every push is built and tested on GitHub; a version tag publishes a Windows build.', status: 'done', version: 'v0.14.0' },
    ],
  },
  {
    n: 2,
    title: 'A proper single-player build',
    status: 'done',
    intro: 'Every car and every track that plain Assetto Corsa can load.',
    tasks: [
      // docs/port/conditions.md
      { id: '15', title: 'Session conditions and setups', detail: 'Temperatures, grip and wind from your last Assetto Corsa session, saved setups, the game’s cameras, and cars read straight from your install.', status: 'done', version: 'v0.15.0', report: 'conditions.md' },
      // docs/port/awd_ers.md
      { id: '16', title: 'Four-wheel drive, KERS and ERS', detail: 'Four-wheel drive, hybrid systems and DRS zones.', status: 'done', version: 'v0.16.0', report: 'awd_ers.md' },
      // docs/port/suspensions.md
      { id: '17', title: 'Every suspension', detail: 'Strut, axle and multilink suspension, rear-wheel steering and the old tyre model: 119 of 123 installed cars load.', status: 'done', version: 'v0.17.0', report: 'suspensions.md' },
      // docs/port/tracks.md
      { id: '18', title: 'Every track', detail: 'All 44 drivable layouts, point-to-point tracks and loose cones.', status: 'done', version: 'v0.18.0', report: 'tracks.md' },
    ],
  },
  {
    n: 3,
    title: 'Assetto Corsa’s real look and sound',
    status: 'done',
    intro: 'The game’s own compiled shaders and sound banks, loaded from your install and driven the way the game drives them.',
    tasks: [
      // docs/port/audio.md
      { id: '19', title: 'Sound', detail: 'The game’s own FMOD libraries and sound banks, loaded from your install.', status: 'done', version: 'v0.19.0', report: 'audio.md' },
      // docs/port/renderer_core.md
      { id: '20', title: 'The game’s own shaders', detail: 'Materials, lighting, the sky, shadows and reflections.', status: 'done', version: 'v0.20.0', report: 'renderer_core.md' },
      // docs/port/web.md
      { id: '20w', title: 'Browser preview', detail: 'The physics compiled to WebAssembly, with a small picture, keyboard and gamepad.', status: 'done', version: 'v0.20.1', report: 'web.md' },
      // docs/port/web.md
      { id: '20w.2', title: 'Driving aids in the browser', detail: 'Traction control, ABS and brake bias keys, with their levels on the display.', status: 'done', version: 'v0.20.2', report: 'web.md' },
      // docs/port/renderer_car.md
      { id: '21', title: 'The whole car, drawn', detail: 'The driver, lights, dials, damage, smoke, skid marks, flames and mirrors.', status: 'done', version: 'v0.21.0', report: 'renderer_car.md' },
      // docs/port/renderer_scene.md
      { id: '22', title: 'The rest of the scene', detail: 'Clouds and a moving sun, crowds, digital dashboards and the high-quality mirror.', status: 'done', version: 'v0.22.0', report: 'renderer_scene.md' },
      // docs/port/damage_sparkles.md
      { id: '22b', title: 'Damage, sparkles and max graphics', detail: 'Suspension damage, the white sparkles on trees explained, and --graphics max.', status: 'done', version: 'v0.22.1', report: 'damage_sparkles.md' },
      // docs/port/renderer_leftovers.md
      { id: '22c', title: 'Scene leftovers', detail: 'The pit crew, the ideal line, start lights and replay controls.', status: 'done', version: 'v0.22.2', report: 'renderer_leftovers.md' },
      // docs/port/postfx.md
      { id: '23', title: 'Anti-aliasing and motion blur', detail: 'MSAA, FXAA and motion blur.', status: 'done', version: 'v0.23.0', report: 'postfx.md' },
      // docs/port/yebis.md (528 cases); docs/releases/v1.0.0.md (all ten filters)
      { id: '23b', title: 'Post-processing (YEBIS)', detail: 'The game’s post-processing library, ported: all ten filters it ships at every video setting, 528 cases in the proof run.', status: 'done', version: 'v0.50.0', report: 'yebis.md' },
      // rustyAC docs/releases/v1.1.9.md (D2: "What looks different now")
      { id: 'D2', title: 'Cameras as the game', detail: 'Each camera’s exposure and depth of field as the game sets them (the cockpit was too bright before), the camera’s name on the driver banner, and videos with --video.', status: 'done', version: 'v1.1.9' },
      // rustyAC docs/releases/v1.1.9.md (B3, A2)
      { id: 'B3', title: 'Loose track objects and track skins', detail: 'Cones, tyre stacks and barriers drawn, and a track’s skin folders read from track_skins.ini.', status: 'done', version: 'v1.1.9' },
    ],
  },
  {
    n: 4,
    title: 'Racing',
    status: 'done',
    intro: 'More than one car on the track, other players online, then drivers and the rules of a race.',
    tasks: [
      // docs/port/several_cars.md (41 runs, 319 million numbers)
      { id: '24', title: 'Several cars', detail: 'Physics for several cars at once, car-to-car contacts and the pit-lane rule: 41 runs, 319 million numbers, none different.', status: 'done', version: 'v0.24.0', report: 'several_cars.md' },
      // docs/port/draw_hear_cars.md
      { id: '24b', title: 'Drawing and hearing every car', detail: 'Every car drawn and heard, and switching between them.', status: 'done', version: 'v0.24.1', report: 'draw_hear_cars.md' },
      // docs/port/multiplayer.md (20 runs, 65,619 messages)
      { id: '25', title: 'Multiplayer', detail: 'The game’s online client, ported one to one: 65,619 outgoing messages in 20 runs identical to the game’s.', status: 'done', version: 'v0.25.0', report: 'multiplayer.md' },
      // docs/port/multiplayer_web.md
      { id: '26', title: 'Multiplayer in the browser', detail: 'The same client in the page, through a WebSocket gateway next to the server.', status: 'done', version: 'v0.26.0', report: 'multiplayer_web.md' },
      // docs/port/ai.md
      { id: '27', title: 'AI drivers', detail: 'The game’s computer-controlled drivers, their racing line and their pit stops.', status: 'done', version: 'v0.27.0', report: 'ai.md' },
      // docs/port/race_rules.md (201 drives)
      { id: '28', title: 'Race rules', detail: 'Sessions, starts, timing, flags, penalties and results: 201 drives against the game’s own referee.', status: 'done', version: 'v0.28.0', report: 'race_rules.md' },
      // docs/port/pit_stops.md
      { id: '28b', title: 'Pit stops', detail: 'The pit stop, the pit menu and the mandatory pit window.', status: 'done', version: 'v0.28.1', report: 'pit_stops.md' },
      // docs/port/replays.md
      { id: '28c', title: 'Pit crew and replays', detail: 'The pit crew, the game’s own replay files, the ghost car and comparative telemetry.', status: 'done', version: 'v0.28.2', report: 'replays.md' },
    ],
  },
  {
    n: 5,
    title: 'The game around it',
    status: 'done',
    intro: 'Everything that is not driving: the HUD, the menus, the apps, the launcher, the game modes, the cameras and the hardware.',
    tasks: [
      // docs/port/gui_hud.md
      { id: '29', title: 'The HUD', detail: 'The game’s widget library, its text and the HUD.', status: 'done', version: 'v0.29.0', report: 'gui_hud.md' },
      // docs/port/menus.md
      { id: '30', title: 'Menus', detail: 'The pause and Esc menus, the pit menu, the results screen and the leaderboards.', status: 'done', version: 'v0.30.0', report: 'menus.md' },
      // docs/port/setup.md
      { id: '31', title: 'The setup editor', detail: 'Every setup tab, saving and loading setups.', status: 'done', version: 'v0.31.0', report: 'setup.md' },
      // docs/port/apps_user.md
      { id: '32', title: 'The apps, part 1', detail: 'The apps players use: laps, delta, realtime, track map, tyres, pedals and the rest.', status: 'done', version: 'v0.32.0', report: 'apps_user.md' },
      // docs/port/apps_telemetry.md
      { id: '33', title: 'The apps, part 2', detail: 'Telemetry, car data, stats, the console and translations.', status: 'done', version: 'v0.33.0', report: 'apps_telemetry.md' },
      // docs/port/apps_car_data.md
      { id: '33b', title: 'Car-data apps and dashboard panels', detail: 'The car-data apps and the dashboard panels.', status: 'done', version: 'v0.33.1', report: 'apps_car_data.md' },
      // docs/port/online_menus.md
      { id: '34', title: 'Online menus', detail: 'Chat, voting, the server’s fixed setup and pit strategy.', status: 'done', version: 'v0.34.0', report: 'online_menus.md' },
      // docs/port/launcher.md
      { id: '35', title: 'The launcher', detail: 'Assetto Corsa’s own launcher, with the theme from your install: pick a car, a track and a session.', status: 'done', version: 'v0.35.0', report: 'launcher.md' },
      // docs/port/launcher_online.md
      { id: '36', title: 'The launcher, online', detail: 'The server list, replays, personal bests, special events and career.', status: 'done', version: 'v0.36.0', report: 'launcher_online.md' },
      // docs/port/python_apps.md
      { id: '42', title: 'Python apps', detail: 'The interface Assetto Corsa’s Python apps use, so the apps in your install run.', status: 'done', version: 'v0.42.0', report: 'python_apps.md' },
      // docs/port/dev_tools.md
      { id: '43c', title: 'Developer windows and shared memory', detail: 'The game’s developer windows, and the shared memory that tools such as SimHub read.', status: 'done', version: 'v0.43.2', report: 'dev_tools.md' },
      // docs/port/content_tools.md
      { id: '44', title: 'Content-maker tools', detail: 'The game’s tools for people who make cars and tracks.', status: 'done', version: 'v0.44.0', report: 'content_tools.md' },
      // docs/port/game_modes.md
      { id: '45', title: 'Game modes', detail: 'Hotlap, Time Attack, Drift, Drag Race, special events and career.', status: 'done', version: 'v0.45.0', report: 'game_modes.md' },
      // docs/port/cameras.md
      { id: '46', title: 'Cameras', detail: 'Every camera of the game, the TV and replay cameras included.', status: 'done', version: 'v0.46.0', report: 'cameras.md' },
      // docs/port/screens_steam.md
      { id: '47', title: 'Triple screens, TrackIR and Steam', detail: 'Triple screens, TrackIR and Steam (achievements off by default).', status: 'done', version: 'v0.47.0', report: 'screens_steam.md' },
      // docs/port/screens_steam.md
      { id: '47b', title: 'VR', detail: 'OpenVR and Oculus headsets.', status: 'done', version: 'v0.47.1', report: 'screens_steam.md' },
    ],
  },
  {
    n: 6,
    title: 'The whole game in the browser',
    status: 'done',
    intro: 'The browser build grew from a physics preview into the game: the launcher, the renderer, the HUD and the sound.',
    tasks: [
      // docs/port/web_launcher.md
      { id: '37', title: 'The launcher in the browser', detail: 'Assetto Corsa’s launcher as the page, from the preview pack or your own folder.', status: 'done', version: 'v0.37.1', report: 'web_launcher.md' },
      // docs/port/web_launcher.md
      { id: '37c', title: 'AI opponents in the browser', detail: 'Quick races and race weekends with AI drivers, in the page.', status: 'done', version: 'v0.37.2', report: 'web_launcher.md' },
      // docs/port/web_renderer.md
      { id: '38', title: 'The game’s renderer in the browser', detail: 'The game’s own shaders translated for WebGPU: the Full mode.', status: 'done', version: 'v0.38.8', report: 'web_renderer.md' },
      // docs/port/web_graphics.md
      { id: '39', title: 'Graphics settings in the browser', detail: 'The game’s video settings in the page.', status: 'done', version: 'v0.39.0', report: 'web_graphics.md' },
      // docs/port/web_hud.md
      { id: '40', title: 'HUD, menus and apps in the browser', detail: 'The game’s HUD, menus and apps in the page.', status: 'done', version: 'v0.40.0', report: 'web_hud.md' },
      // docs/port/web_sound.md
      { id: '41', title: 'Sound in the browser', detail: 'The game’s own sound banks, played by FMOD’s HTML5 build.', status: 'done', version: 'v0.41.0', report: 'web_sound.md' },
      // docs/port/web_keys.md
      { id: '42b', title: 'The game’s keys in the browser', detail: 'The page keeps the game’s own keys.', status: 'done', version: 'v0.42.1', report: 'web_keys.md' },
      // docs/port/web_settings.md
      { id: '44b', title: 'Settings in the browser', detail: 'The launcher’s Settings pages in the page.', status: 'done', version: 'v0.44.1', report: 'web_settings.md' },
    ],
  },
  {
    n: 7,
    title: 'Vanilla 1.0',
    status: 'done',
    intro: 'The last leftovers, then one full proof run of everything against Assetto Corsa 1.16.',
    tasks: [
      // docs/port/leftovers.md
      { id: 'L1', title: 'The leftovers before 1.0', detail: 'The open items that a player would meet, closed or listed with their size.', status: 'done', version: 'v0.51.0', report: 'leftovers.md' },
      // docs/port/shortcuts.md
      { id: 'S2b', title: 'No shortcuts', detail: 'The small shortcuts left in the code, done the way the game does them.', status: 'done', version: 'v0.52.1', report: 'shortcuts.md' },
      // docs/releases/v1.0.0.md (2,389 cases in 14 areas)
      { id: 'M3', title: 'rustyAC 1.0', detail: 'The full proof run: 2,389 cases in 14 areas, every one identical to Assetto Corsa 1.16.', status: 'done', version: 'v1.0.0' },
    ],
  },
  {
    n: 8,
    title: 'Custom Shaders Patch: the foundation',
    status: 'done',
    intro: 'Custom Shaders Patch (CSP) changes Assetto Corsa itself. The target is CSP 0.3.2, and the first step was to run CSP inside the proof tool, so every part can be checked against CSP itself.',
    tasks: [
      // brainstorm.md, Roadmap: C0
      { id: 'C0', title: 'The ground work', detail: 'The CSP version to match, frozen, and a way to run it next to the game.', status: 'done' },
      // docs/csp/inprocess.md
      { id: 'C1', title: 'CSP inside the proof tool', detail: 'CSP runs inside the proof tool with its patches live.', status: 'done', report: 'csp/inprocess.md' },
      // brainstorm.md, Roadmap: C2
      { id: 'C2', title: 'A car under CSP', detail: 'The proof tool loads a car with CSP running, and the plan for the rest was written from it.', status: 'done' },
    ],
  },
  {
    n: 9,
    title: 'Custom Shaders Patch: the physics core',
    status: 'progress',
    intro: 'CSP replaces part of the game’s physics with its own, for every car. That has to match first.',
    tasks: [
      // docs/releases/v1.1.0.md; docs/csp/port_c3.md (15 cars, 6 layouts)
      { id: 'C3', title: 'The CSP switch and extended car data', detail: '--csp, and 15 more cars and 6 more track layouts that need CSP’s extended data load with it.', status: 'done', version: 'v1.1.0', report: 'csp/port_c3.md' },
      // docs/releases/v1.1.1.md; docs/csp/port_c4.md
      { id: 'C4a', title: 'Air density', detail: 'CSP’s air density for cars with its extended data, bit-exact against CSP’s own.', status: 'done', version: 'v1.1.1', report: 'csp/port_c4.md' },
      // docs/releases/v1.1.5.md and v1.1.6.md; docs/csp/core.md
      { id: 'C5', title: 'CSP’s own physics engine', detail: 'Behind --csp-core, still experimental: it matches CSP step for step up to the tyre step, and the tyre step is being ported now.', status: 'progress', version: 'v1.1.5', report: 'csp/core.md' },
      // brainstorm.md, Roadmap: C4b
      { id: 'C4b', title: 'The rest of CSP’s physics settings', detail: 'The other settings CSP adds to a car’s physics.', status: 'planned' },
      // brainstorm.md, Roadmap: collision keys, AI tweaks, M4
      { id: 'M4', title: 'A full proof run with CSP', detail: 'Collision settings and AI changes, then a full proof run.', status: 'planned' },
    ],
  },
  {
    n: 10,
    title: 'Custom Shaders Patch: config and Lua',
    status: 'progress',
    intro: 'CSP’s configs and Lua scripts, which many mod cars that need CSP depend on.',
    tasks: [
      // docs/releases/v1.1.6.md (35 of 35); docs/csp/lua_host.md
      { id: 'C6a', title: 'CSP’s car configs', detail: 'Each car’s CSP configs found and read the way CSP reads them: 35 of 35 identical.', status: 'done', version: 'v1.1.6', report: 'csp/lua_host.md' },
      // docs/csp/lua_host.md (C6b, C6c)
      { id: 'C6', title: 'The Lua host and car scripts', detail: 'CSP’s Lua host, so a car’s physics script runs as it does under CSP. The host is done; the scripts wait for the physics core.', status: 'progress', report: 'csp/lua_host.md' },
      // brainstorm.md, Roadmap: COSMIC suspension (2 parts)
      { id: 'CSP-9–10', title: 'COSMIC suspension', detail: 'CSP’s own suspension type, which some mod cars use.', status: 'planned' },
    ],
  },
  {
    n: 11,
    title: 'Custom Shaders Patch: AssettoServer and traffic',
    status: 'progress',
    intro: 'Joining AssettoServer, a server that CSP players use online, with its AI traffic.',
    tasks: [
      // docs/releases/v1.1.6.md; docs/csp/assettoserver.md (NH-2, NH-5, NH-7)
      { id: 'NH', title: 'Joining as CSP does', detail: 'The same handshake as CSP, byte for byte, CSP’s car updates and the server’s AI traffic.', status: 'done', version: 'v1.1.6', report: 'csp/assettoserver.md' },
      // docs/releases/v1.1.6.md, Known gaps; brainstorm.md, Roadmap: CSP phase 3
      { id: 'NH-3', title: 'The rest of a CSP server', detail: 'The Steam ticket, CSP’s server messages, server scripts and weather.', status: 'progress' },
      // brainstorm.md, Roadmap: M5
      { id: 'M5', title: 'Driving with traffic', detail: 'A drive on AssettoServer with traffic, checked against CSP.', status: 'planned' },
    ],
  },
  {
    n: 12,
    title: 'Custom Shaders Patch: the look and the rest',
    status: 'planned',
    intro: 'What CSP changes in the picture and around the car. When it is done, rustyAC 2.0.',
    tasks: [
      // brainstorm.md, Roadmap: CSP phase 4
      { id: 'look-1', title: 'Weather, night, materials and lights', detail: 'CSP’s weather and real night, its materials, its lights and its rain.', status: 'planned' },
      { id: 'look-2', title: 'Deformable damage and particles', detail: 'The body damage new in CSP 0.3.2, and CSP’s particles.', status: 'planned' },
      { id: 'look-3', title: 'Sound, Lua apps, input and VR', detail: 'CSP’s audio, its Lua apps, and what it adds for wheels and VR.', status: 'planned' },
    ],
  },
  {
    n: 13,
    title: 'Linux and wheels',
    status: 'progress',
    intro: 'A native Linux build, and wheels set up and driven the way Assetto Corsa does it, on every system.',
    tasks: [
      // docs/releases/v1.1.7.md ("Linux"); rustyAC docs/platforms.md (P3, P3b-P3d)
      { id: 'P3', title: 'Linux', detail: 'A native Linux build (glibc 2.35 or newer) that reads your own Assetto Corsa files from a Steam install under Proton.', status: 'done', version: 'v1.1.7' },
      // docs/releases/v1.1.7.md (W6, I1); rustyAC docs/platforms.md
      { id: 'W6', title: 'AC’s controls window and shifters', detail: 'Assetto Corsa’s own controls window in the launcher on Windows and Linux, and H-pattern shifters.', status: 'done', version: 'v1.1.7' },
      // docs/releases/v1.1.7.md (F1, F2, R3); rustyAC docs/platforms.md 18-20
      { id: 'F1', title: 'Force feedback as AC', detail: 'AC’s force with no cap, its damper and post-processor, and its gyro and low-speed keys.', status: 'done', version: 'v1.1.7' },
      // docs/releases/v1.1.8.md ("Also since v1.1.7": Logitech's rev lights; Fanatec's are not in it)
      { id: 'F3', title: 'Rev LEDs', detail: 'Logitech’s rev lights as the game drives them since v1.1.8; Fanatec’s rev lights and display next.', status: 'progress' },
    ],
  },
];

/** brainstorm.md, Roadmap, "After v2.0"; macOS: docs/platform_differences.md. */
export const LATER: string[] = ['Enhanced: the same game with upgraded physics', 'macOS and other platforms', 'Content Manager support'];

const DOCS = 'https://github.com/thesupersupersigma/rustyAC/blob/master/docs/';
export const reportUrl = (file: string): string => `${DOCS}${file.includes('/') ? file : `port/${file}`}`;

/** "v0.17.0" -> "Every suspension": what a release was about, for the changelog. */
export function titleForVersion(tag: string): string | undefined {
  for (const phase of PHASES) {
    const task = phase.tasks.find((t) => t.version === tag);
    if (task) return task.title;
  }
  return undefined;
}
