/**
 * ─────────────────────────────────────────────────────────────
 *  PERSONAL DETAILS — edit this file first.
 *  Anything left as an empty string or null is hidden on the
 *  page instead of showing a placeholder or a dead link.
 * ─────────────────────────────────────────────────────────────
 */
export const site = {
  name: 'Jnaneswari',
  monogram: 'J',
  // Hero photo: a background-free cutout in public/ (e.g. 'portrait.webp'). Leave '' to show the monogram.
  portrait: 'portrait.webp',
  // true for a full photo with its background (shown as a framed card); false for a cutout.
  portraitFramed: true,
  // role: 'Python Full Stack Developer',
  // company: 'Paritech Software Solutions',
  location: 'Hyderabad, India',

  // Hero
  headline: ['Python Full Stack Developer.'],
  intro:
    'Passionate about building responsive web applications using Python,Django,React and MySQL.',

  availability: {
    open: true,
    label: 'Available for frontend roles & corporate training',
  },

  // Put your PDF at public/resume.pdf (or change the path). Set to '' to hide the button.
  resumeUrl: 'resume.pdf',

  email: 'korlakuntajp1403@gmail.com',
  social: {
    github: '', // add your profile URL, e.g. 'https://github.com/username'
    linkedin: 'https://www.linkedin.com/in/korlakunta-jayaprakash-6a1111269',
    instagram: 'https://www.instagram.com/ammaa_nana/',
    twitter: '', // optional
  },

  // About
  about: {
    summary: [
      'I am a frontend engineer focused on React and the MERN stack. I care about the parts of a product people actually touch: how quickly it loads, how clearly it reads, and how it behaves on a small phone on a slow network.',
      'I currently work at Paritech Software Solutions, with 4+ years of experience as a React / MERN developer and technical trainer. I also deliver corporate training at institutions such as Anurag University, Hyderabad and Chalapathi University, Guntur — which has made me unusually deliberate about writing code other people can read, extend and trust.',
    ],
    philosophy: [
      { title: 'Structure before style', text: 'Components, data flow and state are planned first, so visual polish sits on something that will not need rewriting.' },
      { title: 'Performance is a feature', text: 'Every dependency, image and animation has to justify its weight on a mid-range mobile device.' },
      { title: 'Accessible by default', text: 'Semantic HTML, visible focus, keyboard support and real contrast — built in from the first commit, not audited in at the end.' },
    ],
    goals:
      'Looking to join a product team where I can own frontend architecture and keep raising the bar on UI quality.',
  },

  /**
   * Only add numbers you can back up in an interview.
   * Set value to null to hide a stat. If all are null the row is hidden.
   */
  stats: [
    { label: 'Years of experience', value: '4+' },
    { label: 'Projects shipped', value: null },
    { label: 'Developers trained', value: null },
  ],

  /**
   * Contact form. Create a free form at https://formspree.io and put its
   * endpoint in a .env file:  VITE_FORM_ENDPOINT=https://formspree.io/f/xxxxxx
   * Without it, the form opens the visitor's email app instead — it never
   * pretends to have sent anything.
   */
  formEndpoint: import.meta.env.VITE_FORM_ENDPOINT || '',
};