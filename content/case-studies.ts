import type { CaseStudy } from "./types";

const FRED_IMG = "/images/case-studies/fred";
const REAKTR_IMG = "/images/case-studies/reaktr";

const SCOUT_IMG = "/images/case-studies/scout";

// Live site captures from desktop Chrome at 1505 x 812 and a 382 px phone at
// 2x. The app shots use made-up people and companies: the meeting page is on
// seeded demo data, and names were swapped in the page before the review shot.
const scout: CaseStudy = {
  slug: "scout",
  title: "Scout",
  tagline: "Your AI chief of staff for outreach.",
  description:
    "How Scout works: an agent that finds people to interview, emails them from your own inbox, books the calls and turns each one into notes and evidence, with a person reviewing the first emails by default.",
  domain: "okscout.io",
  link: "https://okscout.io",
  meta: [
    { label: "Role", value: "Engineering Lead. Designed and built all of it" },
    { label: "Stack", value: "React, TypeScript, Hono, Cloudflare Workers, D1" },
    { label: "Year", value: "2026. Live at okscout.io, in early access" },
    { label: "Origin", value: "Built for our own I-Corps interviews on FRED" },
  ],
  hero: {
    src: `${SCOUT_IMG}/app-review.jpg`,
    alt: "Scout's review screen: four suggested people as cards, each with a fit score, a sentence on why they fit, the reasons listed, a source link, and Reject and Accept buttons",
    w: 1512,
    h: 760,
    domain: "app.okscout.io",
    caption: "The review screen, with made-up people. Every suggestion shows its reasons and its source before anyone says yes.",
  },
  summary:
    "Customer discovery means talking to a lot of strangers, and most of the work is everything around the call. Scout takes a goal like 15 calls with restaurant owners by December, finds people who fit, emails them from your inbox, follows up, books the calls and writes up what was said against your hypotheses. You review the people and their first emails together. It does the rest.",
  stats: [
    { value: "94", unit: "%", label: "of eval cases passed on the cheap model, up from 73%" },
    { value: "16/16", label: "grounding cases passed, up from 1 of 12" },
    { value: "1.0", unit: "s", label: "median chat turn on Claude Haiku" },
    { value: "0", label: "emails sent before a person approves the batch, by default", accent: true },
  ],
  product: {
    title: "The calls were never the slow part",
    paragraphs: [
      "NSF I-Corps expects a team to run more than 100 interviews in about seven weeks. The work is spread over a spreadsheet, LinkedIn, Gmail, Calendly, a notetaker and a slide of hypotheses. Most of the time goes to moving things between them, not to the conversations.",
      "So Scout is organized around a hypothesis, not a contact list. A call becomes evidence. The evidence moves the hypothesis. Whatever is still unproven decides who to look for next, and that search starts the loop again.",
    ],
    users: [
      { who: "The founder running discovery", need: "Find the right people fast, never lose track of a conversation, and see which hypotheses hold up." },
      { who: "The teammate doing interviews", need: "Quick notes, clear next steps and no admin work." },
      { who: "The director of a program", need: "See which of 10 to 30 teams are on track, and coach the ones falling behind." },
    ],
    nots: [
      { title: "A contact database", detail: "It looks people up on public pages and connects to the databases a team already pays for." },
      { title: "A mass email tool", detail: "Emails go from the person's own mailbox, one at a time, with daily limits." },
      { title: "A bot in your meeting", detail: "It works from a recording or a transcript. It never joins the call as a participant." },
    ],
    measures: {
      lead: "These are the targets set for the first pilot. They are goals, not results.",
      items: [
        "More than 5 hours saved per team each week.",
        "More than 80% of interviews end with notes a person accepted.",
        "More hypotheses with evidence on both sides, so teams are testing and not just confirming.",
      ],
    },
  },
  decisions: {
    title: "Four calls that shaped it",
    lead: "An agent that emails strangers for you is only useful if you trust it. These are the calls that decide how much it does alone.",
    items: [
      {
        title: "One review per batch",
        chose: "People and their drafted emails arrive together, in one review.",
        over: "Approving every person and every email separately.",
        why: "The person stays in control without the review turning into the work Scout was meant to remove.",
      },
      {
        title: "Search what they typed",
        chose: "A plain ask like “find 10 product managers at Stripe” runs exactly as written. A vague one gets a single question.",
        over: "Tying every search to a hypothesis first.",
        why: "Someone who already knows who they want shouldn't have to set up a research plan to get names.",
      },
      {
        title: "Say when it's stuck",
        chose: "When a mission runs out of people, a card says so.",
        over: "Letting the mission stall quietly.",
        why: "An agent that goes silent looks the same as one that's working.",
      },
      {
        title: "The smaller model for chat",
        chose: "Claude Haiku, picked by running both models through the same evals.",
        over: "Claude Sonnet.",
        why: "It scored 4.77 out of 5, nearly the same, at about 14 times less cost.",
      },
    ],
  },
  system: {
    title: "A loop that can stop and pick up again",
    lead: "A mission can run for weeks across email, calendars and AI models, and any of them can fail. So it moves in small steps, and each one starts by checking what's already true.",
    loop: [
      { title: "Check what changed", detail: "Read new replies, bookings, bounces and opt-outs before doing anything else." },
      { title: "See if it's done", detail: "Stop when the goal is met or the deadline has passed. Follow-ups stop with it." },
      { title: "Find more people", detail: "Search only when fewer than five people are waiting for each interview still to book." },
      { title: "Look up and draft", detail: "Find a work email, check it, and write a first email for each person." },
      { title: "Review the batch", detail: "Edit, untick or approve everyone in one place. The mailbox owner can switch this off for addresses Scout has found or verified.", person: true },
      { title: "Send and follow up", detail: "Send about one email every five minutes. A reply stops the follow-ups." },
    ],
    risks: [
      { risk: "The same job arrives twice", design: "A job is claimed with a single database update, and a mission is locked for 10 minutes while it runs. The second copy finds the work taken and does nothing." },
      { risk: "A search or AI provider goes down", design: "Five failures in a row pause it for 10 minutes and the next one in line takes over. Failed jobs retry after 30 seconds, then 2, 8 and 32 minutes." },
      { risk: "The model returns something broken", design: "Answers that Scout's code reads are checked against a schema. A bad one gets a single repair, then the next model tries. After five calls it stops and says why." },
      { risk: "The agent sends too much", design: "Each person can send 20 emails a day and each team 60, at least a minute apart. Someone who never replies gets four at most. Missions also cap people, searches and model calls." },
      { risk: "One team sees another team's data", design: "Queries go through a layer that adds the team to every one. A lint rule blocks going around it, and a test suite checks every route." },
      { risk: "A web page tries to steer the agent", design: "The agent has a narrow job and refuses the rest. Every person it suggests has to point to a real search result." },
    ],
  },
  lessons: {
    title: "What broke, and what I changed",
    items: [
      {
        title: "My tests took down the chat",
        happened: "One night of eval runs in November used up the day's free AI allowance. Production shared it, so Scout's chat had nothing left until the reset.",
        changed: "Evals run on their own account. The runner checks what's been used before its first call, and refuses to start if it can't tell.",
      },
      {
        title: "Too many optional fields",
        happened: "The chat router's answer had 20 optional fields. Claude took so long to prepare that format that requests timed out at 30 seconds.",
        changed: "Every field is now required, and an empty one means it wasn't given.",
      },
      {
        title: "Counting the wrong thing",
        happened: "Progress was the number of interviews a team had held.",
        changed: "Progress is now the number of hypotheses settled. Each meeting counts once, for or against.",
      },
    ],
  },
  ownership: {
    heading: "What I built",
    intro: "All of it, from the first commit in October: the product, the agent, the website and the infrastructure.",
    rows: [
      { area: "Missions", detail: "The loop that finds, looks up, drafts, sends, follows up and books until the goal is met or the deadline passes." },
      { area: "Finding people", detail: "Planned web searches, a screen that scores each person out of 100 with reasons, and a source link on every suggestion." },
      { area: "Outreach", detail: "Sends from the person's own Gmail or Outlook, with sequences, reply handling and its own booking pages." },
      { area: "Meetings", detail: "Recording from Meet, Zoom, Fathom, Fireflies or a Chrome extension, transcription, then notes and evidence for each hypothesis." },
      { area: "Design", detail: "The Open air look for the app and the weather-toned website, both tested for contrast in light and dark." },
    ],
  },
  chapters: [
    {
      kicker: "Product",
      title: "From a call to evidence you can check",
      lead: "After a call, Scout drafts structured notes beside the transcript. Nothing counts until a person accepts it.",
      shots: [
        {
          src: `${SCOUT_IMG}/app-meeting.jpg`,
          alt: "The Scout meeting page: notes on past behavior, pains in their own words, workaround, spend, commitments and next step beside a searchable transcript, with the project sidebar on the left",
          w: 1550,
          h: 1200,
          domain: "app.okscout.io",
          caption: "Meeting page, on demo data. Notes sit beside the transcript, any passage can be added as evidence, and consent to record is logged with who noted it.",
        },
        {
          src: `${SCOUT_IMG}/app-needs-you.jpg`,
          alt: "The Needs you page with nothing in it: a check mark, the line Nothing needs you right now, and a link to ask Scout for the next thing",
          w: 1512,
          h: 760,
          caption: "Everything waiting on you sits in one place. When it's empty, it says so and offers the next step.",
        },
        {
          src: `${SCOUT_IMG}/trust.jpg`,
          alt: "On autopilot, never out of your hands: four promises on a dark green panel, nothing goes out without you, consent comes first, not used for training, and your inbox, your limits",
          w: 1505,
          h: 812,
          caption: "The rules, stated plainly on the landing page.",
        },
      ],
    },
    {
      kicker: "Landing page",
      title: "A landing page that walks through one real week",
      lead: "No feature grid. The page follows one mission from the goal to the write-up, so a visitor sees what Scout makes at each step.",
      shots: [
        {
          src: `${SCOUT_IMG}/hero.jpg`,
          alt: "Scout's landing page: the headline Your outreach, on autopilot, above a mission card for 15 calls with restaurant owners",
          w: 1505,
          h: 812,
          domain: "okscout.io",
        },
        {
          src: `${SCOUT_IMG}/artifacts.jpg`,
          alt: "Everything it makes along the way: a row of cards for a found person, a checked work email, an email sent from your inbox and a follow-up schedule",
          w: 1505,
          h: 812,
          caption: "Everything it makes along the way. Each card is a thing you can use: a vetted name, a checked address, a sent email, a booked call.",
        },
        {
          src: `${SCOUT_IMG}/timeline.jpg`,
          alt: "You do four things. Scout does the rest: a week-long timeline with your steps in ochre and Scout's in green, including approving the first email",
          w: 1505,
          h: 812,
          caption: "The week as a timeline. Your four steps and Scout's steps are told apart by color, and the cards fill in as you scroll.",
        },
      ],
    },
  ],
  mobile: {
    title: "The same week at 382 pixels",
    lead: "The hero puts the promise first and the mission card below. The timeline drops to one column with the rail on the left.",
    shots: [
      { src: `${SCOUT_IMG}/m-hero.jpg`, alt: "Mobile landing hero: headline, the short description, the early access button and the top of the mission card", w: 764, h: 1568, caption: "Hero" },
      { src: `${SCOUT_IMG}/m-timeline.jpg`, alt: "Mobile timeline: set the goal, then Scout finds 42 people who fit, with a scored person card", w: 764, h: 1568, caption: "Timeline" },
      { src: `${SCOUT_IMG}/m-quote.jpg`, alt: "Mobile: a quote card tagged as supporting a hypothesis, then the heading Whatever you need from people", w: 764, h: 1568, caption: "Use cases" },
    ],
  },
  design: {
    title: "Open air, weather tints and one green",
    swatches: [
      { name: "Ground", hex: "#EEF0EB" },
      { name: "Panel", hex: "#FFFFFF" },
      { name: "Ink", hex: "#151714", onDark: true },
      { name: "Scout green", hex: "#1B6B45", onDark: true },
      { name: "Sun", hex: "#F3CF93" },
      { name: "Sage", hex: "#C7DBBF" },
      { name: "Dusk", hex: "#EAB89E" },
    ],
    fonts: [
      { family: "plexSans", name: "IBM Plex Sans", role: "Interface, headings in the app", sample: "15 calls with restaurant owners" },
      { family: "instrument", name: "Instrument Serif", role: "The wordmark and the website's headlines", sample: "Your outreach, on autopilot" },
      { family: "plexMono", name: "IBM Plex Mono", role: "Counts, email addresses and timestamps", sample: "42 found · 9 booked" },
    ],
    code: {
      label: "One file of tokens, both themes",
      source: `// src/ui/palette.ts: the single source of truth
{ name: 'ground', light: '#eef0eb', dark: '#0b0f0c' },
{ name: 'accent', light: '#1b6b45', dark: '#7fc9a0' },

/* written into styles.css at build time */
--color-ground: light-dark(#eef0eb, #0b0f0c);`,
    },
    notes: [
      "The app is a soft gray-green ground with white panels floating on it. Scout green marks what's current and what's next, and nothing else.",
      "Every color lives in one TypeScript file. The build writes it into the CSS, and a test checks contrast for both themes.",
      "Motion is calm: things rise, lift and slide, and nothing moves under reduced motion.",
    ],
  },
  tech: {
    title: "How it's put together",
    steps: [
      { kicker: "Browser", title: "React app and a plain site", detail: "React, TanStack Query and Tailwind for the app. The website is plain HTML, CSS and TypeScript." },
      { kicker: "Edge", title: "One Cloudflare Worker", detail: "Serves the site, the app, the API on Hono, inbound email and the MCP server." },
      { kicker: "Jobs", title: "Queues and a cron", detail: "Missions tick every few minutes. Long work runs as queue jobs that are safe to retry." },
      { kicker: "Data", title: "D1 and R2", detail: "SQLite through Drizzle, one tenant per org, recordings in R2 until they're transcribed." },
    ],
    decisions: [
      { title: "No invented people", detail: "Every suggestion cites a real search result, and every chip or number Scout offers comes from the project's own data." },
      { title: "A guard on every draft", detail: "Dashes, exclamation marks and emojis are scrubbed. Drafts that claim research or a track record the sender never gave are refused." },
      { title: "Sends from your inbox", detail: "Gmail or Outlook, at 20 a day per person with a gap between sends, so replies land in the thread you already use." },
    ],
    chips: ["React", "TypeScript", "Tailwind CSS", "Hono", "Cloudflare Workers", "D1", "Drizzle", "Queues", "R2", "Better Auth", "Workers AI", "Claude", "MCP"],
  },
  ai: {
    title: "An agent you can leave running",
    paragraphs: [
      "A mission is a loop. Each tick it reconciles replies, bookings and bounces, finds more people if the pool runs low, drafts first emails, and opens one batch for review. Approved emails go out about one every five minutes, with follow-ups at four and seven days.",
      "Replies are sorted by a cheap model. A clear yes gets the booking link, a no stops the follow-ups, an out-of-office waits, and anything else becomes a card with a drafted answer.",
    ],
    shot: {
      src: `${SCOUT_IMG}/hypotheses.jpg`,
      alt: "Every call adds up to an answer: a chart of hypotheses over eight weeks, one crossing the pass mark as supported, with a quote from a call",
      w: 1505,
      h: 812,
      caption: "Hypotheses over a mission. Each call counts once, for or against, and a person agrees or overrules the verdict.",
    },
  },
  next: [
    "Measure hours saved per team per week, the number the product was built to move.",
    "Standing searches that keep finding people for a project between missions.",
    "A public demo so visitors can try a mission without signing up.",
    "Open the evals' baseline on the docs, next to the rules they enforce.",
  ],
  nextStudy: { slug: "fred", title: "FRED" },
};

