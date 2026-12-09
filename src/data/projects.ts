// Every project on the site lives in this file. To add a project, copy one
// entry, change the fields, and put its screenshots in
// source-images/<slug>/ before running `npm run images`.
//
// Fields:
//   slug        short id used in links (#case-<slug>) and image folders
//   featured    true = shown on the homepage with a full case study (pick 3 to 5)
//   approved    false = needs your OK before it goes public (see site.ts)
//   status      'Finished' | 'In progress' | 'Prototype' | 'Experiment'
//   images      file names in public/projects/<slug>/ without .webp; the first is the cover
//   parts       optional sub-projects shown inside one case study (used for the games)
//   caseStudy   only needed for featured projects

export type Category = 'Machine learning' | 'Web app' | 'Website' | 'Game' | 'Front end'

export interface Shot {
  file: string
  alt: string
  portrait?: boolean // tall image (phone screen, poster): kept at its own shape
}

// A project made of several smaller ones, such as a set of games.
export interface Part {
  title: string
  platform: string
  status: string
  summary: string
  images: Shot[]
  facts: string[]
  links?: { label: string; url: string }[]
}

export interface Project {
  slug: string
  title: string
  year: string
  category: Category
  status: 'Finished' | 'In progress' | 'Prototype' | 'Experiment'
  featured: boolean
  approved: boolean
  summary: string
  forWhom: string
  tags: string[]
  images: Shot[]
  links: { label: string; url: string }[]
  stats?: { value: string; label: string }[]
  parts?: Part[]
  caseStudy?: {
    context: string
    goal: string
    role: string
    built: string[]
    decision: { title: string; body: string }
    result: string
    limits?: string
  }
}

