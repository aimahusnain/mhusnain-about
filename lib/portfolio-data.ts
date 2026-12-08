import {
  Briefcase,
  CodeXml,
  Gamepad2,
  Globe,
  LayoutDashboard,
  Laptop,
  type LucideIcon,
  Mail,
  MapPin,
  Plug,
  Smartphone,
  Workflow,
} from 'lucide-react'

export const contactEmailHref = 'mailto:aimahusnain@gmail.com'
export const githubProfileUrl = 'https://github.com/aimahusnain'

export type ContactItem = {
  label: string
  href?: string
  external?: boolean
  icon: LucideIcon
}

export const contactItems: ContactItem[] = [
  { label: 'Rawalpindi, Pakistan', icon: MapPin },
  { label: 'aimahusnain@gmail.com', href: contactEmailHref, icon: Mail },
  // { label: 'devkins.dev', href: 'https://devkins.dev', external: true, icon: Globe },
  { label: 'github.com/aimahusnain', href: githubProfileUrl, external: true, icon: CodeXml },
  {
    label: 'linkedin.com/in/muhammad-husnain-928507248',
    href: 'https://linkedin.com/in/muhammad-husnain-928507248',
    external: true,
    icon: Briefcase,
  },
]

export type Stat = {
  value: string
  label: string
}

export const stats: Stat[] = [
  { value: '3', label: 'Years of experience' },
  { value: '100+', label: 'Projects completed' },
]

export const prototypePoints: string[] = [
  'See your idea come to life',
  'No risk. No commitment',
  '100% satisfaction first',
]

export type TechItem = {
  name: string
  icon: string
}

export type TechGroup = {
  title: string
  items: TechItem[]
}

export const techGroups: TechGroup[] = [
  {
    title: 'Web development',
    items: [
    { name: 'Next.js', icon: '/logos/next-js.svg' },
    { name: 'React', icon: '/logos/react.svg' },
    { name: 'TypeScript', icon: '/logos/typescript.svg' },
    { name: 'Tailwind CSS', icon: '/logos/tailwind-css.svg' },
    { name: 'Node.js', icon: '/logos/node-js.svg' },
    ],
  },
  {
    title: 'Mobile development',
    items: [
    { name: 'React Native', icon: '/logos/react-native.svg' },
    { name: 'Expo', icon: '/logos/expo.svg' },
    { name: 'Firebase', icon: '/logos/firebase.svg' },
    ],
  },
  {
    title: 'Game development',
    items: [
    { name: 'Unity', icon: '/logos/unity.svg' },
    { name: 'Unreal Engine', icon: '/logos/unreal-engine.svg' },
    { name: 'C#', icon: '/logos/c-sharp.svg' },
    ],
  },
  {
    title: 'Automation & tools',
    items: [
    { name: 'Excel VBA', icon: '/logos/excel.svg' },
    { name: 'Google Sheets', icon: '/logos/google-sheets.svg' },
    { name: 'Zapier', icon: '/logos/zapier.svg' },
    { name: 'n8n', icon: '/logos/n8n.svg' },
    { name: 'AppSheet', icon: '' },
    ],
  },
]

export type Project = {
  title: string
  description: string
  image: string
  alt: string
  tags: string[]
}


export const projects: Project[] = [
  {
    title: 'Burn Box Operations Hub',
    description:
      'Business operations platform with inventory management, GymMaster integration, QuickBooks automation, and a dedicated mobile app.',
    image: '/images/projects/01-burn-box-operations-hub.png',
    alt: 'Burn Box operations hub dashboard with inventory and business management panels',
    tags: ['Next.js', 'React', 'Node.js', 'PostgreSQL'],
  },
  {
    title: 'Serenity Rejuvenation',
    description:
      'Booking platform with appointment scheduling, secure online payments, Square integration, and a dedicated mobile application.',
    image: '/images/projects/02-serenity-rejuvenation.png',
    alt: 'Serenity Rejuvenation booking website homepage',
    tags: ['Next.js', 'React', 'Square', 'Tailwind CSS'],
  },
  {
    title: 'K-Power Mobile App',
    description:
      'Cross-platform mobile application with Firebase backend and real-time features.',
    image: '/images/projects/03-k-power-mobile-app.png',
    alt: 'K-Power mobile app shown on three phone screens',
    tags: ['Expo', 'React Native', 'Firebase'],
  },
  {
    title: 'Hooka4u – VIPService4U',
    description:
      'Enterprise hookah lounge management platform featuring QR-code ordering, order tracking, menu and pricing management, sales monitoring, and user administration.',
    image: '/images/projects/04-hooka4u.png',
    alt: 'Hooka4u enterprise dashboard showing order management and menu pricing',
    tags: ['Next.js', 'React', 'TypeScript', 'QR Ordering'],
  },
  {
    title: 'Thryve Training Center',
    description:
      'Medical training and education website featuring course discovery, student inquiries, enrollment calls to action, and responsive web design.',
    image: '/images/projects/05-thryve-training-center.png',
    alt: 'Thryve Training Center medical education website homepage',
    tags: ['Next.js', 'React', 'Tailwind CSS'],
  },
  {
    title: 'Seating4U – Seat Booking System',
    description:
      'Interactive event seating management platform with a 411-seat floor map, guest invitations, seat assignments, arrival tracking, and Excel export.',
    image: '/images/projects/06-seating4u.png',
    alt: 'Seating4U interactive seating dashboard with tables and guest assignments',
    tags: ['Next.js', 'React', 'TypeScript', 'shadcn/ui'],
  },
  {
    title: 'Car Wash Management',
    description:
      'AppSheet application for employees and administrators with centralized business data and operational management.',
    image: '/images/projects/07-car-wash-management.png',
    alt: 'Car wash management app table view for employees and administrators',
    tags: ['AppSheet', 'Google Sheets', 'Automation'],
  },
];


export type Service = {
  title: string
  description: string
  icon: LucideIcon
}

export const services: Service[] = [
  {
    title: 'Websites & web apps',
    description: 'Fast, responsive and modern web solutions that convert.',
    icon: Laptop,
  },
  {
    title: 'Mobile apps',
    description: 'Cross-platform mobile apps for iOS & Android that users love.',
    icon: Smartphone,
  },
  {
    title: 'Business automation',
    description: 'Automate workflows and save hours of manual work.',
    icon: Workflow,
  },
  {
    title: 'Dashboards & SaaS products',
    description: 'Powerful dashboards and SaaS products that scale.',
    icon: LayoutDashboard,
  },
  {
    title: 'Game development',
    description: '2D/3D games, multiplayer systems and immersive game experiences.',
    icon: Gamepad2,
  },
  {
    title: 'API & system integration',
    description: 'Integrate third-party services and build powerful APIs.',
    icon: Plug,
  },
]