// Desktop captures are 1505 x 812 (FRED) and 1456 x 825 (reaktr); phones are
// 390 px viewports captured at 2x.
const fred: CaseStudy = {
  slug: "fred",
  title: "FRED",
  tagline: "The AI analyst that shows its math.",
  description:
    "How FRED's frontend makes an AI agent's work visible: landing page, design system, map workspace, streaming run log, performance and the retrieval architecture underneath.",
  domain: "biofred.us",
  link: "https://biofred.us",
  meta: [
    { label: "Role", value: "Co-creator. Designed and shipped the first release end to end" },
    { label: "Frontend", value: "React, TypeScript, Tailwind CSS, Leaflet" },
    { label: "Year", value: "2026. Live at biofred.us, in beta" },
    { label: "Recognition", value: "NSF I-Corps, 2026 cohort" },
  ],
  hero: {
    src: `${FRED_IMG}/landing-hero-dark.jpg`,
    alt: "FRED landing page hero: the headline Ask a question about a place, get an answer you can check, beside the map, the run log, a supply curve and the answer card",
    w: 1505,
    h: 812,
    domain: "biofred.us",
  },
  summary:
    "FRED turns a question about a place into a siting report with numbers you can check. The frontend's job was to make an AI agent's work visible: each tool call streams onto the screen as it runs, and every figure in the answer points back to the step that made it.",
  stats: [
    { value: "107", unit: "KB", label: "JavaScript on the landing page, compressed" },
    { value: "0", label: "layout shift on first load" },
    { value: "2", label: "themes from one set of color tokens" },
    { value: "7.2", unit: "s", label: "example run, streamed step by step" },
  ],
  product: {
    title: "A form can't guess the next question",
    paragraphs: [
      "Someone asks where to put a 25 MW plant near Quincy, using wood with a low fire risk. That one question holds a place, a size, a technology and a preference. The next question holds four different things, and the one after it only makes sense because of the first two.",
      "A form has to decide in advance which combinations exist. FRED picks its next step from what was asked and what the last step found. The cost is a slower run that can take a different route each time, so every step has to be on screen.",
    ],
    users: [
      { who: "The planner comparing sites", need: "Ask in plain words, then change the radius or the forest treatment and see what moves." },
      { who: "The person who has to trust the number", need: "See which step produced each figure, with its inputs and its timing." },
      { who: "The colleague who gets the report", need: "Open a saved run, read the whole transcript, and export it." },
    ],
    nots: [
      { title: "A chatbot that guesses numbers", detail: "Models and spatial queries work out the figures first. The language model writes after that." },
      { title: "Engineering or investment advice", detail: "The terms say it plainly: results are for screening, not for a final decision." },
      { title: "A black box", detail: "If a step ran, you can see it." },
    ],
  },
  decisions: {
    title: "Three calls that shaped it",
    lead: "The hard part was making an agent's answer something a planner could check.",
    items: [
      {
        title: "An agent, with the steps on screen",
        chose: "People ask in their own words, and every step streams in as it runs.",
        over: "A long form with fixed fields.",
        why: "Siting questions don't have a fixed shape, and the follow-up is usually the point. The price is a slower, less predictable run, so the screen has to show what's happening.",
      },
      {
        title: "Control flow in code",
        chose: "Four graph edges decide what runs next.",
        over: "A 220-line prompt that asked the model to follow the order.",
        why: "A run went from four round trips to the model down to one.",
      },
      {
        title: "Keep internals away from the model",
        chose: "Map cell ids reach the model as numbered options.",
        over: "Prompt rules telling it not to repeat raw ids.",
        why: "A model repeats what it's given. If it never sees an id, it can't print one.",
      },
    ],
  },
  system: {
    title: "Let the model choose, but not everything",
    lead: "The model decides what a question needs. The steps that must happen in order are fixed in code, so it can't skip one.",
    loop: [
      { title: "Find the place", detail: "Turn a place name into coordinates." },
      { title: "Size the demand", detail: "Turn megawatts and a technology into tons of wood a year." },
      { title: "Search outward", detail: "Widen the radius until there's enough wood to meet the demand." },
      { title: "Gather the forest data", detail: "Pull every forest cluster inside that radius. This step is never skipped." },
      { title: "Build the supply curve", detail: "Weigh cost against fire risk for the wood it found." },
      { title: "Ask what if", detail: "Change one thing and keep what's already known, like the demand or the radius.", person: true },
    ],
    risks: [
      { risk: "A run crashes halfway", design: "Progress is saved after every step, so finished work isn't thrown away or paid for twice." },
      { risk: "The model keeps calling tools", design: "A turn stops after ten rounds." },
      { risk: "The map shows the last question's data", design: "Saved forest data is reused only when the site, radius, treatment and filters all match." },
      { risk: "One account sees another's results", design: "Cached results are kept per account. Only answers built from public inputs are shared." },
      { risk: "An error message gives something away", design: "The model sees only the type of error. The details go to the log, because anything the model reads it can repeat." },
      { risk: "The conversation history gets damaged", design: "A missing half of a tool call is repaired before the next request, so the turn still goes through." },
    ],
  },
  lessons: {
    title: "What broke, and what changed",
    items: [
      {
        title: "Confident numbers, empty map",
        happened: "The order of steps lived in the prompt, so the model could skip fetching the forest data. The answer looked fine and the map beside it was blank.",
        changed: "The order moved into code. Three paragraphs of the prompt existed only to talk the model out of skipping.",
      },
      {
        title: "One crash lost the whole turn",
        happened: "The transcript was saved once, at the end. A crash after four tool calls threw away all four, and the retry ran the same database queries again.",
        changed: "Each step is saved to Postgres as it finishes. If that store is down, FRED still answers.",
      },
      {
        title: "The model was retired",
        happened: "In June, chat started failing because the model version it called no longer existed.",
        changed: "It moved to a current version, with a default that's safe to deploy.",
      },
    ],
  },
  ownership: {
    heading: "What I shipped",
    intro:
      "The first release was mine end to end, from the first sketch to the deploy pipeline. The team has grown since.",
    rows: [
      { area: "Design", detail: "Brand, layouts and the color-token system behind the dark and light themes." },
      { area: "Landing and blog", detail: "Scroll-driven sections that replay a real run, and the research blog on a Sanity CMS." },
      { area: "App frontend", detail: "Dashboard, Leaflet map workspace, the streaming run log and saved runs with export." },
      { area: "Agent backend", detail: "FastAPI agent loop, Redis caching and the PostGIS and H3 data layer." },
      { area: "Infrastructure", detail: "Deployment and continuous delivery on Google Cloud." },
      { area: "Research", detail: "The Compositional Spatial retrieval architecture and the write-ups behind it." },
    ],
  },
  chapters: [
    {
      title: "A landing page that shows the product working",
      lead: "No stock art. Every section replays a real run, so a visitor sees what the agent does before they sign in.",
      shots: [
        {
          src: `${FRED_IMG}/landing-hero-light.jpg`,
          alt: "The same landing hero in the light theme, with dark cards on warm paper and a darker gold call to action",
          w: 1505,
          h: 812,
          domain: "biofred.us · light theme",
          caption: 'Light theme. One toggle sets data-landing-theme="light" and the color variables do the rest.',
        },
        {
          src: `${FRED_IMG}/landing-run-replay.jpg`,
          alt: "Example run section: a replay of each tool step with its inputs, outputs and timing, and an answer typing in",
          w: 1505,
          h: 812,
          caption: "Run replay. Steps tick in with their timings and the answer types out the way it streams in the app.",
        },
        {
          src: `${FRED_IMG}/landing-platform.jpg`,
          alt: "Platform section: six cards with small animated diagrams for models as tools, reading the map, trade-offs, projections, streaming steps and new domains",
          w: 1505,
          h: 812,
          caption: "Platform grid. Each card's diagram is drawn in code and animates on scroll.",
        },
      ],
    },
    {
      title: "From a question to a report you can export",
      shots: [
        {
          src: `${FRED_IMG}/app-map-workspace.jpg`,
          alt: "The FRED workspace: a terrain map of Northern California with a location panel on the left and the agent panel on the right showing a procurement plan and cost breakdown",
          w: 1505,
          h: 812,
          domain: "biofred.us/chat",
          caption: "Workspace. A Leaflet map on terrain tiles, a location panel with an auto-sized radius, and the agent panel where results stream in as formatted tables.",
        },
        {
          src: `${FRED_IMG}/app-dashboard.jpg`,
          alt: "Dashboard: an Ask about a place input with suggested prompts, saved runs with chips for coordinates, capacity, tools and cost, and an overview panel",
          w: 1505,
          h: 812,
          caption: "Dashboard. Saved runs show their key numbers as chips, so a planner can scan results without opening each one.",
        },
        {
          src: `${FRED_IMG}/app-run-report.jpg`,
          alt: "Saved run page: title, a Continue this run button, summary cards, a summary and a transcript with Markdown and JSON export",
          w: 1505,
          h: 812,
          caption: "Saved run. Summary cards up top, the full transcript below, export to Markdown or JSON, and one button to pick the run back up.",
        },
      ],
    },
  ],
  mobile: {
    title: "The same product at 390 pixels",
    lead: "The hero trims down to the question, the map and the answer. Navigation folds into a full-width menu, the app sidebar becomes a menu button, and run summaries reflow into a two-column grid.",
    shots: [
      { src: `${FRED_IMG}/m-hero.jpg`, alt: "Mobile landing hero: headline, two call to action buttons and the start of the map card", w: 764, h: 1568, caption: "Hero" },
      { src: `${FRED_IMG}/m-menu.jpg`, alt: "Mobile menu open: full-width links for How it works, Platform, Research, Docs and Blog", w: 764, h: 1567, caption: "Menu" },
      { src: `${FRED_IMG}/m-platform.jpg`, alt: "Mobile platform section: heading and platform cards in one column", w: 764, h: 1568, caption: "Platform" },
      { src: `${FRED_IMG}/m-dashboard.jpg`, alt: "Mobile dashboard: menu button, Ask about a place input, suggested prompts and saved runs", w: 764, h: 1567, caption: "Dashboard" },
      { src: `${FRED_IMG}/m-run.jpg`, alt: "Mobile saved run: title, Continue this run button and summary cards in a two-column grid", w: 764, h: 1567, caption: "Saved run" },
    ],
  },
  design: {
    title: "Forest night, warm paper and one gold accent",
    swatches: [
      { name: "Canvas", hex: "#0A1410", onDark: true },
      { name: "Surface", hex: "#0E1814", onDark: true },
      { name: "Brand", hex: "#395442", onDark: true },
      { name: "Gold", hex: "#C8A96E" },
      { name: "Signal", hex: "#4ADE80" },
      { name: "Primary", hex: "#F5F0E6" },
      { name: "Ink", hex: "#16211B", onDark: true },
    ],
    fonts: [
      { family: "outfit", name: "Outfit", role: "Interface and headlines", sample: "Ask a question about a place." },
      { family: "dmSerif", name: "DM Serif Display", role: "Wordmark and one italic word per headline", sample: "check." },
      { family: "jetbrains", name: "JetBrains Mono", role: "Coordinates, timings, units and button labels", sample: "R* = 84 km · 1.8s" },
    ],
    code: {
      label: "Tokens as color channels",
      source: `/* :root and :root[data-landing-theme="light"] */
--c-canvas: 10 20 16;
--c-gold:   200 169 110;
--c-accent: 74 222 128;

/* Tailwind reads them by name */
<header class="sticky bg-canvas/85 backdrop-blur-md border-b border-edge-soft">`,
    },
    notes: [
      "Storing colors as bare RGB channels lets Tailwind add opacity, so bg-canvas/85 works with no extra tokens.",
      "Components use names like canvas, edge and gold, never hex values. The light theme only redefines the variables.",
      "A skip link and a focus ring token ship with the base layout.",
    ],
  },
  tech: {
    title: "How the frontend is put together",
    steps: [
      { kicker: "Browser", title: "React single-page app", detail: "TypeScript, Tailwind on shared tokens, Leaflet for the map. Routes load their own code." },
      { kicker: "Stream", title: "Server-sent events", detail: "Tool steps and answer text stream to the browser as they happen." },
      { kicker: "Agent", title: "FastAPI and Redis", detail: "Runs the agent loop on Google Cloud and caches result sets between turns." },
      { kicker: "Data", title: "PostGIS and models", detail: "Spatial queries, H3 hexagon grids and machine learning surrogates of cost and fire models." },
    ],
    decisions: [
      { title: "Code split by route", detail: "The landing page ships one script. The map and chat, about 134 KB more, load only when someone opens the app." },
      { title: "Runs you can resume", detail: "Every run is saved as a transcript that reopens in the workspace and exports to Markdown or JSON." },
    ],
    chips: ["React", "TypeScript", "Tailwind CSS", "Leaflet", "Server-sent events", "Sanity", "FastAPI", "Redis", "PostGIS", "H3", "Google Cloud"],
  },
  performance: {
    title: "Measured, not guessed",
    lead: "First load of biofred.us in desktop Chrome on October 30, 2026, read from the browser's Performance API.",
    groups: [
      {
        name: "Landing page",
        note: "biofred.us · HTTP/2",
        metrics: [
          { value: "107", unit: "KB", label: "JavaScript, compressed (352 KB uncompressed)" },
          { value: "13", unit: "KB", label: "CSS, one file" },
          { value: "13", label: "requests on first load" },
          { value: "0", label: "cumulative layout shift", accent: true },
          { value: "1.1", unit: "s", label: "until the load event" },
          { value: "+134", unit: "KB", label: "map and chat code, loaded only in the app", accent: true },
        ],
      },
    ],
  },
  optimization: {
    title: "Fast enough that a what-if feels instant",
    lead: "A run log only feels honest if it moves. Each fix below is written up on the FRED blog.",
    cards: [
      { value: "< 2 ms", title: "Hexagon drill-down", detail: "Records are pre-grouped at three hexagon sizes, so a region-wide question becomes three fast lookups.", href: "https://biofred.us/blog/hierarchical-hex-indexing" },
      { value: "1 to 3 s", title: "Radius before retrieval", detail: "A geometric binary search sizes the search area first, against 8 to 25 seconds for running the full pipeline to find out.", href: "https://biofred.us/blog/estimating-a-retrieval-radius" },
      { value: "½", title: "Half the wait on follow-ups", detail: "Splitting database reads from math over cached results halved latency when a user changes one input.", href: "https://biofred.us/blog/agent-tool-granularity" },
      { value: "5200×", title: "Surrogate cost model", detail: "Machine learning surrogates return cost estimates 5200 times faster than the Fuel Reduction Cost Simulator.", href: "https://biofred.us/blog/surrogate-deterministic-oracle" },
    ],
    shot: {
      src: `${FRED_IMG}/landing-research.jpg`,
      alt: "Research section of the landing page: cards for retrieval over prediction surfaces, hierarchical hexagon indexing and tool granularity",
      w: 1505,
      h: 812,
      caption: "Research grid. Each optimization has its own write-up with tags and a table of contents.",
    },
  },
  ai: {
    title: "Retrieve numbers, compute, then write",
    paragraphs: [
      "Standard retrieval-augmented generation pulls passages of text. Siting questions need numbers that don't exist until something computes them.",
      "FRED's Compositional Spatial retrieval pulls from three model prediction surfaces over 11.9 million spatial records, computes the answer, and only then lets the language model write.",
      "That order is what makes the interface possible. Every number in an answer comes from a tool call, so the screen can show where it came from.",
    ],
    stats: [
      { value: "166M", label: "model predictions statewide" },
      { value: "3.1M", label: "forest sites indexed" },
    ],
    shot: {
      src: `${FRED_IMG}/blog-article.jpg`,
      alt: "Blog article Retrieval over prediction surfaces, not documents, with tags, a table of contents and an illustration of three stacked prediction layers",
      w: 1505,
      h: 812,
      caption: "The write-up on biofred.us, with a sticky table of contents that tracks the section you're reading.",
    },
  },
  next: [
    "Run Lighthouse in CI with a budget that keeps the landing script near 107 KB.",
    "Rework the map workspace for phones, where the agent panel and map controls compete for the same space.",
    "Show each tool's latency and cache hits live in the run log.",
    "Open a public API once the first endpoints settle.",
  ],
  nextStudy: { slug: "reaktr", title: "reaktr" },
};

