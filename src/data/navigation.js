export const primaryNav = [
  { label: 'About', to: '/about' },
  { label: 'Projects', to: '/projects', children: [
    { label: 'Ongoing Projects', to: '/projects?status=ongoing' },
    { label: 'Completed Projects', to: '/projects?status=completed' },
    { label: 'Upcoming Projects', to: '/projects?status=upcoming' },
    { label: 'RERA Registered', to: '/rera-projects' },
  ] },
  { label: 'Facts & Figures', to: '/facts-figures' },
  { label: 'Awards', to: '/awards' },
  { label: 'Loan Calculator', to: '/home-loan-calculator' },
  { label: 'Articles', to: '/articles' },
  { label: 'Contact', to: '/contact' },
];
export const footerExplore = [
  { label: 'Home', to: '/' }, { label: 'About Us', to: '/about' }, { label: 'Services', to: '/services' },
  { label: 'Projects', to: '/projects' }, { label: 'Brochures', to: '/portfolio' }, { label: 'Contact Us', to: '/contact' },
];
export const footerInsights = [
  { label: 'Facts & Figures', to: '/facts-figures' }, { label: 'Awards & Certifications', to: '/awards' },
  { label: 'RERA Registered Projects', to: '/rera-projects' }, { label: 'Home Loan Calculator', to: '/home-loan-calculator' },
  { label: 'Articles & PR', to: '/articles' },
];