export const projects: Project[] = [
  {
    slug: 'games',
    title: 'Three original games',
    year: '2026',
    category: 'Game',
    status: 'In progress',
    featured: true,
    approved: true,
    summary:
      'A Roblox survival game and two browser games, each designed and built from scratch: Last Lantern, the light-path puzzle Lanternlight and the one-button swinging game Silkline.',
    forWhom: 'Players, and studios or portals looking for finished, tested games.',
    tags: ['Luau', 'Roblox Studio', 'JavaScript', 'HTML5 canvas', 'Game design', 'Automated testing'],
    images: [
      { file: 'lantern-hollow-combat', alt: 'Last Lantern: the Lantern Keeper fights a horde with Lantern Flare' },
      { file: 'lanternlight-cover', alt: 'Lanternlight: a beam of light bounces off mirrors to light paper lanterns' },
      { file: 'silkline-play', alt: 'Silkline: a little spider swings on silk through a moonlit forest, collecting dewdrops' },
    ],
    links: [{ label: 'Last Lantern source on GitHub', url: 'https://github.com/Evie001/last-lantern' }],
    stats: [
      { value: '3', label: 'games built from scratch' },
      { value: '60', label: 'Lanternlight puzzle levels' },
      { value: '5', label: 'Last Lantern chapters' },
      { value: '200', label: 'bot-played Silkline runs' },
    ],
    caseStudy: {
      context: 'Personal game projects, 2026.',
      goal: 'Make games that are fun from the first minute and solid underneath: fair difficulty, saved progress, and no bugs that only show up after release.',
      role: 'I designed all three games and built them with an AI coding assistant.',
      built: [
        'Last Lantern: a Roblox game with waves, bosses, classes, upgrades, a shop, missions and server-checked game passes',
        'Lanternlight: a browser puzzle with 60 levels, a daily puzzle, a level generator and a solver',
        'Silkline: an endless one-button browser game with three kinds of buds and unlockable spider colours',
        'All graphics and sound for the two browser games are generated in code, with no image or audio files',
        'Ad and save hooks for the CrazyGames web portal in both browser games',
      ],
      decision: {
        title: 'Let the computer test the game',
        body: 'Each game keeps its rules apart from its graphics, so code can play it. Last Lantern compares balance changes with automated playtests. Lanternlight’s solver proves every level can be solved and finds the fewest taps needed. A bot played Silkline 200 times to check difficulty and look for runs where the player gets stuck.',
      },
      result: 'Three playable games. Silkline has been submitted to the CrazyGames portal, and Lanternlight is ready to follow it. Last Lantern runs in Roblox Studio with five chapters and a full progression loop.',
    },
    parts: [
      {
        title: 'Last Lantern',
        platform: 'Roblox · Luau',
        status: 'In progress',
        summary: 'Carry the last lantern through a haunted night, pick new abilities as you level up and beat each chapter’s boss to reach dawn.',
        images: [
          { file: 'chapter-lobby', alt: 'Last Lantern lobby with the Lantern Hollow chapter selected' },
          { file: 'level-up-choices', alt: 'Three ability choices offered at level-up during a run' },
        ],
        facts: [
          '5 chapters with bosses, then an Endless Night mode',
          '4 classes, 13+ enemy types and ability evolutions',
          'Fast combat on the player’s device; gold, upgrades and paid passes checked by the server',
          'Saves tested against a mock data store before going live',
        ],
        links: [{ label: 'Source on GitHub', url: 'https://github.com/Evie001/last-lantern' }],
      },
      {
        title: 'Lanternlight',
        platform: 'Browser · HTML5',
        status: 'Draft on CrazyGames',
        summary: 'A calm light-path puzzle. Tap mirrors to turn them and guide a beam through a moonlit garden until every paper lantern glows.',
        images: [{ file: 'lanternlight-cover', alt: 'Lanternlight cover: a lit puzzle board with mirrors and lanterns' }],
        facts: [
          '60 levels plus a new daily puzzle each day',
          'A solver checks every level and sets the 3-star target',
          'Splitters, locked mirrors and crystals that must stay dark',
          'Works with touch, mouse or keyboard, with undo',
        ],
      },
      {
        title: 'Silkline',
        platform: 'Browser · HTML5',
        status: 'In review on CrazyGames',
        summary: 'A one-button swinging game. Hold to throw silk at a glowing bud, swing, and let go at the right moment to fly to the next one.',
        images: [
          { file: 'silkline-cover', alt: 'Silkline cover art' },
          { file: 'silkline-play-2', alt: 'Silkline gameplay in the dusk forest' },
        ],
        facts: [
          'Gold, red and blue buds that change how each swing plays',
          '6 spider colours to unlock with dewdrops',
          'A bot played 200 runs: no stuck levels and no crashes',
          '18 checks of the portal’s ad, mute and save hooks',
        ],
      },
    ],
  },
  {
    slug: 'ai-commerce-manager',
    title: 'AI Commerce Manager',
    year: '2026',
    category: 'Web app',
    status: 'In progress',
    featured: true,
    approved: true,
    summary:
      'A full web app for running a small Etsy shop on evidence. It takes a product from idea to listing to weekly results, and shows the real profit of each listing.',
    forWhom: 'Small online sellers who want to make decisions from their numbers, not hunches.',
    tags: ['FastAPI', 'Next.js', 'TypeScript', 'PostgreSQL', 'Celery', 'Ollama', 'Playwright'],
    images: [
      { file: 'home', alt: 'Shop Manager home screen in dark mode, showing the next step for a digital planner product' },
      { file: 'listing-preview', alt: 'Listing preview with price, profit per sale and the checks a listing must pass before publishing' },
      { file: 'money', alt: 'Money page with available cash, reserve, profit and budgets' },
      { file: 'home-portrait', alt: 'Home screen on a phone', portrait: true },
    ],
    links: [{ label: 'Source code on GitHub', url: 'https://github.com/Evie001/etsy-ai-commerce-manager' }],
    stats: [
      { value: '$0', label: 'to run in Free Mode' },
      { value: '5', label: 'steps from idea to decision' },
      { value: '2', label: 'locks before anything goes live' },
    ],
    caseStudy: {
      context: 'A personal product, built to start an Etsy shop from $100 of capital.',
      goal: 'Help a seller decide what to make and what to stop, using real evidence and real profit, while keeping the money safe.',
      role: 'I designed and built the whole app: back end, database, front end and tests.',
      built: [
        'A research inbox that compares product ideas and labels weak or out-of-date evidence',
        'Product preparation: listing text, price, image prompts and files, ready when an idea is approved',
        'Profit per listing, traced to each line of Etsy’s monthly statement, with imports that never double count',
        'A weekly review that picks the listing needing attention and turns it into an experiment',
        'Light and dark themes, a phone layout and Ctrl+K search',
      ],
      decision: {
        title: 'Nothing real happens without a person',
        body: 'The app starts in a practice mode with simulated money. Publishing, ordering or spending needs two separate switches to be opened, and publishing always needs a person to confirm in their own words. Paid services are blocked by default and AI runs locally through Ollama, so the app costs nothing to run.',
      },
      result: 'A working app that a seller can run on a Windows PC with one double-click, with backups that are checked to restore and end-to-end tests in a real browser.',
    },
  },
  {
    slug: 'driving-school-platform',
    title: 'Driving school platform: website, student portal and admin',
    year: '2026',
    category: 'Web app',
    status: 'Prototype',
    featured: true,
    approved: true,
    summary:
      'A three-part demo for a driving school in Rabat: a trilingual website that turns visitors into sign-ups, a student portal for lessons and theory practice, and an admin dashboard with a scheduling engine that refuses double bookings.',
    forWhom: 'Driving schools that run registrations, lessons and payments on the phone, WhatsApp and paper.',
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Zod', 'Playwright', 'French / Arabic / English'],
    images: [
      { file: 'home', alt: 'Driving school homepage: a blue road-sign hero with a road running to the horizon and a sign-up button' },
      { file: 'planning', alt: 'Admin weekly planning: lessons by instructor and car, a maintenance block and a new-lesson form' },
      { file: 'dashboard', alt: 'Admin overview with today’s lessons, demand, instructor load and vehicle deadlines, on fictional data' },
      { file: 'home-portrait', alt: 'The driving school homepage on a phone', portrait: true },
      { file: 'student-portal-portrait', alt: 'Student portal on a phone: training progress, quiz average and balance due', portrait: true },
    ],
    links: [],
    stats: [
      { value: '3', label: 'languages, Arabic right to left' },
      { value: '87', label: 'automated tests passing' },
      { value: '100', label: 'Lighthouse accessibility score' },
    ],
    caseStudy: {
      context: 'A sales demo I built in December 2026 to pitch a driving school in Hay Nahda, Rabat. Every student, payment and lesson in it is fictional.',
      goal: 'Show the owner more than a website: how fewer phone calls, a conflict-free planning and visible unpaid balances would change his week.',
      role: 'I researched the business, set the product scope and design direction, and built and tested the platform with an AI coding assistant (Claude Code), reviewing every screen myself.',
      built: [
        'A public site in French, Arabic (right to left) and English with a three-step sign-up form and prefilled WhatsApp messages',
        'A road-rules quiz with original illustrated questions, practice and timed mock-exam modes, and weak-topic tips',
        'A student portal: lessons calendar, progress milestones, documents checklist, payments and printable receipts',
        'An admin dashboard: sign-up pipeline as a list and Kanban, planning, instructors, cars, exams, payments, reports and automation previews',
        'A scheduling engine that blocks instructor, car and student double bookings, closed hours and maintenance, and suggests the least-busy free slot',
        'Four roles checked on the server, so a student or instructor only ever sees their own records',
      ],
      decision: {
        title: 'Nothing invented about a real business',
        body: 'Only three facts about the school could be verified in public: its name, its address and its founding year. Everything else, from phone number to prices, is shown as a placeholder to fill in with the owner. Official rules such as the 32/40 theory pass mark carry their source, and the quiz is labelled as awaiting an instructor’s review.',
      },
      result: 'A working demo the owner can try on his phone. 57 unit tests and 30 browser tests pass, Lighthouse scores 100 for accessibility, and there is no sideways scrolling from 320 to 1920 pixels wide.',
      limits: 'It runs on fictional data kept in memory. A real launch needs a database, real logins, a verified WhatsApp Business number and the owner’s approval of every text.',
    },
  },
  {
    slug: 'flower-market',
    title: 'Flower shop storefront with a custom bouquet builder',
    year: '2026',
    category: 'Website',
    status: 'Prototype',
    featured: true,
    approved: true,
    summary:
      'A trilingual storefront demo for a florist in central Rabat: a catalogue of bouquets, a ten-step custom bouquet builder with a live preview, WhatsApp ordering and an owner dashboard.',
    forWhom: 'Flower shops that take most orders by phone and WhatsApp and want customers to choose before they call.',
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'SVG', 'Playwright', 'French / Arabic / English'],
    images: [
      { file: 'home', alt: 'Florist homepage with a bouquet photo, occasions and an order button' },
      { file: 'bouquet-builder', alt: 'Custom bouquet builder: flower choices with a live drawing of the bouquet and a price estimate' },
      { file: 'dashboard', alt: 'Owner dashboard with an orders board, on fictional data' },
      { file: 'home-portrait', alt: 'The florist homepage on a phone', portrait: true },
      { file: 'arabic-portrait', alt: 'The Arabic version of the homepage on a phone, right to left', portrait: true },
    ],
    links: [],
    stats: [
      { value: '23', label: 'bouquets with filters and search' },
      { value: '10', label: 'steps in the bouquet builder' },
      { value: '58', label: 'automated tests passing' },
    ],
    caseStudy: {
      context: 'A sales demo I built in 2026 for a flower shop on place Moulay Hassan in Rabat. Photos are licensed illustrations, not the shop’s, and prices are examples.',
      goal: 'Let customers pick or design a bouquet on their phone and send a clear order, so the shop spends less time answering the same questions.',
      role: 'I set the scope and design direction and built and tested the site with an AI coding assistant (Claude Code), reviewing every page myself.',
      built: [
        'A catalogue of 23 bouquets with search, filters, quick view, favourites and a bag that survives a reload',
        'A ten-step bouquet builder that draws the bouquet live and gives an honest price range',
        'A rule-based bouquet advisor that hands weddings and large budgets to a person',
        'WhatsApp orders written for the customer, shown as a preview in demo mode',
        'An owner dashboard with an orders board, products, customers, deliveries and analytics',
        'French, Arabic (right to left) and English, with local search groundwork and no fake ratings',
      ],
      decision: {
        title: 'An estimate, not a fake checkout',
        body: 'The shop doesn’t take payments online, so the site never pretends to. The bag ends in an order request and a WhatsApp message, and custom bouquets show a price range the florist confirms, instead of a total that might be wrong.',
      },
      result: 'A complete demo ready to show the owner. 35 unit tests and 23 browser tests pass on desktop and phone sizes.',
      limits: 'On a throttled phone connection the largest image appears in 2.4 to 5.5 seconds, slower than the target on most pages. Fixing it is listed as the next step.',
    },
  },
  {
    slug: 'rabat-websites',
    title: 'Websites for local businesses in Rabat',
    year: '2026',
    category: 'Website',
    status: 'In progress',
    featured: true,
    approved: true,
    summary:
      'Fast one-page websites for driving schools, caterers, venues and shops in Rabat that only had a Google Maps listing. Each site is in French and Arabic, with one-tap WhatsApp and call buttons.',
    forWhom: 'Small local businesses that want customers to find them and get in touch from a phone.',
    tags: ['HTML', 'CSS', 'Python', 'Responsive design', 'French / Arabic'],
    images: [
      { file: 'brahim-agha', alt: 'Website for Auto-école Brahim Agha, a driving school in Rabat, with its Google rating and WhatsApp sign-up button' },
      { file: 'samraa', alt: 'Demo website for Samraa, a caterer and event hall in Rabat' },
      { file: 'dkik-rachid', alt: 'Demo website for a driving school in Rabat' },
      { file: 'brahim-agha-portrait', alt: 'The driving school website on a phone', portrait: true },
      { file: 'kamis-caftan-portrait', alt: 'Demo website for a caftan rental shop on a phone', portrait: true },
    ],
    links: [],
    stats: [
      { value: '16', label: 'demo sites for local businesses' },
      { value: '2', label: 'languages on every site' },
      { value: '1', label: 'full site for a business that said yes' },
    ],
    caseStudy: {
      context: 'My own outreach to businesses in Rabat and Salé, November 2026.',
      goal: 'Show local businesses what a good website could do for them before asking them to pay for one.',
      role: 'I picked the businesses, built every site and contacted the owners.',
      built: [
        'A Python builder that turns one entry per business into a complete site, with its own colours, fonts and services',
        'Sixteen demo sites for driving schools, caterers, event halls, a beauty salon and a caftan shop',
        'A full custom site for the driving school that said yes, with photos, prices, sign-up steps and an FAQ',
        'French and Arabic on every page, with phone and WhatsApp buttons always in reach',
        'Phone and desktop screenshots of each site, sent with a short message in French or Darija',
      ],
      decision: {
        title: 'Show, then ask',
        body: 'Instead of a sales pitch, each business received a screenshot of its own site. The facts come only from its public listing. Anything unknown, like prices or capacity, is clearly marked as a placeholder to fill in together, so nothing on the page is made up.',
      },
      result: 'One driving school asked for its site to go ahead, and its full version is built. Another business asked for a call.',
    },
  },
  {
    slug: 'lexai',
    title: 'LexAI legal research assistant',
    year: '2026',
    category: 'Web app',
    status: 'Prototype',
    featured: true,
    approved: true,
    summary:
      'A prototype assistant for law and tax firms. It finds the relevant passages in a firm’s documents, drafts an answer that cites them, and blocks delivery until an expert approves.',
    forWhom: 'Lawyers and tax advisers who spend hours searching documents for the right passage.',
    tags: ['JavaScript', 'Python', 'SQLite', 'RAG', 'Ollama', 'Requirements analysis'],
    images: [
      { file: 'dashboard', alt: 'LexAI dashboard with three services: regulatory watch, contract audit and tax structuring' },
      { file: 'draft-review', alt: 'A draft with its cited source passages, awaiting expert approval' },
      { file: 'poster-portrait', alt: 'LexAI project poster: the problem, the workflow, the business model and next steps', portrait: true },
    ],
    links: [],
    stats: [
      { value: '3', label: 'services: watch, contracts, tax' },
      { value: '4', label: 'steps from source to approved export' },
    ],
    caseStudy: {
      context: 'Two-person academic project in business analysis (AMOA) at INPT, 2026.',
      goal: 'Show how a law firm could use AI without losing trust: every statement traceable to a source, and nothing delivered without an expert’s approval.',
      // TODO: confirm your exact share of the work.
      role: 'A team of two. Together we covered the business analysis and the working prototype.',
      built: [
        'A web app with three services: regulatory watch, contract audit and tax structuring',
        'Document import (PDF, TXT, Markdown) and drafts made only of cited source passages',
        'An approval step: an expert approves or asks for a correction, and only approved work can be exported',
        'A Windows desktop version and a Python back end with access control, tests and an optional local AI model',
        'Requirements, UML diagrams, a 5-minute pitch and a poster',
      ],
      decision: {
        title: 'Honest about what AI can promise',
        body: 'Citations reduce wrong answers but can’t remove them. So the app never presents a draft as advice: each result is labelled as a draft, shows its sources and must be approved by a person. The prototype also says plainly which parts are simulated.',
      },
      result: 'A working prototype that runs in any browser with fictional example files, plus a desktop app and a tested back end that can be connected to a real model and document library.',
      limits: 'Academic prototype: the examples are fictional and expert approval is simulated.',
    },
  },
  {
    slug: 'dental-boundary-detection',
    title: 'Finding teeth in 3D dental scans',
    year: '2026',
    category: 'Machine learning',
    status: 'Finished',
    featured: true,
    // TODO: confirm with 3D Smart Factory that this work can be shown publicly.
    approved: false,
    summary:
      'An engineering internship project: a Python pipeline that finds the line between each tooth and the gum on a 3D scan of a dental arch, then cuts every tooth out as its own clean 3D model.',
    forWhom: 'Dental and 3D-printing teams who need teeth separated before they can plan or print.',
    tags: ['Python', 'Machine learning', 'Random Forest', '3D meshes', 'MeshLab'],
    images: [],
    links: [],
    stats: [
      { value: '268,505', label: 'points in the 3D scan' },
      { value: '7 of 12', label: 'teeth cleanly separated' },
      { value: '13', label: 'Python modules' },
    ],
    caseStudy: {
      context: 'Engineering internship (PFA) at 3D Smart Factory, July to October 2026, as part of my industrial engineering degree at INPT.',
      goal: 'Detect where each tooth meets the gum on a 3D intraoral scan, so teeth can be separated automatically instead of by hand.',
      role: 'I built and tested the pipeline, ran the experiments and wrote the report.',
      built: [
        'A Python pipeline of 13 modules that loads the full scan as a 3D mesh',
        'A Random Forest model trained on automatically generated labels, so no hand-labelled dataset was needed',
        'Contour completion that joins detected points with the shortest path across the surface',
        'Exports of each tooth as its own mesh, plus coloured views for MeshLab',
        'A check that every export keeps the original scan’s points, order and faces exactly',
      ],
      decision: {
        title: 'Being honest about a closed contour',
        body: 'A closed line around a tooth looks like success but isn’t proof. I graded each tooth by hand as clean, partial or open, and measured how far each contour spilled into the gum, instead of reporting one flattering number.',
      },
      result: 'Seven of twelve teeth were separated cleanly and one partially. The four molars stayed open, because their contour followed the grooves of the chewing surface. That is written up as the next problem to solve.',
      limits: 'Results come from one scan, without an expert-drawn reference to compare against.',
    },
  },
  {
    slug: 'dozan',
    title: 'Dozan order list',
    year: '2020',
    category: 'Front end',
    status: 'Experiment',
    featured: false,
    // Private repository: confirm before showing it.
    approved: false,
    summary:
      'An early web page for keeping lists of buyers and their pending orders, with tasks that can be added, ticked off and deleted. Only the HTML page survives in the repository.',
    forWhom: 'A small seller tracking who ordered what.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    images: [],
    links: [],
  },
]