const reaktr: CaseStudy = {
  slug: "reaktr",
  title: "reaktr",
  titleSuffix: ".cc",
  tagline: "Mission control for cultivated meat.",
  description:
    "How reaktr turns a lab's cost model for cultivated meat into a dashboard anyone can tune, share by link and question in plain English.",
  domain: "reaktr.cc",
  link: "https://reaktr.cc",
  repo: "https://github.com/mcdonald-nandi-lab/cultivision",
  meta: [
    { label: "Role", value: "Designed and built all of it. Led a team of three researchers" },
    { label: "Where", value: "McDonald-Nandi Lab, UC Davis" },
    { label: "Frontend", value: "Next.js, React, Tailwind CSS, Chart.js" },
    { label: "Year", value: "2025. Live at reaktr.cc" },
  ],
  hero: {
    src: `${REAKTR_IMG}/hero.jpg`,
    alt: "reaktr landing hero: the headline Cultivated food analytics, reimagined, beside a tilted preview of the dashboard with cost cards, an OPEX donut and a cost breakdown",
    w: 1456,
    h: 825,
    domain: "reaktr.cc",
  },
  summary:
    "The cost of cultivated meat swings on a few dozen inputs: reactor size, doubling time, media price, labor. reaktr turns the lab's cost model into a dashboard anyone can tune, share by link and question in plain English.",
  stats: [
    { value: "4", label: "bioreactor types to compare" },
    { value: "60+", label: "preset configurations" },
    { value: "7", label: "cost categories, each with its own chart" },
    { value: "$26.73", label: "per kg for the 105,000 L baseline", accent: true },
  ],
  product: {
    title: "A good model that was hard to hand around",
    paragraphs: [
      "The lab can work out what cultivated meat would cost to make. The answer depends on the reactor, how fast the cells double, how dense they grow, and the price of media, labor and power. Change one and the rest of the picture moves.",
      "That's hard to show someone in a table. reaktr puts the inputs beside the results, so a reader can change a price and watch the cost per kilogram move. Then they can send that exact setup to someone else.",
    ],
    users: [
      { who: "The researcher", need: "Compare reactors on the same terms, and take the tables and charts into a paper." },
      { who: "The investor", need: "See what drives the cost without learning bioprocess engineering first." },
      { who: "The person in industry", need: "Put in their own prices for power, media and labor." },
    ],
    nots: [
      { title: "A free-form simulator", detail: "You can only pick combinations the lab has worked out. It doesn't fill in the gaps between them." },
      { title: "A place that stores your work", detail: "Setups live in the link, not in an account." },
      { title: "Open to everyone by default", detail: "Access is by request, through a personal link that expires." },
    ],
  },
  decisions: {
    title: "Three calls that shaped it",
    lead: "It has to work for readers who aren't bioprocess engineers, and results have to travel.",
    items: [
      {
        title: "The link is the save file",
        chose: "The whole setup is packed into the URL, with only the inputs that changed.",
        over: "Accounts and a database of saved runs.",
        why: "The dashboard is a static site. A colleague opens the link and sees the exact same analysis.",
      },
      {
        title: "A chart inside a chart",
        chose: "The outer ring shows the capital categories and the inner ring splits the largest one.",
        over: "A single doughnut.",
        why: "One slice takes 93%, so a single ring would say almost nothing.",
      },
      {
        title: "Real output on the landing page",
        chose: "Every section is built from what the dashboard produces.",
        over: "Stock art.",
        why: "Access is by request, so visitors should see the product before they ask.",
      },
    ],
  },
  system: {
    title: "The whole tool runs in the browser",
    lead: "The dashboard is a set of static files. There's no server to do the math, so everything it needs ships with the page.",
    loop: [
      { title: "Pick a reactor", detail: "Choose one of four, from 105,000 to 262,000 liters.", person: true },
      { title: "Narrow the choices", detail: "Show only the doubling times and cell densities that exist for that reactor." },
      { title: "Load the lab's figures", detail: "Each of the 60 setups carries its own yield, energy use, labor hours and capital costs." },
      { title: "Change a price", detail: "Media, labor, power, steam, water, tax rate or project length.", person: true },
      { title: "Work out the cost again", detail: "Operating cost, capital cost and cost per kilogram update together, with every chart and table." },
      { title: "Pass it on", detail: "Copy a link, or download the full report with its process diagram.", person: true },
    ],
    risks: [
      { risk: "A link is damaged", design: "If the saved inputs can't be read, the page opens on the lab's base case." },
      { risk: "A link names a reactor that isn't there", design: "It's ignored, and the default reactor loads." },
      { risk: "The person opening it has no access", design: "The sender can choose to include their access in the link, with a warning about what that does." },
      { risk: "A personal link runs out", design: "The dashboard checks it on load and every hour, and sends people back to the request page." },
      { risk: "The lab changes a default price", design: "This one isn't handled. A link holds only what you changed, so an old link picks up the new default." },
    ],
  },
  lessons: {
    title: "What I got wrong first",
    items: [
      {
        title: "An API with nowhere to run",
        happened: "The access form had its own API route inside the app. The dashboard is static files on GitHub Pages, so there was no server to run it.",
        changed: "I took the route out the same day. The form now posts to a service outside the app.",
      },
      {
        title: "One slider for all labor",
        happened: "Labor cost was a single percentage, up or down, with two charts of its own.",
        changed: "Upstream and downstream operators now have their own hourly rates. A table shows the hours and the cost, and the two charts are gone.",
      },
    ],
  },
  ownership: {
    heading: "What I built",
    intro:
      "Every screen and service on this page is my work. I also ran the project for a team of three researchers in Jira.",
    rows: [
      { area: "Product and brand", detail: "The CultiVision product and its rebrand to reaktr." },
      { area: "Dashboard", detail: "Parameters panel, result cards, OPEX and CAPEX charts including the nested doughnut, and the process flow diagrams." },
      { area: "Access control", detail: "The request form, email verification and expiring personal links." },
      { area: "Wiz", detail: "The retrieval-augmented assistant, its streaming API and the chat interface." },
    ],
  },
  chapters: [
    {
      title: "Show the numbers, not stock art",
      lead: "The redesign, section by section.",
      shots: [
        {
          src: `${REAKTR_IMG}/features.jpg`,
          alt: "Features section with six feature cards for cost analysis, visualizations, bioreactor configurations, parameters, sharing and research-grade data",
          w: 1456,
          h: 825,
          caption: "Features. Six cards on one hairline grid, with a scrolling ticker of the platform's numbers above.",
        },
        {
          src: `${REAKTR_IMG}/analytics.jpg`,
          alt: "Live analytics preview: an OPEX breakdown with bars and dollar amounts, key metric cards and a bioreactor comparison",
          w: 1456,
          h: 825,
          caption: "Live analytics preview. The same breakdown, metrics and reactor comparison the dashboard produces.",
        },
      ],
    },
    {
      title: "Change an input, see the cost move",
      lead: "Parameters on the left, results on the right. Reactor, doubling time and cell density come as presets, and every cost input shows its base case underneath.",
      shots: [
        {
          src: `${REAKTR_IMG}/dash.jpg`,
          alt: "Dashboard: a parameters panel, four result cards for COGS, operating and capital expenses and facilities, an OPEX donut chart and a cost breakdown table",
          w: 1456,
          h: 825,
          domain: "mcdonald-nandi-lab.github.io/cultivision",
          caption: "The dashboard. Four headline numbers, then a chart and a table for each cost type. Every chart and table has its own download button.",
        },
        {
          src: `${REAKTR_IMG}/capex.jpg`,
          alt: "CAPEX distribution as a nested doughnut: the outer ring shows main capital categories and the inner ring breaks down direct fixed capital",
          w: 1456,
          h: 825,
          caption: "Nested doughnut. The outer ring holds the capital categories and the inner ring splits the largest one, so a 93% slice still has detail.",
        },
        {
          src: `${REAKTR_IMG}/flow.jpg`,
          alt: "Process flow diagram for the 105,000 liter stirred configuration: seed reactors feeding a production reactor and centrifuge",
          w: 1164,
          h: 685,
          caption: "Process flow. Each configuration opens its own reactor train with the volumes for every stage.",
        },
      ],
    },
    {
      title: "Open to request, gated by link",
      lead: "Access is by request. Visitors fill in a short form, then get a personal link by email that expires after a few days. A three-step tracker shows where they are.",
      shots: [
        {
          src: `${REAKTR_IMG}/access.jpg`,
          alt: "Request Access page: a three-step progress card and a form for name, email, affiliation, use case and terms",
          w: 1456,
          h: 825,
          domain: "reaktr.cc/access",
          caption: "Request access. Required fields, a 20 to 500 character use case with a live counter, and terms to accept before sending.",
        },
      ],
    },
  ],
  mobile: {
    title: "The same tools at 390 pixels",
    lead: "The landing page stacks into one column and the copilot keeps its prompt chips. In the dashboard, parameters and charts stack, and each chart keeps its legend and download button.",
    shots: [
      { src: `${REAKTR_IMG}/m-hero.jpg`, alt: "Mobile landing hero with the headline and three call to action buttons", w: 764, h: 1567, caption: "Hero" },
      { src: `${REAKTR_IMG}/m-wiz.jpg`, alt: "Mobile Wiz section with a sample conversation and prompt chips", w: 764, h: 1567, caption: "Wiz" },
      { src: `${REAKTR_IMG}/m-params.jpg`, alt: "Mobile dashboard parameters panel with reactor, doubling time, density and cost inputs", w: 764, h: 1568, caption: "Parameters" },
      { src: `${REAKTR_IMG}/m-opex.jpg`, alt: "Mobile OPEX distribution donut with legend and the start of the breakdown table", w: 764, h: 1568, caption: "OPEX" },
      { src: `${REAKTR_IMG}/m-capex.jpg`, alt: "Mobile CAPEX nested doughnut with legend and chart guide", w: 764, h: 1568, caption: "CAPEX" },
    ],
  },
  design: {
    title: "Night navy and one mint signal",
    swatches: [
      { name: "Ground", hex: "#0A0F1A", onDark: true },
      { name: "Surface", hex: "#0F1824", onDark: true },
      { name: "Raised", hex: "#141F2E", onDark: true },
      { name: "Slate", hex: "#7A95B0" },
      { name: "Text", hex: "#EEF2F7" },
      { name: "Mint", hex: "#00E5C3" },
    ],
    fonts: [
      { family: "geist", name: "Geist 900", role: "Black-weight headlines with tight tracking", sample: "Real data. Real decisions." },
      { family: "geistMono", name: "Geist Mono", role: "Uppercase labels, pills and units", sample: "COGS W/ DEPR. · 105,000 L" },
    ],
    notes: [
      "One phrase per headline goes mint. Everything else stays in the navy and slate range.",
      "Both fonts load through next/font, so there's no layout jump when they arrive.",
      "The dashboard still runs the earlier CultiVision look. Moving it onto this system is next.",
    ],
  },
  tech: {
    title: "Two apps, one front door",
    steps: [
      { kicker: "reaktr.cc", title: "Marketing site", detail: "Next.js App Router with server components, built with Turbopack and served from Netlify." },
      { kicker: "/access", title: "Request and verify", detail: "A validated form, then a personal, expiring link sent by email." },
      { kicker: "Dashboard", title: "Static Next.js export", detail: "Hosted on GitHub Pages. Chart.js on canvas, Tailwind CSS v4 and the whole configuration kept in the URL." },
      { kicker: "Wiz", title: "Streaming assistant", detail: "Retrieval-augmented answers streamed back over its own API." },
    ],
    decisions: [
      { title: "Export everything", detail: "Every chart and table has its own download, plus a full report, so the numbers can go straight into a slide or a paper." },
      { title: "Explain every term", detail: "Each cost line has an info tooltip, and each input shows its base case, for readers who aren't bioprocess engineers." },
    ],
    chips: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Chart.js", "Turbopack", "next/font", "Netlify", "GitHub Pages"],
  },
  performance: {
    title: "Measured on the live sites",
    lead: "Desktop Chrome, October 30, 2026, read from the browser's Performance API. Sizes are what travels over the network.",
    groups: [
      {
        name: "Landing page",
        note: "reaktr.cc · Brotli",
        metrics: [
          { value: "363", unit: "KB", label: "JavaScript in 20 chunks" },
          { value: "11", unit: "KB", label: "CSS" },
          { value: "48", label: "requests" },
          { value: "0", label: "layout shift", accent: true },
        ],
      },
      {
        name: "Dashboard",
        note: "GitHub Pages · gzip",
        metrics: [
          { value: "273", unit: "KB", label: "JavaScript in 18 chunks" },
          { value: "10", unit: "KB", label: "CSS" },
          { value: "20", label: "requests" },
          { value: "0", label: "layout shift", accent: true },
        ],
      },
    ],
  },
  ai: {
    title: "Ask the dashboard a question",
    paragraphs: [
      "Not every visitor knows which chart answers their question. Wiz takes the question in plain English and answers from the configuration on screen.",
      "Ask what drives cost and it ranks the categories with their share and dollar amount, then offers to model a change, like cutting media cost by 20%.",
      "Answers are retrieval-augmented and stream in as they're written. Prompt chips under the input give first-time users a place to start.",
    ],
    shot: {
      src: `${REAKTR_IMG}/wiz.jpg`,
      alt: "Meet Wiz section: a chat window where Wiz breaks down what affects cost of goods sold, next to three capability cards",
      w: 1456,
      h: 825,
      caption: "Wiz on the landing page, with the same answer format it gives inside the product.",
    },
  },
  code: {
    title: "Share links that only carry what changed",
    lead: "A shared link has to reopen the exact analysis without a database. The encoder keeps only the inputs that differ from the defaults and packs them into URL-safe base64.",
    file: "src/lib/url-params.ts",
    href: "https://github.com/mcdonald-nandi-lab/cultivision/blob/main/src/lib/url-params.ts",
    lang: "TypeScript",
    source: `export function encodeProductionCosts(costs: ProductionCosts): string {
  const changedParams: Record<string, number> = {};

  orderedKeys.forEach((key) => {
    const defaultValue = DEFAULT_PRODUCTION_COSTS[key];
    const currentValue = costs[key];

    if (Math.abs(currentValue - defaultValue) > 0.001) {
      changedParams[key] = currentValue;
    }
  });

  if (Object.keys(changedParams).length === 0) {
    return "";
  }

  return btoa(JSON.stringify(changedParams))
    .replace(/\\+/g, "-")
    .replace(/\\//g, "_")
    .replace(/=+$/, "");
}`,
    note: "Lightly trimmed. The decoder reverses it and merges onto the defaults, so old links survive new inputs.",
  },
  next: [
    "Move the dashboard onto the reaktr design system so the rebrand is complete end to end.",
    "Put the four headline results first on phones and fold the parameters into a drawer.",
    "Trim the landing page's 363 KB of JavaScript, starting with its three largest chunks.",
  ],
  nextStudy: { slug: "frredss", title: "FRREDSS" },
};

