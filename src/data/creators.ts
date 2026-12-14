// The clips on /creators. The files are not in git: Super copies them to tsss-server (docs/deploy.md, "The
// creators' clips"). Set `live` to true only once the file is on the server: an entry that is not live has no link,
// and the page hides the whole section while none is live.
// Length and size are the files' own, from rustyAC's ignored/video/raw/ (clips.md there says how each was made).
export const CLIPS_URL = '/media/creators/';

export interface Clip {
  file: string;
  title: string;
  shows: string;
  seconds: number;
  bytes: number;
  live: boolean;
}

export const CLIPS: Clip[] = [
  {
    file: 'monza_gt3_start_cockpit_z4.mp4',
    title: 'Cockpit, race start',
    shows: 'BMW Z4 GT3 at Monza: the start from mid-grid and the run to the first chicane in traffic.',
    seconds: 25,
    bytes: 47213725,
    live: false,
  },
  {
    file: 'f2004_spa_cockpit_lap.mp4',
    title: 'Cockpit, Formula 1',
    shows: 'Ferrari F2004 at Spa: through the last chicane, down the pit straight and on towards Eau Rouge.',
    seconds: 40,
    bytes: 127480767,
    live: false,
  },
  {
    file: 'f2004_spa_heavy_clouds.mp4',
    title: 'Chase camera',
    shows: 'Ferrari F2004 at Spa from behind, under heavy clouds.',
    seconds: 25,
    bytes: 154743029,
    live: false,
  },
  {
    file: 'f2004_spa_tv.mp4',
    title: 'Trackside',
    shows: 'Ferrari F2004 at Spa from the track’s TV cameras.',
    seconds: 35,
    bytes: 79644576,
    live: false,
  },
  {
    file: 'spa_gt3_start_tv.mp4',
    title: 'A pack of AI cars, mixed GT3 field',
    shows: 'Ten cars leave the grid at Spa, from the TV cameras.',
    seconds: 30,
    bytes: 45674138,
    live: false,
  },
  {
    file: 'laguna_488_start_tv.mp4',
    title: 'A pack of AI cars, all the same car',
    shows: 'Ten Ferrari 488 GT3s leave the grid at Laguna Seca, from the TV cameras.',
    seconds: 25,
    bytes: 47847647,
    live: false,
  },
  {
    file: 'bmw_1m_spa_dusk_chase.mp4',
    title: 'Low sun at dusk',
    shows: 'BMW 1M at Spa with long shadows. It runs wide at the last chicane and spins its wheels at the barrier.',
    seconds: 25,
    bytes: 188960228,
    live: false,
  },
  {
    file: 'debug_view_vs_ac_renderer_f2004_spa.mp4',
    title: 'Debug view beside the real renderer',
    shows: 'The same drive twice, labelled: rustyAC’s early debug view on the left, the game’s renderer on the right.',
    seconds: 32,
    bytes: 145501515,
    live: false,
  },
];
