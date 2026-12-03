/**
 * Your projects. Replace the descriptions with what YOU actually built.
 *
 * image:  put screenshots in /public/projects/ and reference them as
 *         '/projects/shop.webp' (16:10 ratio looks best). Leave '' to use
 *         the built-in abstract cover.
 * github / live: leave '' to hide that button — no dead links.
 * category: used by the filter bar.
 */
export const projects = [
  {
    id: 'commerce',
    title: 'Storefront — E-commerce Platform',
    category: 'Full stack',
    year: '',
    overview:
      'A full shopping experience: product catalogue, cart, checkout flow and an admin area for managing inventory.',
    problem:
      'Small sellers needed a storefront that loads fast on mobile and lets them manage stock without a developer.',
    solution:
      'A React SPA with a Node/Express API and MongoDB, with route-level code splitting, persistent cart state and a role-protected admin dashboard.',
    role: 'Sole developer — design, frontend, API and deployment.',
    contributions: [
      'Built a reusable product-card and filter component system',
      'Implemented cart state with context + localStorage persistence',
      'Designed REST endpoints and MongoDB schemas for products and orders',
    ],
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS'],
    image: '',
    github: '',
    live: '',
    accent: 'teal',
  },
  {
    id: 'plots',
    title: 'PlotGrid — Real Estate Plot Management',
    category: 'Full stack',
    year: '',
    overview:
      'A management tool for construction and real-estate teams to track plots, availability and buyer status across a layout.',
    problem:
      'Plot availability was tracked in spreadsheets, causing double bookings and slow answers for buyers.',
    solution:
      'An interactive plot map with live status, search by size and facing, and a booking workflow backed by an Express API.',
    role: 'Frontend lead and API integration.',
    contributions: [
      'Built an interactive, colour-coded plot layout view',
      'Added status workflow: available → on hold → booked',
      'Created filterable tables with export for the sales team',
    ],
    tech: ['React', 'Express', 'MongoDB', 'Bootstrap'],
    image: '',
    github: '',
    live: '',
    accent: 'gold',
  },
  {
    id: 'finder',
    title: 'Finder — Interactive Search & Filtering',
    category: 'Frontend',
    year: '',
    overview:
      'A fast, client-side search interface with combinable filters, debounced input and URL-synced state.',
    problem:
      'Large lists become unusable when filters reset on refresh or results lag behind typing.',
    solution:
      'Memoised filtering, debounced search and query-string state so every result view is shareable and survives reloads.',
    role: 'Sole developer.',
    contributions: [
      'Wrote a custom useDebounce and useQueryState hook',
      'Kept filtering under one frame for thousands of items with useMemo',
      'Full keyboard support and screen-reader result announcements',
    ],
    tech: ['React', 'JavaScript', 'CSS3'],
    image: '',
    github: '',
    live: '',
    accent: 'teal',
  },
];