const RESVIEW_IMG = "/images/case-studies/resview";

// Captured from the production build in the repo (the original deployment has
// moved), at 1505 x 812; the phone capture is an iPhone 13 at 3x, scaled down.
const resview: CaseStudy = {
  slug: "resview",
  title: "ResView",
  tagline: "Watch a blockchain make up its mind.",
  description:
    "How ResView turns PBFT consensus in Apache ResilientDB into an animated graph you can inspect: D3 message flows, faulty replicas, a no-primary mode, message-timing charts and a teaching landing page.",
  domain: "aunsh.medium.com",
  link: "https://aunsh.medium.com/resview-a-pbft-visualizer-based-on-the-resilientdb-blockchain-fabric-3ffaeb2aaee5",
  linkLabel: "Read the write-up",
  repo: "https://github.com/ExpoLab-App/ResView",
  meta: [
    { label: "Role", value: "Designed and built the frontend. 316 of the repo's 385 commits" },
    { label: "Where", value: "ExpoLab, UC Davis, on Apache ResilientDB (incubating)" },
    { label: "Frontend", value: "React, D3.js, Nivo, Tailwind CSS" },
    { label: "Year", value: "2023 to 2025. Used in UC Davis courses" },
  ],
  hero: {
    src: `${RESVIEW_IMG}/hero.jpg`,
    alt: "ResView visualizer: a PBFT graph with the client and four replicas across request, pre-prepare, prepare, commit and reply, replica 3 marked faulty and sending nothing, beside overview and analytics panels",
    w: 1505,
    h: 812,
    domain: "ResView · /pages/visualizer",
  },
  summary:
    "PBFT is how a blockchain's replicas agree on a transaction even when some of them lie. On paper it's a wall of arrows. ResView draws each round the way it happened in ResilientDB: every pre-prepare, prepare, commit and reply as a line you can watch travel, with faulty replicas, timings and charts alongside.",
  stats: [
    { value: "5", label: "consensus phases, animated from request to reply" },
    { value: "f = 1", label: "faulty replica a 4-node cluster survives, and you pick which" },
    { value: "316", label: "of the repo's 385 commits are mine" },
    { value: "300+", label: "students in UC Davis courses", accent: true },
  ],
  product: {
    title: "You can't see a vote",
    paragraphs: [
      "In PBFT, a group of computers agrees on a transaction by sending each other rounds of messages. It still works when one in four is broken or lying. Most people meet it as a static diagram of crossing arrows, which shows who sends to whom but not when.",
      "The timing is the part worth seeing. ResView takes a real transaction from ResilientDB and plays its messages back in order. You can slow it down, replay it, or make a replica faulty and watch what goes missing.",
    ],
    users: [
      { who: "The student", need: "See the five phases happen, instead of memorizing them." },
      { who: "The teacher", need: "Show a normal round, then a faulty replica, then a round with no primary." },
      { who: "The ResilientDB developer", need: "Check which replica was slow, using times from their own cluster." },
    ],
    nots: [
      { title: "A simulation", detail: "With a cluster running, it draws rounds that really happened. Without one, it shows recorded samples." },
      { title: "A monitoring tool", detail: "It explains one transaction at a time. It doesn't watch a system in production." },
      { title: "A general blockchain viewer", detail: "It does one protocol, on one system." },
    ],
  },
  decisions: {
    title: "Three calls that shaped it",
    lead: "It's a teaching tool, so it has to work in a classroom and stay readable.",
    items: [
      {
        title: "It works with no cluster",
        chose: "The app starts with six sample transactions and keeps them if the replicas can't be reached.",
        over: "An empty screen until a cluster answers.",
        why: "A student can learn from it without running four replicas.",
      },
      {
        title: "Desktop only",
        chose: "Phones get a short note that points to a laptop.",
        over: "Squeezing the graph onto a small screen.",
        why: "Five phases across and five rows down stop being readable at phone width.",
      },
      {
        title: "A second set of phase colors",
        chose: "The light theme has darker versions of all five.",
        over: "Reusing the dark theme's colors.",
        why: "The lines have to keep their contrast on a white background.",
      },
    ],
  },
  system: {
    title: "Four partial stories, one picture",
    lead: "No replica sees everything. Each one reports its own side of a transaction, and the app has to turn four reports into one round.",
    loop: [
      { title: "Ask every replica", detail: "Four requests at once, every 20 seconds." },
      { title: "Merge by transaction", detail: "Reports with the same transaction number become one round." },
      { title: "Find the primary", detail: "It's the replica whose own id matches the primary's id." },
      { title: "Work out who's missing", detail: "A replica with no report for that transaction is drawn as faulty." },
      { title: "Pick a round", detail: "Choose any transaction from the table, and a speed.", person: true },
      { title: "Lay it out and play it", detail: "Plain functions place every line. D3 only draws them." },
    ],
    risks: [
      { risk: "No cluster is running", design: "Six sample transactions are loaded from the start." },
      { risk: "One replica doesn't answer", design: "Each request fails on its own, so the other three still draw." },
      { risk: "There's no primary", design: "The round gets its own layout, where every healthy replica broadcasts." },
      { risk: "The chosen transaction isn't there", design: "The first one in the list plays instead of an empty graph." },
      { risk: "The window changes size", design: "The layout runs again and the round is redrawn to fit." },
    ],
  },
  lessons: {
    title: "What the first version got wrong",
    items: [
      {
        title: "It assumed there was a primary",
        happened: "The first layout started every round at the primary. When a round didn't have one, there was no starting point to draw from.",
        changed: "Rounds with no primary got their own path through the layout, and a badge that says why they look different.",
      },
      {
        title: "Live sockets were more than it needed",
        happened: "The 2023 version streamed data over WebSockets, and keeping the connection alive across pages caused trouble.",
        changed: "In the 2024 version, Saipranav's feed asks each replica for its data instead. A finished round doesn't change, so a short wait costs nothing.",
      },
    ],
  },
  ownership: {
    heading: "What I built",
    intro:
      "The frontend is mine, from the first commit in November 2023 to the latest release. Saipranav Kotamreddy wrote the replica data feed, over WebSockets in 2023 and by polling in 2024.",
    rows: [
      { area: "Consensus graph", detail: "The D3 graph: each message path fades in, then a dot travels it, phase by phase, with the primary and faulty replicas labelled." },
      { area: "Playback", detail: "Play, clear and three speeds, each with its own phase timings." },
      { area: "Dashboard", detail: "Sidebar status, overview and analytics panels, message-timing charts that open full size, and a transaction table that replays a round on click." },
      { area: "Landing page", detail: "A PBFT explainer, light and dark themes, and the team page." },
      { area: "Delivery", detail: "Ticketed branches and 64 merged pull requests across the 2024 and 2025 releases." },
    ],
  },
  chapters: [
    {
      kicker: "Visualizer",
      title: "Every message in a round, drawn as it travels",
      lead: "Rows are the client and the replicas, columns are the phases. Each message fades in as a line and a dot runs along it, so you see who talked to whom and in what order.",
      shots: [
        {
          src: `${RESVIEW_IMG}/midflight.jpg`,
          alt: "The PBFT graph mid-round: the request has reached the primary, its pre-prepare has gone out, and prepare messages are being exchanged",
          w: 1505,
          h: 812,
          domain: "ResView · /pages/visualizer",
          caption: "Mid-round. The primary's pre-prepare is out and the replicas are trading prepare messages.",
        },
        {
          src: `${RESVIEW_IMG}/no-primary.jpg`,
          alt: "A transaction with no primary: an amber No Primary Exists badge, the request sent to every replica, every replica sending a pre-prepare, and faulty replica 1 silent after that",
          w: 1505,
          h: 812,
          caption: "No primary. The request goes to every replica, every healthy replica broadcasts, and a badge says why.",
        },
        {
          src: `${RESVIEW_IMG}/light.jpg`,
          alt: "The visualizer in the light theme, with darker phase colors on a pale blue background",
          w: 1505,
          h: 812,
          caption: "Light theme. The phase colors get darker versions instead of the dark theme's, so lines keep their contrast.",
        },
      ],
    },
    {
      kicker: "Dashboard",
      title: "Numbers next to the picture",
      lead: "Below the graph: when each replica's prepare and commit messages arrived, a form to send a transaction, the switch that makes a replica faulty, and every transaction in a table.",
      shots: [
        {
          src: `${RESVIEW_IMG}/charts.jpg`,
          alt: "Prepare and commit messages over time as step charts, one line per replica, above the send transaction form and the faulty replica selector",
          w: 1505,
          h: 812,
          caption: "Messages over time. One line per replica, each toggled on its own, all timed from when the first replica started accepting messages.",
        },
        {
          src: `${RESVIEW_IMG}/chart-modal.jpg`,
          alt: "The prepare messages chart open full size in a modal over the dimmed dashboard",
          w: 1505,
          h: 812,
          caption: "Any chart opens full size.",
        },
        {
          src: `${RESVIEW_IMG}/table.jpg`,
          alt: "Current transactions table: each transaction's primary, faulty replicas and per-replica commit and execution timestamps, with pagination",
          w: 1505,
          h: 812,
          caption: "Every transaction, with per-replica timestamps. Click a row to replay that round above.",
        },
      ],
    },
    {
      kicker: "Landing page",
      title: "Teach PBFT, then show it",
      lead: "The home page explains the five phases with a screenshot of the tool's graph, so a student arrives at the visualizer knowing what to watch for.",
      shots: [
        {
          src: `${RESVIEW_IMG}/home.jpg`,
          alt: "ResView home page: the headline Visualizer for New Age Blockchain Fabrics with Visualizer and Learn More buttons on a navy gradient",
          w: 1505,
          h: 812,
          domain: "ResView · /pages/home",
        },
        {
          src: `${RESVIEW_IMG}/pbft-intro.jpg`,
          alt: "What is PBFT section: a one-paragraph definition above a full consensus round drawn by the graph",
          w: 1505,
          h: 860,
          caption: "What is PBFT? One paragraph, then a screenshot of a full round.",
        },
        {
          src: `${RESVIEW_IMG}/pbft-phases.jpg`,
          alt: "Five numbered phase cards: request, pre-prepare, prepare, commit and reply, each with who sends to whom and what it means",
          w: 1505,
          h: 610,
          caption: "The five phases, each with who sends to whom.",
        },
      ],
    },
  ],
  mobile: {
    title: "Desktop only, on purpose",
    lead: "This is the note phones get. A phone layout is first on the list below.",
    shots: [
      { src: `${RESVIEW_IMG}/m-gate.jpg`, alt: "ResView on a phone: the logo and the message ResView is available only on desktops, Macs and PCs", w: 764, h: 1301, caption: "Phones" },
    ],
  },
  design: {
    title: "Night navy, teal, and one color per phase",
    swatches: [
      { name: "Ground", hex: "#0F172A", onDark: true },
      { name: "Teal", hex: "#26D8C4" },
      { name: "Request", hex: "#2196F3", onDark: true },
      { name: "Pre-prepare", hex: "#9C27B0", onDark: true },
      { name: "Prepare", hex: "#FFC107" },
      { name: "Commit", hex: "#00BCD4" },
      { name: "Reply", hex: "#4CAF50" },
    ],
    fonts: [
      { family: "system", name: "System UI", role: "Labels, numbers and headings. No web font to load in a tool that's mostly lines.", sample: "Replica 3 · Faulty" },
    ],
    notes: [
      "Each phase keeps its color in the graph and the explainer; the timing charts color by replica instead.",
      "The theme is saved locally and set as data-theme on the page, which Tailwind's dark variant reads.",
    ],
  },
  tech: {
    title: "From replicas to a graph",
    steps: [
      { kicker: "Replicas", title: "ResilientDB with ResView on", detail: "Four replicas run with enable_resview, which exposes each transaction's phase timestamps, primary and messages received." },
      { kicker: "Fetch", title: "Four endpoints, in parallel", detail: "The app reads /consensus_data from every replica every 20 seconds and merges the results by transaction. The first version streamed over WebSockets." },
      { kicker: "Compute", title: "Points, lines, connections", detail: "Plain functions turn a transaction into grid points and the lines between them, allowing for faulty replicas and a missing primary." },
      { kicker: "Draw", title: "D3 on stacked SVGs", detail: "D3 draws on four stacked SVG layers, staggering each phase's messages, so a round plays back in order at any of three speeds." },
    ],
    decisions: [
      { title: "Small contexts", detail: "Five React contexts composed into one provider, so each panel reads only what it needs, with no props passed through every layer." },
    ],
    chips: ["React", "D3.js", "Nivo", "Tailwind CSS", "React Router", "Axios", "Apache ResilientDB"],
  },
  code: {
    title: "A dot that follows the line",
    lead: "Each message is a path that fades in after its phase delay. When it finishes, a dot appears and is moved along the path's own geometry with getPointAtLength, so it follows any curve exactly.",
    file: "src/.../Computation/D3Pbft.js",
    href: "https://github.com/ExpoLab-App/ResView/blob/main/src/Components/Pages/Visualizer/Ancilliary/Computation/D3Pbft.js#L51-L78",
    lang: "JavaScript",
    source: "line.transition()\n    .duration(duration / 2)\n    .delay(delay)\n    .style(\"opacity\", 1)\n    .on(\"end\", function () {\n        let dot = svg.append(\"circle\")\n            .attr(\"r\", 5)\n            .attr(\"fill\", `${dotColor}`)\n            .attr(\"cx\", lineData[0][0])\n            .attr(\"cy\", lineData[0][1])\n            .style(\"opacity\", 0);\n\n        dot.transition()\n            .duration(duration / 2)\n            .style(\"opacity\", 1)\n            .attrTween(\"cx\", function () {\n                return function (t) {\n                    var interpolatedPoint = line.node().getPointAtLength(t * line.node().getTotalLength());\n                    return interpolatedPoint.x;\n                };\n            })\n            .attrTween(\"cy\", function () {\n                return function (t) {\n                    var interpolatedPoint = line.node().getPointAtLength(t * line.node().getTotalLength());\n                    return interpolatedPoint.y;\n                };\n            });\n    })",
    note: "Lines 51 to 78, unedited apart from indentation.",
  },
  performance: {
    title: "What the build ships",
    lead: "The original deployment has moved, so these come from the production build in the repo, measured gzipped the way a static host serves it.",
    groups: [
      {
        name: "Production build",
        note: "Create React App · gzip",
        metrics: [
          { value: "261", unit: "KB", label: "main bundle, including D3 and the charts" },
          { value: "317", unit: "KB", label: "JavaScript in all 69 chunks" },
          { value: "7", unit: "KB", label: "CSS, one file" },
        ],
      },
    ],
  },
  next: [
    "A phone layout with one replica per row, so the desktop-only note can go.",
    "Fix the arrowheads: markers are defined as arrow-request but referenced as arrow-&request, so they never render.",
    "Step through a round one message at a time, not just play and clear.",
    "Split D3 and the charts out of the 261 KB main bundle so the landing page loads lighter.",
    "Bring the live deployment back at a stable address.",
  ],
  nextStudy: { slug: "portfolio", title: "aun.sh" },
};

