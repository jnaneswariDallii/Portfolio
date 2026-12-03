// import trainingHall from '../assets/about-teaching.webp';
// import trainingSession from '../assets/training-session.webp';
// import trainingMemento from '../assets/training-memento.webp';

/**
 * Professional timeline, newest first.
 * type: 'development' | 'teaching' — shown as separate tracks so
 * recruiters can tell building work from training work at a glance.
 * Replace every entry with your real history.
 */
export const experience = [
  {
    type: 'development',
    role: 'React / MERN Developer',
    company: 'Paritech Software Solutions',
    period: 'Present · 4+ years',
    location: 'Currently working here',
    summary: 'Building and maintaining React and MERN-stack applications for production use.',
    points: [
      'Developed reusable React components used across multiple product screens',
      'Integrated REST APIs and handled loading, empty and error states consistently',
      'Built full-stack features with Node.js, Express and MongoDB',
      'Use AI tools such as ChatGPT and Claude to speed up debugging, reviews and documentation',
    ],
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS'],
  },
  {
    type: 'teaching',
    role: 'React / MERN Technical Trainer',
    company: 'Paritech Software Solutions',
    period: 'Present',
    location: '',
    summary: 'Teach React and full-stack JavaScript to developers and students.',
    points: [
      'Designed hands-on curriculum covering React, Node.js, Express and MongoDB',
      'Mentored learners through capstone projects from idea to deployment',
      'Reviewed code and taught Git-based collaboration workflows',
    ],
    tech: ['React', 'Node.js', 'Express', 'MongoDB'],
  },
];

/**
 * Corporate training block shown under the timeline.
 * Add institutions and photos here; photos live in src/assets.
 */
export const training = {
  summary:
    'Corporate training programmes in React and the MERN stack, delivered on university campuses — hands-on, project-first and built around real code.',
  topics: ['React.js', 'JavaScript', 'Node.js', 'Express.js', 'MongoDB', 'Git & GitHub', 'AI tools for developers'],
  institutions: [
    { name: 'Anurag University', place: 'Hyderabad' },
    { name: 'Chalapathi University', place: 'Guntur' },
  ],
//   photos: [
//     { src: trainingHall, alt: 'Jayaprakash leading a coding session in front of a full lecture hall', caption: 'Live coding, full lecture hall' },
//     { src: trainingSession, alt: 'Jayaprakash explaining a concept at the lectern with a laptop', caption: 'Explaining concepts at the lectern' },
//     { src: trainingMemento, alt: 'Jayaprakash receiving a memento from a faculty member after a training programme', caption: 'Felicitated after a programme' },
//   ],
};

export const processSteps = [
  { n: '01', title: 'Understand requirements', text: 'Clarify the users, the goal and the constraints. Agree on what “done” looks like before writing code.' },
  { n: '02', title: 'Plan the architecture', text: 'Map routes, data flow and state ownership. Decide what is shared, what is local and what loads lazily.' },
  { n: '03', title: 'Design the interface', text: 'Establish tokens, type scale and layout, then design key screens and every state — empty, loading and error.' },
  { n: '04', title: 'Build reusable components', text: 'Compose small, typed-by-convention components with clear props, so features assemble rather than sprawl.' },
  { n: '05', title: 'Test responsiveness & function', text: 'Check every breakpoint, keyboard path and edge case on real devices, not just a resized browser.' },
  { n: '06', title: 'Optimise & deploy', text: 'Audit bundle size and Core Web Vitals, then ship through a repeatable build and deploy pipeline.' },
];