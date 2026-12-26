export const siteConfig = {
  name: 'ARCO',
  projectTitle: 'The Arco Compiler Project',
  fullName: 'Agentic Rigorous Compiler Optimizations',
  pluverseUrl: 'https://github.com/uw-pluverse',
  url: 'https://arco-compilers.github.io',
  githubOrg: 'https://github.com/arco-compilers',
  email: 'cnsun@uwaterloo.ca',
  description:
    'The Arco Compiler Project (Agentic Rigorous Compiler Optimizations) — an open-source compiler project uniting LLM agents, formal verification, compiler testing, and program reduction to build faster, more reliable compilers.',
  goatCounterUrl: 'https://arco-compilers.goatcounter.com/count',
  nav: [
    { label: 'Tools', href: '/tools/' },
    { label: 'Publications', href: '/publications/' },
    { label: 'People', href: '/people/' },
    { label: 'Get Involved', href: '/get-involved/' },
  ],
} as const;