const FRREDSS_IMG = "/images/case-studies/frredss";

// Live site captures from desktop Chrome at 1560 x 784.
const frredss: CaseStudy = {
  slug: "frredss",
  title: "FRREDSS",
  tagline: "Plan California's next biomass plant from a map.",
  description:
    "How FRREDSS went from a single map page nobody had touched in two years to a routed app with saved, shareable runs, a new landing page and live map layers, plus the pipeline that loads its data.",
  domain: "forestdss.ucdavis.edu",
  link: "https://forestdss.ucdavis.edu",
  repo: "https://github.com/ucdavis/cecdss",
  meta: [
    { label: "Role", value: "Led the frontend from 2024: the rebuild, saved runs, map layers and the data loader" },
    { label: "Where", value: "UC Davis" },
    { label: "Frontend", value: "React, TypeScript, Leaflet, Recharts, Bootstrap" },
    { label: "Year", value: "2024 to 2025. Live at forestdss.ucdavis.edu" },
  ],
  hero: {
    src: `${FRREDSS_IMG}/hero.jpg`,
    alt: "FRREDSS landing page: Forest Resource and Renewable Energy Decision Support System over aerial forest canopy, with Run New Model, User Guide and Publications buttons",
    w: 1560,
    h: 784,
    domain: "forestdss.ucdavis.edu",
  },
  summary:
    "FRREDSS answers a planner's question: if we build a biomass power plant here, where does the wood come from, what does it cost and what does it emit? It runs ten models over forest data for the whole state. I took over a frontend that had been quiet for two years and made it a routed app with runs you can save and share.",
  stats: [
    { value: "94%", label: "of commits since July 2024 are mine" },
    { value: "10", label: "models behind every run, from harvest cost to life-cycle emissions", accent: true },
    { value: "11", label: "map layers, from fire hazard zones to sawmills" },
    { value: "4", label: "major upgrades in one rebuild: React, Leaflet, Router and TypeScript" },
  ],
  product: {
    title: "Is there enough wood near here?",
    paragraphs: [
      "CAL FIRE counted more than 147 million dead trees in California between 2010 and 2018. That wood is a fire risk, and it could also make power. Whether it's worth moving depends on where the plant is, how steep the land is, how far the trucks drive and how the wood is cut.",
      "The first version of FRREDSS answered that for the Sierra Nevada only. Version 2 covers the whole state, with forest estimates for 2025 and 2030. The desktop mapping tools that could do similar work need licenses and training, so this one had to open in a browser.",
    ],
    users: [
      { who: "The policymaker", need: "Compare places and treatments before backing one." },
      { who: "The energy developer", need: "Check supply, delivered cost and emissions for a site early on." },
      { who: "The researcher", need: "Run the published models without setting them up, and export the results." },
    ],
    nots: [
      { title: "The basis for an investment", detail: "The user guide says so: these are early estimates, and no one should invest on them alone." },
      { title: "Something you sign up for", detail: "Anyone can run a model. There's no account." },
      { title: "A desktop mapping package", detail: "One question, one map, no license." },
    ],
  },
  decisions: {
    title: "Three calls that shaped it",
    lead: "The models already worked. The app around them made runs hard to keep and hard to share.",
    items: [
      {
        title: "Routes before features",
        chose: "Move to React Router first and split the map page up.",
        over: "Adding features to the one page that was there.",
        why: "Saved runs needed an address to live at: /pages/model/:modelID.",
      },
      {
        title: "Runs live on the server",
        chose: "A run is stored and shared as a short link.",
        over: "Asking people to enter every input again.",
        why: "The link brings back the model, the inputs and both map points.",
      },
      {
        title: "Ask before leaving",
        chose: "Leaving the page during a run asks first.",
        over: "Letting the run disappear.",
        why: "A run can take a while, and nobody should lose one to a stray click.",
      },
    ],
  },
  system: {
    title: "Twenty years, one year at a time",
    lead: "A plant needs wood every year, and a stand that's been cut can't be cut again next year. So each year has to know what the years before it used.",
    loop: [
      { title: "Pick a site", detail: "Click the map or search for a place, then set the inputs.", person: true },
      { title: "Size the plant", detail: "One call works out how much wood the plant needs each year." },
      { title: "Search for wood", detail: "Start from last year's radius and widen it a kilometer at a time." },
      { title: "Skip what's used", detail: "Leave out every cluster cut in an earlier year, and any that failed." },
      { title: "Raise the prices", detail: "Diesel, wages and oil go up with inflation, year by year." },
      { title: "Add it to the map", detail: "Draw the year's clusters, update the cost of power, and start the next year." },
    ],
    risks: [
      { risk: "There isn't enough wood nearby", design: "The run stops and says that's the likely reason, with a way to contact the team." },
      { risk: "One cluster can't be costed", design: "It's set aside, drawn in its own layer and left out of later years. The run keeps going." },
      { risk: "Someone closes the tab mid-run", design: "The browser asks first." },
      { risk: "Saving the link fails", design: "The run carries on without one." },
      { risk: "A data load stops partway", design: "Finished files are moved aside, so a rerun picks up at the next one." },
    ],
  },
  lessons: {
    title: "What I took out, and what broke later",
    items: [
      {
        title: "Nobody needed an account",
        happened: "I spent my first weeks on register and login pages, a dashboard of saved models and an Auth0 setup.",
        changed: "I removed all of it that August. People save a run by filling in a short form and getting a link.",
      },
      {
        title: "One key could blank the map",
        happened: "The base map needed a Mapbox token. It lapsed, and the live site's map went blank.",
        changed: "In December 2026, Scott Kirkland moved it to USGS maps, which don't need a token. The map is back.",
      },
    ],
  },
  ownership: {
    heading: "What I shipped",
    intro:
      "I joined in July 2024 and led the frontend from there, with a backend API and a data loader on the side. The repo had been quiet since 2022.",
    rows: [
      { area: "Rebuild", detail: "React 17 to 18, react-leaflet 2 to 4, React Router 5 to 6 and TypeScript 3 to 4.9, then one map page split into routes." },
      { area: "Landing page", detail: "A home page with the models, the publications and the app's features, plus analytics." },
      { area: "Saved runs", detail: "A save flow that collects user details, stores the run and returns a short link that reopens it with every input in place, front end and API." },
      { area: "Map", detail: "Place search, new sources for the fire hazard and substation layers, two new layers, and a legend tied to the map." },
      { area: "Data", detail: "Scripts that split statewide data by county and bulk-load it into PostgreSQL with COPY, alongside a batch job on the campus cluster that prepares the clusters." },
    ],
  },
  chapters: [
    {
      title: "A front door for a research tool",
      lead: "The old app opened straight onto the map. The new home page says what the models do and links the research behind them before anyone sets an input.",
      shots: [
        {
          src: `${FRREDSS_IMG}/model-features.jpg`,
          alt: "Model features: techno-economic assessment, fuel reduction cost simulator, life cycle assessment and transportation, each with an icon and one line",
          w: 1546,
          h: 616,
          caption: "The four model features, one line each.",
        },
        {
          src: `${FRREDSS_IMG}/publications.jpg`,
          alt: "Publications section: two paper cards on a green gradient, each with a summary and a Read More button",
          w: 1546,
          h: 784,
          caption: "The papers behind the models, one click away.",
        },
        {
          src: `${FRREDSS_IMG}/app-features.jpg`,
          alt: "App features: save model runs, cluster visualization, detailed assessment, map types, varied models and map layers",
          w: 1546,
          h: 784,
          caption: "What the app does, before anyone opens it.",
        },
      ],
    },
    {
      kicker: "Product",
      title: "Pick a site, set the inputs, run",
      lead: "The facility goes where you click or search. Inputs cover the forest treatment, the harvest system, transport and the plant itself, each starting from a sensible default.",
      shots: [
        {
          src: `${FRREDSS_IMG}/model.jpg`,
          alt: "Model page: a topographic map of the Central Valley and Sierra foothills with the facility marker, and the Select Inputs panel with facility coordinates, expansion factor, forest treatment and harvesting system",
          w: 1560,
          h: 784,
          domain: "forestdss.ucdavis.edu/pages/model",
          caption: "Model setup. The base map here is a stand-in, captured before the live site moved to USGS maps.",
        },
        {
          src: `${FRREDSS_IMG}/layers.jpg`,
          alt: "Map layers panel with fire hazard zones, transmission lines and substations switched on across Northern California, and the layer legend with fire hazard and voltage classes",
          w: 1560,
          h: 784,
          caption: "Layers. Fire hazard zones, transmission lines and substations with their legend; ownership, air districts and sawmills are a click away.",
        },
      ],
    },
  ],
  design: {
    title: "Forest green on paper white",
    swatches: [
      { name: "Brand", hex: "#385542", onDark: true },
      { name: "Hover", hex: "#2F4538", onDark: true },
      { name: "Action", hex: "#069E39", onDark: true },
      { name: "Mint", hex: "#E4FDE6" },
      { name: "Paper", hex: "#F0F8F1" },
      { name: "Error", hex: "#FC031C", onDark: true },
      { name: "Substation", hex: "#3388FF", onDark: true },
    ],
    fonts: [
      { family: "system", name: "System UI", role: "Bootstrap's system stack. No web fonts in a form-heavy tool people keep open all day.", sample: "Medium Density Target (SDI-55)" },
    ],
    notes: [
      "Bootstrap 4 with reactstrap, so every input, select and validation message behaves the same way.",
      "One brand green for headers, buttons and the hero overlay, with pale greens for backgrounds.",
      "The hero is a slow aerial video under a translucent panel, so the headline stays readable over moving canopy.",
    ],
  },
  tech: {
    title: "Ten models, one map",
    steps: [
      { kicker: "Browser", title: "React and Leaflet", detail: "TypeScript, react-leaflet, Recharts and Victory for inputs, maps and results. The models run on the API." },
      { kicker: "API", title: "Express on Azure", detail: "Runs the models. One call sets up the whole run, then one call per year carries the chosen clusters and the search radius forward." },
      { kicker: "Data", title: "PostgreSQL and PostGIS", detail: "Treated forest clusters by county and year, boxed by latitude and longitude in SQL, then trimmed to a radius in Node." },
      { kicker: "Pipeline", title: "Batch loads on the cluster", detail: "A SLURM job on the campus cluster prepares the clusters; a separate script loads county files with COPY and moves loaded and failed files aside, so a rerun picks up where it stopped." },
    ],
    decisions: [
    ],
    chips: ["React 18", "TypeScript", "Leaflet", "Recharts", "Victory", "Bootstrap", "Express", "PostgreSQL", "PostGIS", "Azure", "Python", "SLURM"],
  },
  code: {
    title: "Open a shared link, get the same run",
    lead: "A saved run lives at /pages/model/:modelID. On load, the page fetches it and puts back the model, every input and both sets of coordinates before anyone touches the map.",
    file: "src/.../Map/MapContainer.tsx",
    href: "https://github.com/ucdavis/cecdss/blob/master/src/Platform/App/components/Map/MapContainer.tsx#L614-L640",
    lang: "TypeScript",
    source: "useEffect(() => {\n  const fetchOriginalUrl = async () => {\n    if (modelID && !hasLoaded) {\n      try {\n        setIsLoading(true);\n        const result = await getShortUrlData(modelID);\n\n        setTeaModel(result.allYearInputs.teaModel);\n        setTeaInputs(result.allYearInputs.teaInputs);\n        setFacilityCoordinates({\n          lat: result.allYearInputs.facilityLat,\n          lng: result.allYearInputs.facilityLng\n        });\n        setBiomassCoordinates(result.biomassCoordinates);\n        setFrcsInputs(result.frcsInputs);\n        setTransportInputs(result.transportInputs);\n      } catch (error) {\n        console.error('Error fetching original URL:', error);\n      } finally {\n        setIsLoading(false);\n        setHasLoaded(true);\n      }\n    }\n  };\n\n  fetchOriginalUrl();\n}, [modelID]);",
    note: "Lines 614 to 640, unedited apart from indentation.",
  },
  next: [
    "Find why a default run times out on the per-year call, and show progress year by year while it works.",
    "Store cluster centers as geometry with a spatial index and filter the radius in SQL, instead of a box in SQL and a radius in Node.",
    "Serve the substation layer from the app instead of a personal GitHub repo.",
    "A phone layout for the model page.",
  ],
  nextStudy: { slug: "resview", title: "ResView" },
};

