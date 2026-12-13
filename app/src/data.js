export const EMAIL = 'anilkumarkochera@gmail.com';
export const LINKEDIN = 'https://www.linkedin.com/in/anil-kumar-kochera';
export const ARTICLE = 'https://www.linkedin.com/pulse/ai-expertise-guilt-progress-anil-kumar-kochera-1aeoc';

export const NAV = [
  { id: 'system', label: 'System' },
  { id: 'stack', label: 'Stack' },
  { id: 'path', label: 'Path' },
  { id: 'also', label: 'Writing' },
];

// Generic vehicle classes only: the console is a demo with invented numbers.
export const DEMO_UNITS = [
  ['Compact SUV · 2021', 27400],
  ['Full-size pickup · 2019', 31200],
  ['Midsize sedan · 2020', 19800],
  ['Electric sedan · 2021', 29900],
  ['Three-row SUV · 2022', 37600],
  ['Compact hatchback · 2019', 15900],
  ['Midsize pickup · 2022', 33400],
  ['Luxury crossover · 2020', 35200],
  ['Minivan · 2021', 28700],
  ['Sports coupe · 2018', 24800],
];

export const LAYERS = [
  {
    key: 'dealers', name: 'Dealers', edge: true,
    sum: 'Thousands of dealerships',
    tag: 'Who it serves', badge: 'Customer',
    title: 'Thousands of dealerships across North America.',
    body: 'Every prediction lands in front of someone deciding what to buy, what to charge and what to move this week. That is the test every layer below has to pass.',
    tools: ['Pricing', 'Appraisal', 'Inventory', 'Market view'],
    callLabel: 'The standard',
    call: 'If a dealer cannot act on it, it is not finished.',
  },
  {
    key: 'products', name: 'Products',
    sum: 'AI products and tools dealers use directly',
    tag: 'Layer 4 of 4', badge: 'My remit',
    title: 'PROTOS, Signal AI and the pricing and inventory tools dealers use.',
    body: 'A model is only useful once it is something a dealer opens. I lead products from first model to release, including the dashboards, web apps and agent workflows on top.',
    tools: ['React', 'TypeScript', 'FastAPI', 'LLM agents', 'MCP servers', 'REST APIs'],
    callLabel: 'The call I make',
    call: 'What ships to dealers now, and what waits until it is right.',
  },
  {
    key: 'models', name: 'Models',
    sum: 'Pricing, valuation, demand forecasting',
    tag: 'Layer 3 of 4', badge: 'My remit',
    title: 'Pricing, valuation and demand forecasting, in real time.',
    body: 'A used-car market reprices itself every day. These models read market, competitor and economic signals and answer three questions: what is it worth, what will it sell for, and how long will it take.',
    tools: ['Python', 'PyTorch', 'scikit-learn', 'Time series', 'Predictive analytics', 'Real-time inference'],
    callLabel: 'The call I make',
    call: 'Which signal is worth modelling, and when a model is good enough to price real inventory.',
  },
  {
    key: 'platform', name: 'Platform',
    sum: 'One training and deployment system',
    tag: 'Layer 2 of 4', badge: 'My remit',
    title: 'One training and deployment system across AWS, GCP and Azure.',
    body: 'A model goes from experiment to production with no manual release work. Monitoring watches accuracy and drift, so we see a problem before a dealer does.',
    tools: ['AWS', 'GCP', 'Azure', 'Docker', 'Kubernetes', 'CI/CD for ML', 'Drift detection'],
    callLabel: 'The call I make',
    call: 'Build or buy, and what a model has to prove before it reaches production.',
  },
  {
    key: 'data', name: 'Data',
    sum: 'Market, competitor and economic signals',
    tag: 'Layer 1 of 4', badge: 'My remit',
    title: 'Market, competitor and economic signals.',
    body: 'Orchestrated pipelines feed both training and live features. Everything above is only as good as what comes in here.',
    tools: ['Airflow', 'Snowflake', 'PostgreSQL', 'SQL', 'ETL pipelines'],
    callLabel: 'The call I make',
    call: 'What we trust as ground truth, and what we throw away.',
  },
];

