// English copy and structured content for the Magic site.
// The i18n layer keeps every user-facing string in this dictionary so adding a
// second locale is a matter of adding a peer file and registering it in index.jsx.

export default {
  meta: {
    locale: 'en',
    label: 'English',
    short: 'EN',
    dir: 'ltr',
  },

  a11y: {
    skip: 'Skip to content',
  },

  nav: {
    brand: 'Magic',
    brandAlt: 'Magic logo',
    links: [
      { id: 'language', label: 'Language' },
      { id: 'spellbook', label: 'Spellbook' },
      { id: 'craft', label: 'Craft' },
      { id: 'a4d', label: 'a4d' },
    ],
    install: 'Install',
    get: 'Get Magic',
    github: 'View on GitHub',
    menu: 'Open menu',
    closeMenu: 'Close menu',
    languageAria: 'Current language: English. More locales are on the way.',
  },

  hero: {
    badge: 'v0.5.0 · The Magic Language',
    titleLines: ['Write', 'code.'],
    titleBottom: 'Cast worlds.',
    lead:
      'A compiled systems language with LLVM at its core, ownership at its heart, and zero ceremony in between. Write it, run it, ship it — as one native executable.',
    primary: 'Explore the language',
    secondary: 'Install Magic',
    scroll: 'Scroll to enter the spellbook',
    orbit: ['LLVM', 'JIT', 'AOT', 'mago'],
    stats: [
      { value: 'LLVM', label: 'JIT + AOT backend' },
      { value: '0.5.0', label: 'current release' },
      { value: 'MIT', label: 'open source' },
    ],
    visualAria: 'Magic wand-and-wish-star emblem surrounded by orbiting language features',
  },

  marquee: {
    items: [
      'LLVM JIT',
      'AOT NATIVE',
      'OWNERSHIP',
      'PAR FOR',
      'MAGO PACKAGES',
      '31 STDLIB MODULES',
      'LSP + DAP',
      'ZERO RUNTIME',
    ],
    aria: 'Magic language highlights',
  },

  chapters: [
    { id: 'home', index: '00', label: 'Overture', target: 'Overture' },
    { id: 'language', index: '01', label: 'Language', target: 'The Language' },
    { id: 'spellbook', index: '02', label: 'Spellbook', target: 'The Spellbook' },
    { id: 'craft', index: '03', label: 'Craft', target: 'The Craft' },
    { id: 'a4d', index: '04', label: 'a4d', target: 'The Case Study' },
    { id: 'install', index: '05', label: 'Install', target: 'The Invitation' },
  ],

  language: {
    kicker: '01 · The language',
    titleA: 'Small syntax.',
    titleEm: 'Strange power.',
    lead:
      'Magic looks familiar at first glance. Under the surface, every line is backed by a real type system, a borrow checker, and an LLVM backend that turns intent into native code.',
    quote: 'Less ceremony. More consequence.',
    cards: {
      ownership: {
        kicker: '01 / Memory',
        title: 'Memory, without a leash.',
        copy:
          'Every value has one owner. Lend it with ref, take mutable access with mut, or let it move on. Use-after-move never makes it past the compiler.',
        tags: ['move', 'ref', 'mut'],
        flow: [
          { tag: 'owner', value: 'Spell' },
          { tag: 'ref / mut', value: 'borrow' },
          { tag: 'move', value: 'new home' },
        ],
        footnote: 'checked before your code ever runs',
      },
      native: {
        kicker: '02 / Execution',
        title: 'Flow now. Flight later.',
        copy:
          'Run straight from source with the LLVM JIT, or compile a static native executable. Same language, same speed, two kinds of lift-off.',
        modes: [
          { label: 'JIT', command: 'magic hello.magic', note: 'instant feedback' },
          { label: 'AOT', command: 'magic build hello.magic -o hello.exe', note: 'static native exe' },
        ],
      },
      numbers: {
        kicker: '03 / Types',
        title: 'Precision, to the bit.',
        copy:
          'int8 to int64, uint*, float32/64. The width you asked for — no hidden boxing, no surprise coercion.',
        tags: ['int8', 'int16', 'int32', 'int64', 'uint64', 'float64'],
      },
      concurrency: {
        kicker: '04 / Concurrency',
        title: 'Many threads. One clean story.',
        copy:
          'Spawn work, reduce with par for, or open a parallel block. Ownership carries the hard part so you can keep the plot simple.',
        lines: ['spawn work(3)', 'par for x in xs:', 'parallel:'],
      },
      mago: {
        kicker: '05 / Packages',
        title: 'Packages that feel like spells.',
        copy:
          'A tiny manifest, semantic versions, transitive dependencies, a lockfile. Init, add, install, build, run — the whole ritual with one word.',
        commands: ['mago init demo', 'mago add greet --path ../greet', 'mago run'],
      },
      tooling: {
        kicker: '06 / Tooling',
        title: 'The whole ritual.',
        copy:
          'A linter, a formatter, editor intelligence over LSP, a debug adapter, and a standard library that already knows the moves.',
        items: ['magic lint', 'magic fmt', 'magic lsp', 'magic dap', '31 stdlib modules'],
      },
    },
  },

  spellbook: {
    kicker: '02 · The spellbook',
    titleA: 'Learn by writing it.',
    titleEm: 'Three tiny spells.',
    lead:
      'Magic reads like a script and checks like a ledger. Pick a spell and press run — the preview replays real compiler output from v0.5.0.',
    run: 'Run preview',
    running: 'Casting…',
    rerun: 'Run again',
    outputTitle: 'Output',
    previewNote: 'Browser preview · real compiler output',
    exitWord: 'returned',
    idleHint: 'Press run to cast this spell.',
    languageBadge: 'MAGIC',
    states: { ready: 'ready', running: 'running', complete: 'complete' },
    tabsLabel: 'Choose a Magic snippet',
    tabs: [
      {
        id: 'hello',
        label: 'Hello, magic',
        file: 'hello.magic',
        note: 'Functions, typed output, arithmetic. The JIT runs it in one breath.',
        code: `def main() -> int:
    print("Hello, magic")
    print(6 * 7)
    return 0`,
        output: ['Hello, magic', '42'],
        returned: '0',
      },
      {
        id: 'ownership',
        label: 'Ownership',
        file: 'spell.magic',
        note: 'Spell owns its name and power. boost borrows it mutably — no copies, no dangling.',
        code: `class Spell:
    name: str
    power: int

    def __init__(self, name: str, power: int) -> None:
        self.name = name
        self.power = power

def boost(mut s: Spell) -> None:
    s.power = s.power * 2

def main() -> int:
    s: Spell = Spell("wish", 21)
    boost(s)
    print(s.name)
    print(s.power)
    return 0`,
        output: ['wish', '42'],
        returned: '0',
      },
      {
        id: 'concurrency',
        label: 'Concurrency',
        file: 'squares.magic',
        note: 'par for folds 1² + 2² + … + 5² across the pool; the result lands at 55.',
        code: `def square(x: int) -> int:
    return x * x

def main() -> int:
    xs: list[int] = [1, 2, 3, 4, 5]
    total: int = 0
    par for x in xs:
        total = total + square(x)
    print(total)
    return 0`,
        output: ['55'],
        returned: '0',
      },
    ],
  },

  craft: {
    kicker: '03 · The craft',
    titleA: 'From incantation',
    titleEm: 'to artifact.',
    lead:
      'Stay in flow with the LLVM JIT, or compile once and carry a native executable anywhere. No interpreter, no runtime to install — just your idea, carved into machine code.',
    source: {
      label: '01 / Write',
      title: 'hello.magic',
      note: 'A source file. Nothing else.',
      code: `def main() -> int:
    print("Hello, Magic")
    return 0`,
    },
    build: {
      label: '02 / Build',
      title: 'One command',
      command: 'magic build hello.magic -o hello.exe',
      note: 'LLVM IR → object → static native binary.',
    },
    artifact: {
      label: '03 / Carry',
      title: 'hello.exe',
      meta: '81 KB · static native',
      note: 'Runs on a clean Windows machine with no runtime to install.',
    },
    stats: [
      { value: 'JIT', label: 'instant run from source' },
      { value: 'AOT', label: 'static native executable' },
      { value: '81 KB', label: 'a measured hello.exe' },
      { value: '0', label: 'runtime dependencies' },
    ],
    docsCta: 'Read the build guide',
    footnote:
      'The Windows installer bundles the compiler, LLVM/JIT runtime and a trimmed GCC toolchain, so magic build just works.',
  },

  a4d: {
    kicker: '04 · Case study — a4d',
    titleA: 'One recipe.',
    titleEm: 'A living elephant.',
    lead:
      'a4d is a complete 3D modeling CLI written entirely in Magic. It reads a compact, line-based recipe and weaves it into a real triangle mesh. No heavy engine, no runtime — just a 234 KB native executable with a wand.',
    tags: ['a4d 1.0.0', 'Pure Magic', 'GLB', 'glTF', 'PLY', 'OBJ'],
    viewer: {
      hint: 'Drag to orbit · scroll to zoom',
      autoRotate: 'Auto-rotate',
      loading: 'Summoning the elephant…',
      errorTitle: 'The 3D spell could not load.',
      errorNote: 'WebGL or the model file is unavailable — here is the still-life instead.',
      alt: 'The a4d elephant: a round blue-grey elephant with rosy inner ears and a curling trunk',
      aria: 'Interactive 3D model of the a4d elephant',
    },
    facts: [
      { value: 39, label: 'primitives', decimals: 0 },
      { value: 27494, label: 'vertices', decimals: 0 },
      { value: 48408, label: 'triangles', decimals: 0 },
      { value: 11, label: 'materials', decimals: 0 },
      { value: 1.25, label: 'MB GLB', decimals: 2 },
      { value: 234, label: 'KB executable', decimals: 0 },
    ],
    buildTime: '0.24–0.36 s',
    buildTimeLabel: 'to generate + export, end to end',
    sizeLabel: 'a3d',
    sizeValue: '9.4 MB',
    sizeNow: '234 KB',
    sizeResult: '39× smaller',
    sizeCaption: 'the same idea, reborn as a single native file',
    recipeTitle: 'elephant.a4d',
    recipeNote: '39 primitives. 11 materials. One continuous tube for the trunk.',
    recipe: `# a tiny, readable recipe
material name=skin color=#8FA8BA roughness=0.82
ellipsoid name=body radii=1.12,0.95,0.86 at=0,1.38,0 material=skin
ellipsoid name=head radii=0.72,0.66,0.62 at=0,2.06,0.72 material=skin
tube name=trunk points=0,1.99,1.22;0,1.76,1.5;... radii=0.28,0.255,...
ellipsoid name=eye_white_L radii=0.092,0.108,0.055 at=-0.34,2.19,1.235 material=eye_white
capsule name=tusk_a_L from=-0.26,1.63,1.28 to=-0.4,1.46,1.5 radius=0.08 material=ivory`,
    commandLabel: 'Build it yourself',
    command: 'a4d.exe build models/elephant.a4d -o elephant.glb --report elephant.report.json',
    sourceCta: 'Explore the repository',
    guideCta: 'Read the a4d guide',
    quote: 'The recipe is the model. The executable is the whole workshop.',
  },

  install: {
    kicker: '05 · Take the wand',
    titleA: 'Install Magic.',
    titleEm: 'Keep the spark.',
    lead:
      'Everything you need to write, run, and ship Magic in one Windows installer — or build it from source in a few commands. No account. MIT licensed.',
    primary: 'Download for Windows',
    primaryMeta: 'Magic 0.5.0 · x64 · ~61 MB',
    secondary: 'VS Code extension',
    secondaryMeta: 'Marketplace · or VSIX from Releases',
    github: 'Star on GitHub',
    ctaNote: 'Windows x64 · per-user install · no account needed',
    cards: {
      binary: {
        kicker: 'Recommended',
        title: 'Windows installer',
        copy:
          'Bundles magic, mago, magic-lsp, magic-dap, the LLVM/JIT runtime and a trimmed GCC toolchain. Per-user install — no admin required.',
        meta: 'v0.5.0 · x64 · ~61 MB',
        action: 'Download the installer',
      },
      source: {
        kicker: 'For developers',
        title: 'Build from source',
        copy: 'Pixi prepares the environment; gcc links native builds.',
        commands: [
          'git clone https://github.com/djjty/magic.git',
          'cd magic',
          'pixi install',
          'pixi run magic --version',
        ],
        action: 'Open the repository',
      },
      vscode: {
        kicker: 'For editors',
        title: 'Magic Language for VS Code',
        copy:
          'Syntax, diagnostics, completion, outline, run/build commands and debugging. Search Magic Language, or install the VSIX offline.',
        command: 'code --install-extension magic-lang.magic-language',
        action: 'Open Marketplace',
        offline: 'Download VSIX',
      },
    },
    languageTitle: 'Language',
    languageValue: 'English',
    languageNote: 'More locales are on the way.',
    copy: 'Copy',
    copied: 'Copied',
    docs: [
      { label: 'Documentation', href: 'https://github.com/djjty/magic#readme' },
      { label: 'Build guide', href: 'https://github.com/djjty/magic/blob/master/docs/build.md' },
      { label: 'Releases', href: 'https://github.com/djjty/magic/releases/latest' },
    ],
  },

  footer: {
    tagline: 'A language for impossible ideas.',
    navTitle: 'Find your way',
    blurb:
      'Magic is an experimental compiled language. The spark is real; the API may still move. MIT licensed, built in the open.',
    madeWith: 'Made with SolidJS, Material UI, Anime.js & Magic UI-inspired motion.',
    copyright: 'Magic contributors · MIT licensed',
    backTop: 'Back to the top',
    links: [
      { label: 'GitHub', href: 'https://github.com/djjty/magic' },
      { label: 'Releases', href: 'https://github.com/djjty/magic/releases/latest' },
      { label: 'Marketplace', href: 'https://marketplace.visualstudio.com/items?itemName=magic-lang.magic-language' },
      { label: 'a4d', href: 'https://github.com/djjty/magic/tree/master/examples/a4d' },
    ],
  },

  dialog: {
    title: 'Take the wand.',
    lead: 'Pick your way in. All roads lead to the same Magic 0.5.0.',
    close: 'Close',
    releaseNote: 'Prefer the long way? Clone the repo and let pixi prepare the environment.',
    options: [
      {
        id: 'windows',
        kicker: 'Windows x64',
        title: 'The installer',
        copy:
          'The fastest route. Compiler, mago, LSP/DAP, LLVM/JIT runtime and GCC — bundled, per-user, no admin.',
        action: 'Download .exe',
        href: 'https://github.com/djjty/magic/releases/latest/download/Magic-0.5.0-windows-x64-setup.exe',
      },
      {
        id: 'vscode',
        kicker: 'VS Code',
        title: 'Magic Language extension',
        copy: 'Syntax, diagnostics, completion, run/build commands and debugging where you write.',
        action: 'Open Marketplace',
        href: 'https://marketplace.visualstudio.com/items?itemName=magic-lang.magic-language',
      },
      {
        id: 'source',
        kicker: 'Developers',
        title: 'Build from source',
        copy: 'Clone the repository, run pixi install, then pixi run magic --version.',
        action: 'Open GitHub',
        href: 'https://github.com/djjty/magic',
      },
    ],
  },
};
