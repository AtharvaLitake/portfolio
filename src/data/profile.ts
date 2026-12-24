// All portfolio content lives here. Edit this file to update the site;
// the components only handle layout. Text wrapped in **double asterisks**
// is rendered bold by <RichText>.

import type { Achievement, Job, Metric, SkillGroup } from '@/types/profile'

export const profile = {
  name: 'Atharva Litake',
  initials: 'AL',
  role: 'Associate Software Engineer',
  company: 'Energy Exemplar',
  headline: ['Atharva Litake.', 'Platforms, data and secure AI.'],
  summary:
    'Full-stack and AI engineer who **owns products end to end**. I built MetricOps, used by **150+ developers**, red-teamed **3 production AI products**, and won a **company-wide hackathon**.',

  /** First day of full-time work; the experience shown on the page is counted from here. */
  fullTimeStart: '2025-07-01',
  location: 'Magarpatta, Pune',
  relocation: 'open to relocation',
  openTo: ['Full-Stack Engineer', 'AI Engineer', 'Backend Engineer'],

  contact: {
    email: 'litakeatharva24@gmail.com',
    github: 'https://github.com/AtharvaLitake',
    linkedin: 'https://www.linkedin.com/in/atharva-litake',
    /** File in public/; replace it to update the downloadable resume. */
    resume: './Atharva_Litake_Resume.pdf',
  },

  education: {
    school: 'Pune Institute of Computer Technology',
    short: 'PICT',
    degree: 'B.E. in Computer Engineering',
    degreeShort: 'B.E. Computer Engineering',
    years: '2021 – 2025',
    cgpa: 9.75,
    scale: 10,
  },
  /** Degree in progress, shown above the completed one. */
  postgrad: {
    school: 'BITS Pilani',
    degree: 'M.Tech in Artificial Intelligence and Machine Learning',
    degreeShort: 'M.Tech AI & ML',
    mode: 'Work Integrated Learning Programme (WILP)',
    modeShort: 'WILP',
    years: '2026 – 2028',
  },

  projects: {
    metricOps: {
      kind: 'Engineering productivity platform',
      title: 'MetricOps',
      metric: { value: 150, suffix: '+', label: 'developers use it' } as Metric,
      description:
        'Owned end to end, from architecture to production: data pipelines and real-time dashboards over PRs, work items and AI usage.',
      stack: ['Vue.js', 'FastAPI', 'PostgreSQL', 'Azure Key Vault'],
      // Illustrative bar heights (%), not real data.
      chart: [38, 52, 44, 61, 57, 70, 66, 78, 74, 88, 84, 96],
      legend: ['PRs', 'Work items', 'AI usage'],
    },
    ee360: {
      kind: 'Salesforce-integrated sales intelligence',
      title: 'EE360',
      description: 'Real-time revenue and pipeline visibility for CSMs, Sales and the C-suite.',
      metric: { value: 9, label: 'regions tracked' } as Metric,
      // Illustrative bar widths (%), one per region.
      regions: [82, 64, 71, 48, 90, 57, 39, 68, 52],
    },
    workflow: {
      kind: 'Workflow automation',
      title: 'Sprint & release flows',
      metric: { value: 85, suffix: '%', label: 'work-item hygiene' } as Metric,
    },
    redTeam: {
      kind: 'AI security red teaming',
      metric: { value: 20, suffix: '+' } as Metric,
      description: 'vulnerabilities found and fixed across 3 production AI products.',
      attacks: ['Prompt injection', 'Jailbreaks', 'Data exfiltration', 'Agent abuse'],
    },
    techfiesta: {
      kind: 'Hackathon portal',
      title: 'Techfiesta',
      metric: { value: 17800, suffix: '+' } as Metric,
      note: 'students, 150+ teams, 21+ countries, in 10 days',
      stack: ['React', 'Node.js', 'Express.js', 'MongoDB'],
    },
  },

  jobs: [
    {
      title: 'Associate Software Engineer',
      company: 'Energy Exemplar',
      type: 'full-time',
      start: '2025-07',
      bullets: [
        'Owned **MetricOps** end to end (Vue.js, FastAPI, PostgreSQL); used by **150+ developers**.',
        'Built **EE360** FastAPI APIs and a Vue.js UI on the Salesforce API, tracking revenue across **9 regions**.',
        'Red-teamed **3 production AI products**; found **20+ vulnerabilities** and built automated attack suites for regression testing.',
        'Automated sprint and release workflows with **n8n and Azure DevOps**, reaching **85% work-item hygiene**.',
      ],
    },
    {
      title: 'Software Engineering Intern',
      company: 'Energy Exemplar',
      type: 'internship',
      start: '2025-01',
      end: '2025-07',
      badge: 'Converted to full-time',
      bullets: [
        'Built admin dashboards and core modules, including **Plotly** visualisations for credit-consumption tracking.',
        'Built a centralised **Storybook design system** of reusable UI components, cutting duplicated UI code across applications.',
        'Led the migration of **80% of HTTP clients and services** from the Core to the Platform repository, improving modularity.',
      ],
    },
    {
      title: 'Software Development Intern',
      company: 'NICE',
      type: 'internship',
      start: '2024-01',
      end: '2024-07',
      bullets: [
        'Built an **LLM-powered conversational app** that automates log troubleshooting and analysis, using a LangChain ReAct agent with **RAG over a vector database**.',
        'Designed its Copilot-style chat interface in **React and Tailwind CSS**.',
      ],
    },
  ] as Job[],

  skills: [
    { name: 'Languages', icon: 'code', items: ['Python', 'C#', 'TypeScript', 'JavaScript', 'SQL'] },
    {
      name: 'Backend & data',
      icon: 'db',
      items: ['FastAPI', '.NET Core', 'REST APIs', 'PostgreSQL', 'Node.js', 'Express.js', 'MongoDB', 'Salesforce API'],
    },
    { name: 'Frontend', icon: 'ui', items: ['Vue.js', 'React', 'Tailwind CSS', 'Storybook', 'Plotly'] },
    { name: 'AI & security', icon: 'shield', items: ['LLMs', 'LangChain', 'LangGraph', 'RAG', 'AI agents', 'LLM red teaming'] },
    { name: 'DevOps & tools', icon: 'flow', items: ['Azure DevOps', 'Docker', 'Kubernetes', 'n8n'] },
  ] as SkillGroup[],

  achievements: [
    {
      icon: 'trophy',
      title: '1st place, VibeCode Hackathon',
      detail: 'Company-wide at Energy Exemplar, for building a production-grade app.',
    },
    { icon: 'star', title: 'College & department topper', detail: 'Four consecutive years at PICT.' },
    { icon: 'people', title: 'President, PICT Student Council', detail: 'Academic year 2024–2025.' },
  ] as Achievement[],
}