export const STACK = [
  { name: 'Generative AI and agents', hot: true, items: ['LLM agents', 'MCP servers', 'RAG', 'Vector search', 'Graph RAG', 'Voice agents', 'Prompt engineering', 'Fine-tuning', 'OpenAI', 'Claude', 'LangChain'] },
  { name: 'Machine learning', items: ['Pricing and valuation', 'Demand forecasting', 'Time series', 'Predictive analytics', 'NLP', 'Computer vision', 'Deep learning', 'PyTorch', 'TensorFlow', 'scikit-learn'] },
  { name: 'MLOps', items: ['CI/CD for ML', 'Real-time inference', 'Model monitoring', 'Drift detection', 'A/B testing', 'Feature stores', 'Airflow', 'Jenkins'] },
  { name: 'Cloud and infrastructure', items: ['AWS', 'GCP', 'Azure', 'Docker', 'Kubernetes', 'Git'] },
  { name: 'Data engineering', items: ['Snowflake', 'PostgreSQL', 'MySQL', 'ETL pipelines', 'Stream processing', 'Data warehousing', 'Hadoop', 'Informatica'] },
  { name: 'Languages', items: ['Python', 'SQL', 'TypeScript', 'JavaScript', 'Go', 'R', 'Java'] },
  { name: 'Applications', items: ['React', 'FastAPI', 'Django', 'Flask', 'Angular', 'REST APIs', 'Google Apps Script'] },
  { name: 'BI and geospatial', items: ['Power BI', 'Tableau', 'ArcGIS', 'GIS analysis'] },
];

export const PATH = [
  { yrs: '2025 — NOW', now: true, who: 'VINCUE', role: 'Principal AI & ML Engineer', text: 'I lead every ML model from design to deployment and run the AI platform under them. Built the pricing models behind $500M+ of dealer inventory, and led PROTOS and Signal AI to release.' },
  { yrs: '2023 — 2025', who: 'Magnolia River', role: 'GIS & Data Scientist', text: 'Ran analytics and BI delivery for a GIS and engineering services firm. Power BI on GIS and operational data, taken all the way to client demonstrations.' },
  { yrs: '2022 — 2023', who: 'INTEGRI-TEK', role: 'Data Scientist', text: "End-to-end analytics while finishing my master's. Raw operational data in, decision-ready dashboards out, used by management in front of clients." },
  { yrs: '2021 — 2023', who: 'University of Missouri-Kansas City', role: 'M.S. Computer Science', text: 'Graduate assistant analysing advising data in Python, R and Tableau. Lead ambassador for international students. Two hackathon wins.' },
  { yrs: '2016 — 2021', who: 'Tata Consultancy Services', role: 'Software Engineer', text: 'Five years of client engineering across networking, telecom and banking: Python applications and data pipelines, test automation, and transaction front ends.' },
  { yrs: '2012 — 2016', who: 'BV Raju Institute of Technology', role: 'B.Tech, Computer Science and Engineering', text: '' },
];

export const LEGAL = [
  'This is a personal website. Everything on it is my own description of my own work and my own views. It does not represent VINCUE or any other employer, past or present, and it is not affiliated with, sponsored by or endorsed by any company named here.',
  'Figures describe outcomes of work I contributed to as part of a team. They are approximate, they are not official company statements, and they are not a promise of future results.',
  'The console at the top of the page is a demonstration. Every vehicle, price and chart in it is invented in your browser. It shows no real vehicles, prices, customers, company data or product.',
  'Company and product names are trademarks of their respective owners and are used only to describe my experience.',
  'This site sets no cookies and runs no analytics or tracking. Typefaces are Bricolage Grotesque and IBM Plex Mono, used under the SIL Open Font License.',
];
