// Verified against the existing site (legacy/about.html, legacy/contact.html, legacy/services.html).
export const company = {
  name: 'The Avenue Builders & Developers',
  shortName: 'The Avenue',
  tagline: 'Shaping architectural landmarks in Nashik',
  established: 2019,
  address: 'Shop No 1, The Avenue, Chowk No 1, Behind Prakash Petrol Pump, Govind Nagar, Nashik, Maharashtra 422009',
  phones: ['+91 9373632323', '+91 7277995566'],
  email: 'theavenuensk@gmail.com',
  hours: 'Monday to Sunday: 9:30 AM to 7:00 PM',
  logoLight: '/assets/The-Avenue-Builders-Developers-white-1024x425.png',
  social: { facebook: 'https://www.facebook.com/premium.business.spaces' },
  directors: [
    { name: 'Mr. Mukund R. Sabu', role: 'Director', qualification: 'MBA in Marketing', image: '/assets/director-mukund-sabu.jpg',
      points: ['16+ years of experience in Real Estate.', 'Leads Sales and Execution Department.', 'Ensures high-quality client service.', 'Focus on timely work delivery and on-budget projects.'] },
    { name: 'Mr. Nayan S. Bhandari', role: 'Director', qualification: 'MBA in Finance', image: '/assets/director-nayan-bhandari.jpg',
      points: ['Over 23 years of experience in finance and accounting.', 'Key roles include financial planning, budgeting and strategic analysis.', 'Empanelled in various banks as a Financial advisor.'] },
  ],
  principles: [
    { title: 'Mission', text: 'We strive to build not just homes, but communities that celebrate life, diversity and the pursuit of happiness.' },
    { title: 'Vision', text: 'Empowering lives by crafting spaces that inspire, innovate and ignite possibilities, where every individual can thrive and feel at home.' },
    { title: 'Our Value', text: 'We deliver beyond residential properties. We deliver to our customers the joy of living, the serenity of space, and the place to interact with their family.' },
  ],
  services: [
    { title: 'Residential Property Development', image: '/assets/hero-residential-nx.jpg', text: 'From thoughtfully planned 2 & 3 BHK residences to expansive 4 BHK penthouses, our homes are engineered for natural ventilation, ample daylight and tranquil living.', points: ['Four-tier lifestyle design across living, recreation, community and sky terrace realms', 'Resort-style amenities including swimming pools, clubhouses and landscaped greens', 'Designer fittings, video door phones and round-the-clock gated security'] },
    { title: 'Commercial & Retail Spaces', image: '/assets/hero-avenue-flora.jpg', text: 'High-visibility addresses with contemporary facades, high floor-to-ceiling heights and dedicated multi-tier parking.', points: ['Ground floor double-height retail showrooms with commanding road frontages', 'Grade A corporate office suites with pantry and elevator integration', 'Strategic high-footfall locations in Govind Nagar commercial zones'] },
    { title: 'Property Trading & Land Advisory', image: '/assets/Granduar.jpg', text: 'A trusted property trading house since 2019, guiding investors, businesses and landowners through acquisitions across the Nashik micro-market.', points: ['Land due diligence, zoning checks and title verification', 'High-return property investment portfolio structuring', "Insights into Nashik's evolving municipal and development corridors"] },
    { title: 'Construction Management', image: '/assets/hero-avenue-aura.jpg', text: 'Every Avenue development follows stringent civil engineering standards with a commitment to punctual delivery.', points: ['Seismic-resistant RCC frames and lab-tested concrete mixtures', 'Generator backup for elevators, water pumping and community utilities', 'Rainwater harvesting and eco-conscious architectural layouts'] },
  ],
};

// Figures exactly as stated on the existing About page. Each `source` says where it comes from.
// "10+ years" is the site's "more than a decade's combined experience" (the company itself was established in 2019).
export const facts = [
  { key: 'area', value: 1.2, decimals: 1, suffix: 'M+', label: 'Sq. Ft. Delivered', source: 'About page: "delivered more than 1.2 Million Sq. Ft till date"' },
  { key: 'projects', value: 15, suffix: '+', label: 'Landmark Projects', source: 'About page' },
  { key: 'families', value: 500, suffix: '+', label: 'Happy Families', source: 'About page' },
  { key: 'experience', value: 10, suffix: '+', label: 'Years of Combined Experience', source: 'About page: "more than a decade’s combined experience"' },
];
