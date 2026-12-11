// "What works today" on the homepage. Edit this list to change the grid. Sources: rustyAC's
// docs/releases/ (v1.0.0 to v1.1.9) and docs/platform_differences.md; every release task updates it.
export type Status = 'done' | 'mostly' | 'progress' | 'coming' | 'planned';

export interface StatusRow {
  area: string;
  status: Status;
  detail: string;
}

export const STATUS_LABEL: Record<Status, string> = {
  done: 'done',
  mostly: 'mostly done',
  progress: 'in progress',
  coming: 'coming',
  planned: 'planned',
};

export const STATUS_ROWS: StatusRow[] = [
  // docs/releases/v1.0.0.md
  { area: 'Assetto Corsa 1.16', status: 'done', detail: 'v1.0: 2,389 proof cases in 14 areas, every one identical to the game' },
  // docs/releases/v1.0.0.md, "What's in it"; v1.1.9.md (Renderer: each camera's exposure)
  { area: 'Physics and sound', status: 'done', detail: 'Every car and track plain AC loads, contacts, damage, AC’s own sound banks' },
  { area: 'Renderer', status: 'done', detail: 'AC’s Direct3D 11 renderer and YEBIS post-processing, every filter AC ships; each camera’s exposure as AC (v1.1.9)' },
  { area: 'Racing and modes', status: 'done', detail: 'AI drivers, race rules, pit stops, replays, every game mode' },
  { area: 'Launcher, HUD and apps', status: 'done', detail: 'AC’s own launcher and menus, its apps and Python apps' },
  // docs/releases/v1.0.0.md ("Online"); v1.1.6.md (AssettoServer with --csp)
  { area: 'Online', status: 'done', detail: 'Joins Assetto Corsa servers; with --csp, AssettoServer too (v1.1.6)' },
  // docs/releases/v1.1.6.md
  { area: 'Your own cars and tracks', status: 'done', detail: 'Add a folder or a zip in the launcher or the browser (v1.1.6)' },
  // docs/releases/v1.0.0.md ("Browser build", known gaps); v1.1.1-v1.1.4.md (browser fixes)
  { area: 'Browser', status: 'mostly', detail: 'The launcher, renderer, HUD and sound in a tab; no post-processing' },
  // docs/releases/v1.1.0.md to v1.1.6.md
  { area: 'Custom Shaders Patch', status: 'progress', detail: '--csp: extended car data, CSP servers; its own physics core is experimental' },
  // docs/releases/v1.1.7.md ("Linux", Known gaps); docs/platform_differences.md
  { area: 'Linux', status: 'mostly', detail: 'A native build since v1.1.7; no post-processing, Python apps, VR or CSP yet' },
  // docs/releases/v1.1.7.md (W6, I1, F1, F2); v1.1.8.md (Logitech's rev lights, Fanatec's not in it)
  { area: 'Wheels and force feedback', status: 'mostly', detail: 'AC’s controls window, H-pattern shifters, AC’s force feedback and damper (v1.1.7), Logitech rev lights (v1.1.8); no Fanatec rev lights yet' },
  // docs/platform_differences.md ("macOS is not built yet")
  { area: 'macOS', status: 'planned', detail: 'After Linux' },
];
