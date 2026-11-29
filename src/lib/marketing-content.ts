/* ===== VEYRA Marketing Content — centralized copy ===== */

export const NAV = {
  product: [
    { href: '/features', label: 'Features' },
    { href: '/how-it-works', label: 'How it works' },
    { href: '/live-copilot', label: 'Live Copilot' },
    { href: '/pricing', label: 'Pricing' },
    { href: '/download', label: 'Download' },
  ],
  resources: [
    { href: '/faq', label: 'FAQ' },
    { href: '/about', label: 'About VEYRA' },
    { href: '/contact', label: 'Contact and support' },
  ],
  auth: [
    { href: '/login', label: 'Sign in' },
    { href: '/register', label: 'Get VEYRA' },
  ],
  account: [
    { href: '/dashboard', label: 'Dashboard' },
    { href: '/dashboard/settings', label: 'Settings' },
  ],
};

export const HOME = {
  notice: 'Desktop interview copilot · Capture under your control',
  heading: 'Prepare with your own context. Get optional guidance when it counts.',
  lead:
    'VEYRA is a privacy-first AI interview copilot. It uses the experience and role context you choose — your CV, your notes, your target role — and can surface optional, labelled suggestions during a supported capture session in VEYRA Desktop. Nothing is captured unless you start it. Nothing is presented as your experience until you confirm it.',
  primaryCta: { href: '/download', label: 'Download VEYRA', icon: true },
  secondaryCta: { href: '/how-it-works', label: 'See how it works' },
  evidenceLabel: 'You control capture · Evidence stays labelled · Setup is shown in Desktop',
  evidenceFinePrint:
    'Desktop capabilities, permissions, and processing options vary by release and configuration.',
};

export const HOW_WORKS_STEPS = [
  {
    num: '01',
    title: 'Set up your profile and context',
    body:
      'Add your CV, notes, and target role. This is the candidate-provided context VEYRA uses to tailor its suggestions. You choose what to include.',
  },
  {
    num: '02',
    title: 'Choose your processing option',
    body:
      'VEYRA can run through a VEYRA-hosted service, your own provider key, or local models — depending on your release, account, and device. VEYRA Desktop shows what is configured for you.',
  },
  {
    num: '03',
    title: 'Start a supported session',
    body:
      'Open VEYRA Desktop and start a capture session only when you are ready. Microphone and screen capture are off by default. You see the status while a session is active.',
  },
  {
    num: '04',
    title: 'Review labelled suggestions',
    body:
      'VEYRA surfaces optional, clearly labelled suggestions during the session. An AI suggestion is never presented as your experience until you confirm it.',
  },
];

export const FEATURES = {
  intro:
    'VEYRA is built around one principle: you own your interview context. Every feature below is either available in VEYRA Desktop today or is a planned capability clearly marked as coming.',
  categories: [
    {
      id: 'live-assistance',
      title: 'Live interview assistance',
      items: [
        {
          title: 'Optional, labelled suggestions',
          body: 'During a supported capture session, VEYRA can surface AI-generated suggestions that are clearly marked as suggestions — never as your confirmed experience.',
          status: 'available',
        },
        {
          title: 'Capture status visible',
          body: 'While a session is active, you see that capture is running. Pause or stop controls belong to the Desktop session you control.',
          status: 'available',
        },
        {
          title: 'Manual question path',
          body: 'When capture is not used, a manual question path is available so you can still work with VEYRA\u2019s suggestions.',
          status: 'available',
        },
      ],
    },
    {
      id: 'preparation',
      title: 'Interview preparation',
      items: [
        {
          title: 'Candidate-provided context',
          body: 'Your CV, notes, and target role form the context VEYRA uses. You choose what to include and can review it before a session.',
          status: 'available',
        },
        {
          title: 'STAR story practice',
          body: 'Prepare situation, task, action, and response stories with your own context, then reflect on how VEYRA would frame them.',
          status: 'available',
        },
        {
          title: 'Provider choice',
          body: 'VEYRA Desktop shows the processing options configured for your setup — VEYRA-hosted service, your own provider key, or local models — subject to release and device.',
          status: 'available',
        },
      ],
    },
    {
      id: 'privacy',
      title: 'Privacy-conscious design',
      items: [
        {
          title: 'Capture under your control',
          body: 'Microphone and screen capture are off by default. Nothing is captured unless you start a session in VEYRA Desktop.',
          status: 'available',
        },
        {
          title: 'Verified vs suggested',
          body: 'VEYRA distinguishes candidate-provided context from AI-generated suggestions, so an unverified idea is not presented as your experience.',
          status: 'available',
        },
        {
          title: 'Your provider, your data',
          body: 'Bring-your-own-key options depend on the providers supported by your Desktop version and configuration. Local model use depends on installed runtimes and compatible hardware.',
          status: 'available',
        },
      ],
    },
  ],
};

export const USE_CASES = {
  intro:
    'VEYRA supports candidates across professional conversations where preparation and context matter. The categories below describe intended use; actual capabilities depend on your Desktop release, account, and device configuration.',
  cases: [
    {
      title: 'Software engineering interviews',
      body: 'Technical conversations about systems, design, and code. VEYRA can surface suggestions framed around your own project context.',
    },
    {
      title: 'Frontend, backend, and full-stack interviews',
      body: 'Role-specific preparation using the context and role you set in your profile.',
    },
    {
      title: 'Data and analytics interviews',
      body: 'Questions about metrics, pipelines, and interpretation, supported by your candidate-provided context.',
    },
    {
      title: 'System design interviews',
      body: 'Architecture conversations where your prior experience and chosen context help shape responses.',
    },
    {
      title: 'General professional interviews',
      body: 'Behavioural and communication-focused conversations across industries, using your own STAR stories and notes.',
    },
    {
      title: 'Other knowledge-based assessments',
      body: 'Screening conversations and technical screens where labelled, optional suggestions can help you reflect before you respond.',
    },
  ],
};

