// Site-wide settings and copy. Edit this file to change your name, contact
// details and the text of each homepage section. No layout code lives here.
//
// Values marked TODO are placeholders you still need to confirm.

export const site = {
  // TODO: confirm the public name you want on the site.
  name: 'Anass H.',
  role: 'Freelance developer',

  // Used for the browser tab, search results and link previews.
  title: 'Anass H. · Freelance developer',
  description:
    'Freelance developer building websites for small businesses, web apps, games and machine learning tools. See the work and get in touch.',
  // TODO: set this once the site has a real address, so link previews show the image.
  url: 'https://evie001.github.io/portfolio/',

  // When true, projects with `approved: false` are shown with a small label so you can
  // review them. Set to false before publishing: unapproved projects then disappear.
  showUnapprovedProjects: false,

  hero: {
    headline: 'I turn messy problems into software people can use.',
    intro:
      'Websites for local businesses, web apps, games and machine learning tools. I design and build the whole thing: the logic, the interface and the checks that prove it works.',
  },

  contact: {
    email: 'Anasshsaini2@gmail.com',
    // Shown as text and used for the call and WhatsApp buttons. Leave empty to hide.
    phone: '+212 708 780 303',
    whatsapp: true,
    // Optional booking link, such as a Calendly page. Leave empty to hide it.
    bookingUrl: '',
    github: 'https://github.com/Evie001',
    // TODO: add your LinkedIn profile address.
    linkedin: '',
    instagram: 'https://www.instagram.com/An4ss_hs/',
    // Optional extra links, for example Upwork or Fiverr.
    other: [] as { label: string; url: string }[],
    invitation:
      'Tell me what you want to build and roughly when you need it. I reply with questions or a first plan, usually within a day.',
  },

  services: [
    {
      title: 'Websites for small businesses',
      body: 'A fast, good-looking site that works on a phone and turns visitors into calls and WhatsApp messages. In French, Arabic or English, with your real details and nothing made up.',
      deliverables: ['One-page or multi-page site', 'WhatsApp, call and map buttons', 'French, Arabic or English', 'Hosting setup and small updates'],
      proof: 'rabat-websites',
    },
    {
      title: 'Web apps and business tools',
      body: 'A dashboard or internal tool that replaces spreadsheets and guesswork: accounts, a real database, background jobs, optional AI features and tests that catch mistakes before your users do.',
      deliverables: ['Dashboards and admin tools', 'FastAPI back end, Next.js or React front end', 'PostgreSQL database', 'Automated tests and setup guide'],
      proof: 'ai-commerce-manager',
    },
    {
      title: 'Games for Roblox and the web',
      body: 'Gameplay that feels good and keeps working: combat, levels, progression, shops and saved player data for Roblox, or a complete browser game ready for web game portals.',
      deliverables: ['Roblox systems in Luau, with server-checked saves and passes', 'HTML5 browser games for phone and desktop', 'Level generators and automated playtests', 'Portal-ready builds with ads and saves'],
      proof: 'games',
    },
    {
      title: 'Data and machine learning tools',
      body: 'A Python pipeline that takes your raw data, even 3D scans, cleans it, trains a model and produces results you can check. You get the code, the outputs and a plain report of where it works and where it doesn’t.',
      deliverables: ['Data cleaning and analysis', 'Classification models', '3D mesh and point cloud processing', 'Written results report'],
      proof: 'dental-boundary-detection',
    },
  ],

  process: [
    { title: 'Talk it through', body: 'You describe the goal. I write back what I’ll build, what I won’t, the price and the date.' },
    { title: 'See it early', body: 'A rough working version comes first, so you react to something real, not a document.' },
    { title: 'Shape it together', body: 'Regular updates with something to try each time. Changes are agreed before they cost you anything.' },
    { title: 'Own it', body: 'You get the code, setup instructions and the tests that show it works.' },
  ],

  about: {
    paragraphs: [
      'I’m an industrial engineering student at INPT in Rabat, Morocco. Industrial engineering taught me to think in processes and to measure results. Software is how I act on that.',
      'I like projects with a clear goal and messy inputs. I build in small steps, say plainly what works and what doesn’t yet, and use AI coding tools to move fast while every decision stays with a person.',
    ],
    facts: [
      { label: 'Studying', value: 'Industrial engineering, INPT, Rabat' },
      { label: 'Works in', value: 'Python, TypeScript, Luau, SQL' },
      { label: 'Based in', value: 'Morocco, working remotely' },
      // TODO: confirm the languages you work in with clients.
      { label: 'Speaks', value: 'English, French' },
    ],
  },
}

export type Site = typeof site
