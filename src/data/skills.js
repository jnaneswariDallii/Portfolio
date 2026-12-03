/**
 * Skills grouped by category. `note` is one honest line on how you use it —
 * this replaces meaningless percentage bars.
 */
export const skillGroups = [
  {
    id: 'frontend',
    label: 'Frontend',
    index: '01',
    summary: 'The core of what I do every day.',
    skills: [
      { name: 'React.js', note: 'Hooks, context, component architecture, code-splitting' },
      { name: 'JavaScript', note: 'ES2020+, async patterns, DOM & browser APIs' },
      { name: 'HTML5', note: 'Semantic markup, forms, accessibility' },
      { name: 'CSS3', note: 'Grid, flexbox, custom properties, animation' },
    ],
  },
  {
    id: 'styling',
    label: 'Styling',
    index: '02',
    summary: 'Design systems that stay consistent at scale.',
    skills: [
      { name: 'Tailwind CSS', note: 'Utility-first systems & custom themes' },
      { name: 'Bootstrap', note: 'Rapid layouts, grid, component theming' },
      { name: 'Responsive design', note: 'Mobile-first, fluid type & spacing' },
    ],
  },
  {
    id: 'backend',
    label: 'Backend',
    index: '03',
    summary: 'Enough server to ship complete features.',
    skills: [
      { name: 'Node.js', note: 'REST services, file & stream handling' },
      { name: 'Express.js', note: 'Routing, middleware, auth flows' },
    ],
  },
  {
    id: 'database',
    label: 'Database',
    index: '04',
    summary: 'Modelling data the UI actually needs.',
    skills: [{ name: 'MongoDB', note: 'Schema design with Mongoose, aggregation' }],
  },
  {
    id: 'tools',
    label: 'Tools',
    index: '05',
    summary: 'The workflow around the code.',
    skills: [
      { name: 'Git', note: 'Branching, rebasing, clean history' },
      { name: 'GitHub', note: 'PR reviews, Actions, Pages' },
      { name: 'npm', note: 'Package management & scripts' },
      { name: 'Postman', note: 'API testing & collections' },
    ],
  },
  {
    id: 'ai',
    label: 'AI Tools',
    index: '06',
    summary: 'AI assistants built into how I code and teach.',
    skills: [
      { name: 'ChatGPT', note: 'Prompting, debugging help, explaining concepts' },
      { name: 'Claude', note: 'Code review, refactoring, documentation drafts' },
      { name: 'Claude Code', note: 'Agentic coding in the terminal & editor' },
    ],
  },
];