export const PRICING_INTRO =
  'VEYRA pricing is set by your account, release, and region. The plans below show the shape of the offering. Actual prices, billing intervals, and entitlements are shown in your VEYRA Desktop account and on the Veyra Platform.';

export const PRICING_PLANS = [
  {
    name: 'VEYRA Free',
    interval: 'monthly',
    price: null,
    priceLabel: 'Free',
    description: 'Prepare and practise with your own context. Optional capture sessions subject to Desktop release and device.',
    features: ['Candidate-provided context', 'STAR story practice', 'Manual question path', 'Capture status visibility'],
    cta: 'Download VEYRA',
    ctaHref: '/download',
  },
  {
    name: 'VEYRA Pro',
    interval: 'monthly',
    price: null,
    priceLabel: 'Contact us',
    description: 'Optional VEYRA-hosted service or bring-your-own-key processing, where available for your account and region.',
    features: ['Everything in Free', 'Optional labelled suggestions', 'Provider choice (where supported)', 'Session history'],
    cta: 'Contact sales',
    ctaHref: '/contact',
  },
  {
    name: 'VEYRA Team',
    interval: 'monthly',
    price: null,
    priceLabel: 'Contact us',
    description: 'Shared context and administration for teams preparing candidates, subject to release and seat configuration.',
    features: ['Everything in Pro', 'Team context management', 'Seat administration', 'Priority support'],
    cta: 'Contact sales',
    ctaHref: '/contact',
  },
];

export const FAQ = [
  {
    q: 'What is VEYRA?',
    a: 'VEYRA is a privacy-first AI interview copilot. It uses the experience and role context you choose and can surface optional, labelled suggestions during a supported capture session in VEYRA Desktop.',
  },
  {
    q: 'Is VEYRA a desktop application?',
    a: 'Yes. VEYRA runs as a Desktop application. Capture, permissions, and processing options are managed there. This website is for information, downloads, and account access.',
  },
  {
    q: 'Does VEYRA capture my microphone or screen?',
    a: 'Not unless you start a session. Microphone and screen capture are off by default, and you see the capture status while a session is active.',
  },
  {
    q: 'Can I use my own AI provider?',
    a: 'Bring-your-own-key options depend on the providers supported by your Desktop version and configuration. VEYRA Desktop shows what is configured for you.',
  },
  {
    q: 'Is local AI supported?',
    a: 'Local model use depends on installed runtimes, compatible hardware, and available models. VEYRA Desktop shows the options available to your setup.',
  },
  {
    q: 'How does document context work?',
    a: 'You add your CV, notes, and target role to your profile. VEYRA uses this candidate-provided context to tailor suggestions, and you can review it before a session.',
  },
  {
    q: 'Are AI suggestions shown as my experience?',
    a: 'No. VEYRA distinguishes candidate-provided context from AI-generated suggestions. An unverified idea is not presented as your experience until you confirm it.',
  },
  {
    q: 'What are the pricing arrangements?',
    a: 'Pricing depends on your account, release, and region. Actual prices and entitlements are shown in your VEYRA Desktop account and on the Veyra Platform.',
  },
  {
    q: 'Which operating systems are supported?',
    a: 'Supported operating systems depend on your Desktop release. See the Download page for available builds.',
  },
];

export const DOWNLOAD = {
  heading: 'Download VEYRA Desktop',
  lead: 'VEYRA runs as a Desktop application. Capture, permissions, and processing options are managed there.',
  intro: 'Available builds depend on your release channel and device. No installer is published on this website until it has been released through the Veyra Platform.',
  notice: 'No public installer is currently available for direct download.',
  noticeBody: 'Check your VEYRA Desktop account or contact support for release availability.',
  platforms: [
    { label: 'Windows', status: 'subject to release' },
    { label: 'macOS', status: 'subject to release' },
    { label: 'Linux', status: 'subject to release' },
  ],
};

export const PRIVACY = {
  heading: 'Privacy and security',
  lead:
    'VEYRA is built so that you control what is captured, what is sent, and what is presented as your experience.',
  points: [
    {
      title: 'Capture under your control',
      body: 'Microphone and screen capture are off by default. Nothing is captured unless you start a session in VEYRA Desktop, and you see the capture status while a session is active.',
    },
    {
      title: 'Candidate-provided vs AI-suggested',
      body: 'VEYRA distinguishes the context you provide (CV, notes, target role) from AI-generated suggestions. An unverified suggestion is not presented as your experience.',
    },
    {
      title: 'Your provider, your data',
      body: 'Processing can run through a VEYRA-hosted service, your own provider key, or local models — depending on your release, account, and device. Local model use depends on installed runtimes and compatible hardware.',
    },
    {
      title: 'No hidden capture',
      body: 'This website does not activate a microphone, capture a screen, or generate a response. All Desktop capabilities require the VEYRA Desktop application and your explicit session start.',
    },
  ],
};

export const FOOTER = {
  description: 'Privacy-first interview preparation and optional Desktop guidance, with capture under your control.',
  legal: [
    { href: '/terms', label: 'Terms of service' },
    { href: '/privacy', label: 'Privacy policy' },
  ],
  contact: { href: 'mailto:support@example.com', label: 'support@example.com' },
};
