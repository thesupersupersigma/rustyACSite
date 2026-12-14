// The questions on /faq. `html` is the answer as it is shown; `text` is the same answer as plain
// text for the FAQPage JSON-LD (search engines read that one). Keep the two saying the same thing.
//
// Every fact comes from the rustyAC repo; the source is named above each answer. The answer to
// "who made it, and was AI used?" is a placeholder the owner fills in: do not write it.
import { LINKS, TRADEMARK_LINE } from '../lib/site';

export interface Faq {
  id: string;
  question: string;
  html: string;
  text: string;
}

export interface FaqGroup {
  title: string;
  items: Faq[];
}

export const AI_DISCLAIMER = 'put ai disclaimer here';

const a = (href: string, label: string) => `<a href="${href}"${href.startsWith('/') ? '' : ' rel="noopener"'}>${label}</a>`;

export const FAQ: FaqGroup[] = [
  {
    title: 'The project',
    items: [
      {
        // rustyAC LICENSING.md, "Trademark"; packaging/HOW_TO_RUN.txt, section 4
        id: 'official',
        question: 'Is this affiliated with Kunos, or official?',
        html: `<p>No. ${TRADEMARK_LINE}</p>`,
        text: `No. ${TRADEMARK_LINE}`,
      },
      {
        // LICENSING.md ("No Assetto Corsa files"); HOW_TO_RUN.txt, section 1
        id: 'legal',
        question: 'Is it legal?',
        html: '<p>These are the facts; this is not legal advice. The Windows and Linux downloads hold no game files: not the program, not its cars or tracks, not its sounds. They read them from your own Assetto Corsa install and write nothing into the game’s folder. The browser preview on this site comes with a set of cars and tracks ready to drive, or opens your own Assetto Corsa folder, whose files stay on your computer. rustyAC’s own code is open source.</p>',
        text: 'These are the facts; this is not legal advice. The Windows and Linux downloads hold no game files: not the program, not its cars or tracks, not its sounds. They read them from your own Assetto Corsa install and write nothing into the game’s folder. The browser preview on this site comes with a set of cars and tracks ready to drive, or opens your own Assetto Corsa folder, whose files stay on your computer. rustyAC’s own code is open source.',
      },
      {
        // docs/port/sctm.md, section 4 ("Rust never contracts or reorders float operations on its own"); docs/port/web.md (the same crates as WebAssembly)
        id: 'rust',
        question: 'Why Rust?',
        html: `<p>rustyAC is a rewrite of the game, not a patch on the original program, and Rust is the language it is written in. Two things about Rust help a port like this. Built the way rustyAC builds it, it never reorders or merges floating-point operations by itself, so the code computes exactly what is written, which a bit-exact port depends on. And the same code compiles to WebAssembly, which is how the browser build runs the same physics. ${a('/how-it-works', 'How it works')} has the whole method.</p>`,
        text: 'rustyAC is a rewrite of the game, not a patch on the original program, and Rust is the language it is written in. Two things about Rust help a port like this. Built the way rustyAC builds it, it never reorders or merges floating-point operations by itself, so the code computes exactly what is written, which a bit-exact port depends on. And the same code compiles to WebAssembly, which is how the browser build runs the same physics.',
      },
      {
        id: 'who',
        question: 'Who made it, and was AI used?',
        html: `<p>${AI_DISCLAIMER}</p>`,
        text: AI_DISCLAIMER,
      },
      {
        // src/pages/creators.astro, "Using the material"
        id: 'video',
        question: 'Can I make a video about rustyAC?',
        html: `<p>Yes, and you do not need to ask. ${a('/creators', 'For creators')} has the facts, the logo, pictures and how to record your own. The logo may be shown unchanged; for any other use of it, please ask first.</p>`,
        text: 'Yes, and you do not need to ask. rustyac.com/creators has the facts, the logo, pictures and how to record your own. The logo may be shown unchanged; for any other use of it, please ask first.',
      },
      {
        // README.md, "Contributing" and the Discord line
        id: 'help',
        question: 'How can I help?',
        html: `<p>Try it and say what broke: join the ${a(LINKS.discord, 'Discord')} or open an ${a(`${LINKS.github}/issues`, 'issue on GitHub')}. Pull requests are welcome too; every one gets reviewed.</p>`,
        text: 'Try it and say what broke: join the Discord or open an issue on GitHub. Pull requests are welcome too; every one gets reviewed.',
      },
    ],
  },
  {
    title: 'What you need',
    items: [
      {
        // HOW_TO_RUN.txt, section 1
        id: 'need-ac',
        question: 'Do I need Assetto Corsa?',
        html: `<p>For the Windows and Linux downloads, yes. The tracks, the car models, the car data and the sound are all read from your own Assetto Corsa install. rustyAC finds it by itself in Steam’s usual place and in every other Steam library. For the ${a('/play', 'browser preview')} on this site, no: it comes with a set of cars and tracks ready to drive, and you can open your own Assetto Corsa folder to drive your own.</p>`,
        text: 'For the Windows and Linux downloads, yes. The tracks, the car models, the car data and the sound are all read from your own Assetto Corsa install. rustyAC finds it by itself in Steam’s usual place and in every other Steam library. For the browser preview on this site, no: it comes with a set of cars and tracks ready to drive, and you can open your own Assetto Corsa folder to drive your own.',
      },
      {
        // rustyAC docs/releases/v1.1.0.md to v1.1.6.md; docs/csp/plan.md
        id: 'csp',
        question: 'Does Custom Shaders Patch (CSP) work?',
        html: `<p>Partly, and it is the work in progress. By default rustyAC is plain Assetto Corsa 1.16, bit for bit. With <code>--csp</code> (since v1.1.0) it reads CSP’s extended car and track data, so mod cars that need CSP for that data load, and it joins AssettoServer’s CSP servers (v1.1.6). CSP’s own physics engine is being ported and is still experimental, behind <code>--csp --csp-core</code>. CSP’s look (its lights, weather and rain), its Lua apps and its COSMIC suspension come later. ${a('/progress', 'Progress')} shows where it stands.</p><p>Until CSP’s physics is done, a car will not handle the same in rustyAC as in your own game if CSP is switched on there: CSP changes the physics, even for a standard car.</p>`,
        text: 'Partly, and it is the work in progress. By default rustyAC is plain Assetto Corsa 1.16, bit for bit. With --csp (since v1.1.0) it reads CSP’s extended car and track data, so mod cars that need CSP for that data load, and it joins AssettoServer’s CSP servers (v1.1.6). CSP’s own physics engine is being ported and is still experimental, behind --csp --csp-core. CSP’s look (its lights, weather and rain), its Lua apps and its COSMIC suspension come later. Until CSP’s physics is done, a car will not handle the same in rustyAC as in your own game if CSP is switched on there: CSP changes the physics, even for a standard car.',
      },
      {
        // HOW_TO_RUN.txt, section 2 (rustyac-launcher.exe; race.ini and assists.ini); brainstorm.md, Roadmap ("Content Manager support" after v2.0)
        id: 'content-manager',
        question: 'Does it work with Content Manager?',
        html: '<p>Not yet: Content Manager starts Assetto Corsa, not rustyAC, and support for it is planned for later. rustyAC comes with Assetto Corsa’s own launcher instead (<code>rustyac-launcher.exe</code>). Started on its own, <code>rustyac.exe</code> reads the conditions and driving aids of the session you last set up from Assetto Corsa’s settings files, and Content Manager writes those files too.</p>',
        text: 'Not yet: Content Manager starts Assetto Corsa, not rustyAC, and support for it is planned for later. rustyAC comes with Assetto Corsa’s own launcher instead (rustyac-launcher.exe). Started on its own, rustyac.exe reads the conditions and driving aids of the session you last set up from Assetto Corsa’s settings files, and Content Manager writes those files too.',
      },
      {
        // HOW_TO_RUN.txt, section 1; docs/releases/v1.1.0.md (--csp) and v1.1.6.md (adding cars and tracks)
        id: 'mods',
        question: 'Do mods work?',
        html: `<p>A mod car or track that plain Assetto Corsa can load works in rustyAC too. Mod cars that need CSP only for its extended data load with <code>--csp</code>; those that need CSP’s own suspension, or whose files are encrypted for CSP, do not yet. Since v1.1.6 you can add cars and tracks from a folder or a zip, in the launcher and in the browser. See ${a('/compatibility', 'compatibility')}.</p>`,
        text: 'A mod car or track that plain Assetto Corsa can load works in rustyAC too. Mod cars that need CSP only for its extended data load with --csp; those that need CSP’s own suspension, or whose files are encrypted for CSP, do not yet. Since v1.1.6 you can add cars and tracks from a folder or a zip, in the launcher and in the browser.',
      },
      {
        // docs/releases/v1.1.7.md ("Linux", Known gaps); docs/platform_differences.md; docs/platforms.md
        id: 'mac-linux',
        question: 'Does it run on Mac or Linux?',
        html: `<p>Windows 10 or 11 (64-bit), <strong>Linux since v1.1.7</strong>, and ${a('/play', 'the browser')} (Chrome or Edge on a computer). The Linux build is native: it needs a 64-bit PC with glibc 2.35 or newer (Ubuntu 22.04, Debian 12, Mint 21, Fedora 36 and up), and your own Assetto Corsa files, which it finds by itself in a Steam install under Proton. It has no post-processing, Python apps, VR or CSP yet. ${a('/download#linux', 'How to run it')}. macOS is planned. What differs between them is listed in ${a(`${LINKS.github}/blob/master/docs/platform_differences.md`, 'platform_differences.md')}.</p>`,
        text: 'Windows 10 or 11 (64-bit), Linux since v1.1.7, and the browser (Chrome or Edge on a computer). The Linux build is native: it needs a 64-bit PC with glibc 2.35 or newer (Ubuntu 22.04, Debian 12, Mint 21, Fedora 36 and up), and your own Assetto Corsa files, which it finds by itself in a Steam install under Proton. It has no post-processing, Python apps, VR or CSP yet. macOS is planned. What differs between them is listed in docs/platform_differences.md on GitHub.',
      },
      {
        // docs/platform_differences.md (the Browser column); docs/releases/v1.0.0.md ("Known gaps", Browser); v1.1.6.md
        id: 'browser',
        question: 'What can the browser build not do?',
        html: `<p>It runs the same game: the launcher, the physics, the AI, AC’s renderer on WebGPU, the HUD and apps, the sound and online play. What it lacks: post-processing (YEBIS), Python apps, VR and triple screens, TrackIR, Steam, and wheels and force feedback (gamepads only). It has no CSP mode. Keys follow their place on the keyboard, not the letter printed on them, and a few settings files are not saved on exit. ${a(`${LINKS.github}/blob/master/docs/platform_differences.md`, 'The full list')}.</p>`,
        text: 'It runs the same game: the launcher, the physics, the AI, AC’s renderer on WebGPU, the HUD and apps, the sound and online play. What it lacks: post-processing (YEBIS), Python apps, VR and triple screens, TrackIR, Steam, and wheels and force feedback (gamepads only). It has no CSP mode. Keys follow their place on the keyboard, not the letter printed on them, and a few settings files are not saved on exit.',
      },
    ],
  },
  {
    title: 'What it can do',
    items: [
      {
        // docs/releases/v1.0.0.md ("Online"); docs/port/multiplayer.md, multiplayer_web.md; docs/releases/v1.1.6.md
        id: 'multiplayer',
        question: 'Is there multiplayer?',
        html: '<p>Yes. rustyAC joins Assetto Corsa servers (<code>acServer</code>) with the game’s own online client, ported one to one; the browser joins through a WebSocket gateway next to the server. With <code>--csp</code> it also joins AssettoServer’s CSP servers and shows their AI traffic, except servers that ask for a Steam ticket, which comes later.</p>',
        text: 'Yes. rustyAC joins Assetto Corsa servers (acServer) with the game’s own online client, ported one to one; the browser joins through a WebSocket gateway next to the server. With --csp it also joins AssettoServer’s CSP servers and shows their AI traffic, except servers that ask for a Steam ticket, which comes later.',
      },
      {
        // docs/port/ai.md (v0.27.0); docs/port/web_launcher.md (AI in the browser, v0.37.2)
        id: 'ai',
        question: 'Are there AI opponents?',
        html: '<p>Yes: the game’s own AI drivers, in quick races, race weekends and the other modes, on the desktop and in the browser.</p>',
        text: 'Yes: the game’s own AI drivers, in quick races, race weekends and the other modes, on the desktop and in the browser.',
      },
      {
        // docs/port/launcher.md, menus.md, gui_hud.md, apps_user.md; docs/releases/v1.0.0.md
        id: 'menus',
        question: 'Are there menus?',
        html: '<p>Yes: Assetto Corsa’s own launcher (with the theme from your install), its in-game menus, the HUD, the setup editor and the apps. The command line still works too.</p>',
        text: 'Yes: Assetto Corsa’s own launcher (with the theme from your install), its in-game menus, the HUD, the setup editor and the apps. The command line still works too.',
      },
    ],
  },
];
