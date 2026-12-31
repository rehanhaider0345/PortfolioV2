const GITHUB = 'https://github.com/rehanhaider0345';

export const links = {
  cv: './CV.pdf',
  email: 'rehanhaider0345@gmail.com',
  github: GITHUB,
  linkedin: 'https://www.linkedin.com/in/syedrehanhaider0345',
  instagram: 'https://www.instagram.com/syedrehanshah__',
  form: 'https://formspree.io/f/xzzgvokk',
};

export const roles = ['FULL-STACK DEVELOPER', 'AI APP BUILDER', 'SOFTWARE ENGINEER'];

// color: the door. onLight / onDark: readable text versions for each theme.
export const projects = [
  {
    id: 'notesphere', name: 'NoteSphere', kind: 'Notes app', icon: 'note',
    color: '#c4452f', onLight: '#a93722', onDark: '#ff8d76',
    live: 'https://notesphere-plum.vercel.app/',
    code: [['Frontend code', `${GITHUB}/notesphere-frontend`], ['API code', `${GITHUB}/notesphere-api`]],
    lead: 'A full-stack Markdown notes app. It saves while you type, and deleted notes can be brought back.',
    stack: 'React 19, Framer Motion, PHP 8.1 REST API, MySQL on TiDB Cloud, Docker',
    points: ['Autosave with live status', 'My own PHP REST API', 'Light, dark and system themes'],
    cards: [
      ['Autosave', 'Notes stay safe', 'Live save status, a recycle bin with undo, tags, starred notes, search and sorting.'],
      ['Own API', 'Two halves, one app', 'The React frontend runs on Vercel. My own PHP REST API runs in Docker on Render, with the database connected over TLS.'],
      ['3 themes', 'Designed as a system', 'Light, dark and system themes from one set of CSS tokens, with keyboard shortcuts and a responsive layout.'],
    ],
  },
  {
    id: 'civic', name: 'Civic AI', kind: 'Help chatbot', icon: 'hall',
    color: '#1f7a6c', onLight: '#1a675c', onDark: '#6fd0c1',
    live: 'https://civic-rag-chatbot.vercel.app/',
    code: [['Read the code', `${GITHUB}/civic-rag-chatbot`]],
    lead: 'Tells people in Pakistan which authority and helpline to contact for a civic problem, and drafts the complaint letter.',
    stack: 'Python, Flask, Groq LLM, Model2Vec, BM25, NumPy',
    points: ['Right source in the top 3, 96% of the time', 'Checks every helpline number', '90 automated tests'],
    cards: [
      ['0.96 hit@3', 'Finds the right source', 'Measured on a labelled benchmark, up from 0.81 with embeddings alone. It mixes embeddings, BM25 and a topic boost.'],
      ['No fakes', 'Guarded helpline numbers', 'If an answer contains a helpline number that is not in the sources, it is generated again.'],
      ['110 MB', 'Down from about 2 GB', 'I cut the deployment size. 90 pytest tests check the app.'],
    ],
  },
  {
    id: 'nestguard', name: 'NestGuard', kind: 'Parental control', icon: 'shield',
    color: '#3c62ad', onLight: '#365490', onDark: '#9db8f0',
    live: 'https://nestguard-dusky.vercel.app/',
    code: [['Read the code', `${GITHUB}/NestGuard-AI`]],
    lead: "A Chrome extension where an AI reads each page and, for the child's age, allows it, blurs it with a warning, or blocks it before it shows.",
    stack: 'Chrome MV3, JavaScript, Flask, Groq or Ollama, Streamlit, SQLite',
    points: ['Reads the page, not only the URL', 'Blocks when the AI is unsure', 'Can run fully on your own machine'],
    cards: [
      ['Reads pages', 'Not only the URL', 'The verdict depends on what the page says and how old the child is.'],
      ['Fails safe', 'Hardened against tricks', 'Built to resist prompt injection. Testing showed an AI refusal could let a harmful page through, so refusals now block.'],
      ['Runs local', 'Private if you want it', 'Use a cloud model, or run fully on your own machine with Ollama. PIN-locked popup, parent dashboard, 34 tests.'],
    ],
  },
  {
    id: 'core', name: 'CORE', kind: 'Climate website', icon: 'peak',
    color: '#d4932a', onLight: '#85590a', onDark: '#f2c566',
    live: 'https://core-ajk.vercel.app/',
    code: [],
    lead: 'Website for a youth-led climate organisation in Azad Jammu & Kashmir. I designed, built and deployed it as a volunteer.',
    stack: 'Next.js 16, TypeScript, Tailwind CSS, WebGL, Vercel',
    points: ['Built for a real organisation', 'Opens with a WebGL film', 'Protected contact form'],
    cards: [
      ['WebGL film', 'A moving opening', 'A self-playing glacier valley scene, with fallbacks for reduced motion and devices without WebGL.'],
      ['Real use', 'A working contact form', 'Messages go straight to Google Sheets and Gmail.'],
      ['Secured', 'Protected form', 'Input checks, rate limits and a content security policy.'],
    ],
  },
];

export const smaller = [
  { name: 'Sales dashboard', color: '#d4932a', text: 'Interactive Power BI report on e‑commerce sales, cleaned with Pandas and Power Query.' },
  { name: 'Instagram Clone', color: '#c4452f', text: 'C++ data structures project using stacks, queues and a binary search tree.', code: `${GITHUB}/Instagram-Clone` },
  { name: 'Multiple Gaming System', color: '#3c62ad', text: 'Six console games in C++ built on one abstract class.', code: `${GITHUB}/Multiple-Gaming-System` },
];

export const story = [
  { year: '2021', glow: '#c4452f', when: '2021 to 2023', title: 'FSc Pre-Engineering, Muzaffarabad', text: 'Global College & Academy of Natural Sciences, Azad Jammu & Kashmir.' },
  { year: '2023', glow: '#1f7a6c', when: 'August 2023', title: 'Software Engineering at FAST NUCES', text: "Started my bachelor's degree." },
  { year: '2026', glow: '#3c62ad', when: 'Now', title: 'Four projects live', text: 'NoteSphere, Civic AI, NestGuard AI and a website for CORE, a youth-led climate organisation.' },
  { year: '2027', glow: '#d4932a', when: 'June 2027', title: 'Graduation', text: 'I finish my Software Engineering degree.' },
];