const PORTFOLIO_IMG = "/images/case-studies/portfolio";

// Captured from the production build (next start) at 1505 x 812 in headless
// Chromium; phones are an iPhone 13 at 3x, scaled down.
const portfolio: CaseStudy = {
  slug: "portfolio",
  title: "aun",
  titleSuffix: ".sh",
  tagline: "My whole career, built as a landscape.",
  description:
    "How aun.sh is built: a WebGL landscape with my projects and career trail on it, a loading screen generated from the same land, scroll motion that stays out of the way, and the numbers.",
  domain: "aun.sh",
  link: "https://aun.sh",
  repo: "https://github.com/aunshx/portfolio",
  meta: [
    { label: "Role", value: "Designed and built it, rewrites included" },
    { label: "Stack", value: "Next.js, React, Tailwind CSS, WebGL2, GSAP" },
    { label: "Year", value: "2026" },
    { label: "Contours", value: "Made up. The projects are real" },
  ],
  hero: {
    src: `${PORTFOLIO_IMG}/hero.jpg`,
    alt: "The aun.sh hero: a 3D contour landscape with four project pins, small side-project dots, the career trail through five jobs, and the legend card",
    w: 1505,
    h: 812,
    domain: "aun.sh",
  },
  summary:
    "A portfolio is usually a list. I wanted a place: the projects stand on a 3D landscape, my jobs run across it as a trail, and the loading screen is a survey of the same land drawn from above. No 3D library, no stock art, and it still loads like a page.",
  stats: [
    { value: "120", unit: "KB", label: "first-load JavaScript on the home page" },
    { value: "0.002", label: "layout shift on a cold load" },
    { value: "0", label: "3D libraries. The terrain is raw WebGL2" },
    { value: "1", label: "noise function behind the hero, the loader, the pins and the trail", accent: true },
  ],
  product: {
    title: "Two visitors, one page",
    paragraphs: [
      "Some people open a portfolio with a minute to spare and a list of things to check. Others want to look around. Most sites pick one. A plain list is quick and easy to forget. A big 3D scene is memorable and slow.",
      "This one tries to do both. The landscape is the way in, and everything under it is a normal page: projects, jobs, papers and contact, in plain text. If the landscape never loads, the page still works.",
    ],
    users: [
      { who: "Someone hiring, in a hurry", need: "Jobs, tools and education in three columns, and a résumé link in the header." },
      { who: "Someone who likes looking around", need: "Pins to open, a hill that follows the pointer, and side projects between them." },
      { who: "Someone who doesn't want motion", need: "The same content, holding still." },
    ],
    nots: [
      { title: "A page that waits for 3D", detail: "The words don't depend on the terrain." },
      { title: "A game", detail: "You can't get lost, and nothing is hidden behind a puzzle." },
      { title: "A template", detail: "The land, the loader and the logo were made for it." },
    ],
  },
  decisions: {
    title: "Three things I threw out",
    lead: "The hero went through a lot of drafts. These three changed it the most.",
    items: [
      {
        title: "The trail left WebGL",
        chose: "An SVG path cast down onto the land and projected every frame.",
        over: "A ribbon drawn in the shader.",
        why: "It broke wherever a ridge hid it. As SVG it stays whole and sharp.",
      },
      {
        title: "The land holds still",
        chose: "The camera sways slowly over fixed ground.",
        over: "Land that drifted toward you.",
        why: "The pins bobbed and the trail tangled as the hills moved under it.",
      },
      {
        title: "The loader became a map",
        chose: "A contour survey of the same land, which tips back into the hero.",
        over: "A plain orange screen.",
        why: "The wait now shows you the place you're about to land in.",
      },
    ],
  },
  system: {
    title: "One landscape, drawn three ways",
    lead: "The loader, the terrain and the pins are separate pieces of code. They line up because they all read their heights from the same noise function.",
    loop: [
      { title: "Survey the land ahead of time", detail: "A script turns the noise into a contour map and saves it as one SVG." },
      { title: "Show the map first", detail: "CSS animates it before any JavaScript arrives, on the first visit only." },
      { title: "Draw the terrain", detail: "The graphics card lifts a grid with the same noise." },
      { title: "Place the work", detail: "Each frame, pins and the trail are put back on the ground by a copy of the noise in JavaScript." },
      { title: "Move the pointer", detail: "A hill rises under it, and the pins ride up with the land.", person: true },
      { title: "Stop when no one's looking", detail: "Drawing pauses when the hero is off screen or the tab is in the background." },
    ],
    risks: [
      { risk: "The JavaScript is slow", design: "The loader and its counter are only CSS, so they run without it." },
      { risk: "The graphics card drops out", design: "Drawing stops, the pins hide, and flat contour lines show through." },
      { risk: "The phone is modest", design: "It gets about a third of the grid points and fewer pixels." },
      { risk: "Someone has motion turned off", design: "The loader is skipped, the land is drawn still, and the scroll effects never start." },
      { risk: "Someone comes back to the home page", design: "The intro has already played, so it doesn't play again." },
    ],
  },
  lessons: {
    title: "Bugs worth remembering",
    items: [
      {
        title: "The loader that never left",
        happened: "It faded out but stayed on top of the page, invisible. The animation could stop at 0.99999 of the way, which still counts as visible.",
        changed: "It's now hidden for the whole last step, and clicks pass through it either way.",
      },
      {
        title: "A canvas only gets one life",
        happened: "My cleanup code shut down the graphics context. In development the page mounts twice, so the second time it got a dead one and drew nothing.",
        changed: "Cleanup leaves the context alone. If the graphics card drops it, the flat map takes over.",
      },
    ],
  },
  ownership: {
    heading: "What I made",
    intro: "All of it, design to deploy. The hero alone went through more drafts than I'll admit to.",
    rows: [
      { area: "Terrain", detail: "A WebGL2 landscape: a grid lifted by simplex noise, contour lines drawn from height, and a hill that rises under the pointer." },
      { area: "Pins and trail", detail: "Projects as pins and jobs as stops, kept on the ground by the camera. The trail is an SVG switchback cast onto the land, so it rides the hills." },
      { area: "Logo", detail: "An Archivo \"a\" with an orange pin on its shoulder: the favicon, the app icons, and the header, where the name folds into it." },
      { area: "Motion", detail: "Smooth scrolling, headings that rise line by line, stacking project cards and a custom cursor, all skipped under reduced motion." },
      { area: "Search and sharing", detail: "Structured data for the person, the site and each case study, plus a share card drawn as a miniature of the hero." },
    ],
  },
  chapters: [
    {
      kicker: "Loading screen",
      title: "A survey before the landscape",
      lead: "On the first visit, the land is drawn as a contour map: lines rise from the valleys, the career trail walks through each job, the projects get plotted, then the sheet tips back into the 3D hero.",
      shots: [
        {
          src: `${PORTFOLIO_IMG}/loader-plotted.jpg`,
          alt: "The loading screen at the end: a contour map with the dashed career trail through UC Davis, mlpal.ai, Prosperix, 2WheelR and Teach for India, four orange project pins and a counter at 100%",
          w: 1505,
          h: 812,
          domain: "aun.sh",
          caption: "Plotted. The map is generated from the same noise as the 3D terrain, so the pins land where the hero puts them.",
        },
        {
          src: `${PORTFOLIO_IMG}/loader-draw.jpg`,
          alt: "The loading screen mid-way: contour lines drawn, the trail through its first two jobs, the counter at 54%",
          w: 1505,
          h: 812,
          caption: "Mid-survey. The counter and the status line are CSS only, so they run before the page's JavaScript loads.",
        },
      ],
    },
    {
      kicker: "Hero",
      title: "The work, standing on the land",
      lead: "Each project is a pin, each side project a small dot, and each job a stop on a trail that switchbacks up the land, newest first. Move the pointer and a hill rises under it, its contours turning orange; hover a pin and the cursor says Go.",
      shots: [
        {
          src: `${PORTFOLIO_IMG}/hero-hill.jpg`,
          alt: "The hero with an orange-contoured hill raised under the pointer between the FRED and reaktr pins, and the survey readout showing coordinates and elevation",
          w: 1505,
          h: 812,
          domain: "aun.sh",
          caption: "Survey mode. The readout reports where the pointer is and how high, in made-up Bay Area coordinates.",
        },
        {
          src: `${PORTFOLIO_IMG}/hero-pin.jpg`,
          alt: "Hovering the FRED pin: an orange Go cursor and a preview card with a screenshot, a one-line description and a link to the case study",
          w: 1505,
          h: 812,
          caption: "Pin cards open beside the pin, toward the middle of the screen, and the cursor turns orange and says Go.",
        },
        {
          src: `${PORTFOLIO_IMG}/work.jpg`,
          alt: "Selected work: a full-width FRED card in its own dark green with a count-up metric and a large screenshot",
          w: 1505,
          h: 812,
          caption: "Below the fold, each project card wears the product's own colors and stacks under the next.",
        },
      ],
    },
    {
      kicker: "The rest",
      title: "Then it's a fast, quiet page",
      shots: [
        {
          src: `${PORTFOLIO_IMG}/fineprint.jpg`,
          alt: "The fine print: experience, writing, papers, education and tools in three columns",
          w: 1505,
          h: 812,
          domain: "aun.sh/#experience",
          caption: "The fine print. Everything a recruiter scans for, in three columns.",
        },
        {
          src: `${PORTFOLIO_IMG}/footer.jpg`,
          alt: "Footer: Looking for a full-stack or applied AI role in serif italic, and a huge LET'S TALK in Archivo",
          w: 1505,
          h: 812,
          caption: "The footer's LET'S TALK bends its weight and width toward the pointer.",
        },
        {
          src: `${PORTFOLIO_IMG}/casestudy.jpg`,
          alt: "The FRED case study page cover on the same paper, ink and type as the home page",
          w: 1505,
          h: 812,
          caption: "Case studies share the paper, ink and Inter, so the site reads as one piece.",
        },
      ],
    },
  ],
  mobile: {
    title: "Same map at 390 pixels",
    lead: "The terrain takes the top of the screen and the legend moves below it. Pins pull toward the middle to stay on screen, job labels and side-project dots drop off, and the loader leaves out the outer project pins.",
    shots: [
      { src: `${PORTFOLIO_IMG}/m-loader.jpg`, alt: "Phone loading screen: the contour map cropped to its middle, with the trail and its five jobs", w: 764, h: 1301, caption: "Loader" },
      { src: `${PORTFOLIO_IMG}/m-hero.jpg`, alt: "Phone hero: the terrain with four pins and the trail on top, and the legend card below", w: 764, h: 1301, caption: "Hero" },
      { src: `${PORTFOLIO_IMG}/m-work.jpg`, alt: "Phone work section: the FRED card stacked full width", w: 764, h: 1301, caption: "Work" },
      { src: `${PORTFOLIO_IMG}/m-menu.jpg`, alt: "Phone menu open: Work, the five case studies, Experience, Writing, Contact and Résumé", w: 764, h: 1301, caption: "Menu" },
    ],
  },
  design: {
    title: "Warm paper, near-black ink, international orange",
    swatches: [
      { name: "Paper", hex: "#F3F1EC" },
      { name: "Surface", hex: "#FBFAF7" },
      { name: "Ink", hex: "#111111", onDark: true },
      { name: "Muted", hex: "#4A4741", onDark: true },
      { name: "Faint", hex: "#67635B", onDark: true },
      { name: "Orange", hex: "#FF4F00" },
      { name: "Orange ink", hex: "#C43C00", onDark: true },
    ],
    fonts: [
      { family: "archivo", name: "Archivo", role: "Statements and the big words, with weight and width that bend", sample: "LET'S TALK" },
      { family: "instrument", name: "Instrument Serif", role: "Asides and jokes, always italic", sample: "Also, yes, the CSS." },
      { family: "inter", name: "Inter", role: "Everything you read for longer than a line", sample: "Each line is 10 m of scope creep" },
    ],
    code: {
      label: "A loading counter with no JavaScript",
      source: `@property --n {
  syntax: "<integer>";
  initial-value: 0;
  inherits: false;
}
.preloader-n {
  counter-reset: n var(--n);
  animation: pre-count 1.75s forwards;
}
.preloader-n::after { content: counter(n); }
@keyframes pre-count { to { --n: 100; } }`,
    },
    notes: [
      "Orange is for things that respond to you: pins, the pointer's hill, the Go cursor, links on hover. And the dot on the logo.",
      "Light only. The paper is part of the map.",
      "A typed integer property animates from 0 to 100 and a CSS counter prints it, so the loader counts before the page's JavaScript arrives.",
    ],
  },
  tech: {
    title: "Static pages, a GPU and very little JavaScript",
    steps: [
      { kicker: "Build", title: "Next.js App Router", detail: "Every page is static. Fonts come through next/font, the case studies come from one content file, and each page carries JSON-LD and a share card drawn with next/og." },
      { kicker: "First paint", title: "CSS only", detail: "The loader, its counter and the intro fades run before the page's JavaScript loads, and only on the first visit of a session." },
      { kicker: "Hero", title: "Raw WebGL2", detail: "One shader pair draws the land. Pins, dots and the trail are HTML and SVG on top, placed each frame with a CPU copy of the same noise." },
      { kicker: "Motion", title: "GSAP and Lenis, later", detail: "Loaded after hydration, so they never hold up the first paint, and their effects are skipped under reduced motion." },
    ],
    decisions: [
      { title: "One noise, four uses", detail: "The shader, the pin placement, the trail and the loader's contour map share one simplex noise, so the map you see first is the land you arrive on." },
      { title: "An image, not markup", detail: "The loader's 142 contour lines ship as one animated SVG file, which keeps them out of the HTML and the hydration payload." },
    ],
    chips: ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS 4", "WebGL2", "GLSL", "SVG", "GSAP", "Lenis", "next/font", "next/og", "JSON-LD", "d3-contour", "Netlify"],
  },
  code: {
    title: "Contour lines from height, in the shader",
    lead: "There's no line geometry. Each pixel checks how close its height is to a contour level and inks itself when it's close. fwidth keeps lines the same width at any distance, every fifth line is thicker, the light is worked out per pixel so no mesh triangles show, and the land fades into haze far away.",
    file: "components/motion/TerrainField.tsx",
    href: "https://github.com/aunshx/portfolio/blob/main/components/motion/TerrainField.tsx#L135-L154",
    lang: "GLSL",
    source: "void main() {\n  // Light per pixel, not per mesh corner: shading interpolated between\n  // corners picks out the triangles where the land is close.\n  float e = 0.06;\n  vec3 n = normalize(vec3(relief(vP - vec2(e, 0.0)) - relief(vP + vec2(e, 0.0)), 2.0 * e, relief(vP - vec2(0.0, e)) - relief(vP + vec2(0.0, e))));\n  float shade = dot(n, normalize(vec3(-0.5, 0.75, 0.45)));\n  float v = vH * 9.0;\n  float f = fract(v);\n  float w = fwidth(v);\n  float band = floor(v + 0.5);\n  bool index = mod(band, 5.0) == 0.0;\n  float line = 1.0 - smoothstep(0.0, w * (index ? 1.7 : 1.0), min(f, 1.0 - f));\n\n  float haze = clamp(1.0 - (vDepth - 3.0) / 12.0, 0.0, 1.0);\n  vec3 ground = uBg * (0.9 + 0.1 * clamp(shade, 0.0, 1.0));\n  vec3 ink = mix(uInk, uAccent, clamp(vNear * 1.4, 0.0, 1.0));\n  float a = line * mix(index ? 0.5 : 0.3, 0.95, clamp(vNear, 0.0, 1.0));\n  vec3 col = mix(ground, ink, a);\n  color = vec4(mix(uBg, col, haze), 1.0);\n}",
    note: "The fragment shader's main function, unedited.",
  },
  performance: {
    title: "Measured on a production build",
    lead: "A cold load of the home page with the loading screen, served by next start on November 2, 2026 and read from the browser's Performance API.",
    groups: [
      {
        name: "Home page",
        note: "next start · gzip",
        metrics: [
          { value: "182", unit: "KB", label: "JavaScript in 13 files, motion libraries included" },
          { value: "14", unit: "KB", label: "CSS" },
          { value: "170", unit: "KB", label: "fonts, four files" },
          { value: "26", unit: "KB", label: "the loader's animated map" },
          { value: "28", label: "requests" },
          { value: "0.002", label: "cumulative layout shift", accent: true },
        ],
      },
    ],
  },
  next: [
    "Keyboard access to the terrain: arrow keys to survey, not just the pointer.",
    "Pin cards on touch screens, which only get the labels today.",
    "Lighthouse in CI with budgets, so the 3D hero can't quietly get heavier.",
  ],
  nextStudy: { slug: "scout", title: "Scout" },
};

export const CASE_STUDIES: CaseStudy[] = [scout, fred, reaktr, frredss, resview, portfolio];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((c) => c.slug === slug);
}
