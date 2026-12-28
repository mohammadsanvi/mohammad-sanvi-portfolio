const asset = (file) => `${import.meta.env.BASE_URL}${file}`;

export const profile = {
  name: 'Mohammad Sanvi',
  firstName: 'Sanvi',
  role: 'Junior MERN stack developer',
  focus: 'Frontend',
  tagline: 'I build seamless and engaging digital experiences.',
  email: 'mohammadsanvi.dev@gmail.com',
  phone: '+880 17 4702 1220',
  phoneHref: 'tel:+8801747021220',
  whatsapp: 'https://wa.me/8801747021220',
  resume: asset('resume.pdf'),
  photo: asset('images/profile.jpg'),
  socials: {
    github: 'https://github.com/mohammadsanvi',
    linkedin: 'https://linkedin.com/in/mohammadsanvi0',
    facebook: 'https://facebook.com/mohammadsanvi0',
  },
};

export const navItems = [
  { label: 'Home', to: '/', end: true },
  { label: 'Work', to: '/work' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export const projects = [
  {
    slug: 'eventvista',
    index: '01',
    title: 'EventVista',
    category: 'Event booking platform',
    summary:
      'A local event platform where people can discover, filter, book and review upcoming events.',
    stack: ['React', 'Tailwind CSS', 'Firebase', 'Express', 'MongoDB'],
    challenges:
      'Secure authentication, complex booking logic and dynamic event filtering.',
    nextSteps:
      'User messaging, real-time notifications and an admin analytics dashboard.',
    liveUrl: 'https://event-vista-431a6.web.app/',
    codeUrl: 'https://github.com/mohammadsanvi/eventvista-client',
    browserUrl: 'event-vista-431a6.web.app',
    image: asset('images/eventvista.png'),
    imageAlt:
      'EventVista event listing page with upcoming events shown in a card grid',
    accent: 'coral',
  },
  {
    slug: 'roomsynest',
    index: '02',
    title: 'RoomsyNest',
    category: 'Roommate finder',
    summary:
      'A roommate finder where users add, view and manage listings, with search filters for location and preferences.',
    stack: ['React', 'Node.js', 'MongoDB', 'Tailwind CSS'],
    challenges: 'Keeping roommate listings in sync in real time.',
    nextSteps:
      'Maps, chat between users, stronger verification and better dashboard analytics.',
    liveUrl: 'https://roomsy-nest.web.app',
    codeUrl: 'https://github.com/mohammadsanvi/roomsy-nest-client-site',
    browserUrl: 'roomsy-nest.web.app',
    image: asset('images/roomsynest.png'),
    imageAlt:
      'RoomsyNest dashboard with a sidebar, listing totals and user statistics',
    accent: 'cobalt',
  },
  {
    slug: 'wandernest',
    index: '03',
    title: 'WanderNest',
    category: 'Tour booking site',
    summary:
      'A tour booking site to add, explore and remove tour packages, with guide information and secure booking.',
    stack: ['React', 'Express', 'MongoDB', 'Tailwind CSS'],
    challenges:
      'Dynamic tour data, secure photo uploads and role-based admin controls.',
    nextSteps: 'Multi-step booking form, payments and customer feedback.',
    liveUrl: 'https://wandernest-63f5d.web.app',
    codeUrl: 'https://github.com/mohammadsanvi/wander-nest-client',
    browserUrl: 'wandernest-63f5d.web.app',
    image: asset('images/wandernest.png'),
    imageAlt:
      'WanderNest tour packages page with a search bar and travel package cards',
    accent: 'sun',
  },
];

export const skillGroups = [
  {
    id: 'frontend',
    title: 'Frontend',
    icon: 'layout',
    accent: 'cobalt',
    countLabel: 'Interfaces',
    blurb: 'Interfaces that feel fast, clear and effortless to use.',
    layout: 'wrap',
    skills: [
      { name: 'HTML5', icon: 'html5', color: '#e34f26' },
      { name: 'CSS3', icon: 'css3', color: '#2f7bd8' },
      { name: 'JavaScript', icon: 'javascript', color: '#d4a000' },
      { name: 'React', icon: 'react', color: '#0a9fbf' },
      { name: 'Tailwind CSS', icon: 'tailwind', color: '#0ea5e9' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend & data',
    icon: 'server',
    accent: 'coral',
    countLabel: 'Logic & storage',
    blurb: 'APIs and data that keep every interaction reliable.',
    layout: 'wrap',
    skills: [
      { name: 'Node.js', icon: 'node', color: '#4a9b2f' },
      { name: 'Express', icon: 'express', color: '#6b7190' },
      { name: 'MongoDB', icon: 'mongodb', color: '#12a36b' },
      { name: 'Firebase', icon: 'firebase', color: '#f59f00' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    icon: 'wrench',
    accent: 'sun',
    countLabel: 'Everyday kit',
    blurb: 'A simple workflow that keeps work clean and shipped.',
    layout: 'stack',
    skills: [
      { name: 'Git', icon: 'git', color: '#f05033' },
      { name: 'npm', icon: 'npm', color: '#cb3837' },
    ],
  },
];

export const aboutPillars = [
  {
    id: 'started',
    index: '01',
    title: 'How I started',
    icon: 'sparkles',
    accent: 'cobalt',
    text: 'Curiosity and passion got me into programming. Today I work across the full stack, with a focus on frontend experiences.',
  },
  {
    id: 'enjoy',
    index: '02',
    title: 'What I enjoy',
    icon: 'heart',
    accent: 'coral',
    text: 'Crafting scalable, maintainable and good-looking web apps, and bringing ideas to life.',
  },
  {
    id: 'away',
    index: '03',
    title: 'Away from the keyboard',
    icon: 'palette',
    accent: 'sun',
    text: 'I love sports and painting. Both bring creativity and balance to my life.',
  },
  {
    id: 'work',
    index: '04',
    title: 'How I work',
    icon: 'users',
    accent: 'mint',
    text: 'I am a dedicated learner and a team player, always looking to grow.',
  },
];

export const marqueeItems = [
  'React',
  'Node.js',
  'Express',
  'MongoDB',
  'Tailwind CSS',
  'JavaScript',
  'Firebase',
  'HTML5',
  'CSS3',
  'Git',
  'npm',
];
