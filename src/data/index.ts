import { Service, PortfolioItem, TeamMember, Testimonial, BlogPost } from '../types';

export const navigationItems = [
  { name: 'Home', href: '' },
  { name: 'Services', href: '/#services' },
  { name: 'Work', href: '/#portfolio' },
  { name: 'About', href: '/#about' },
  { name: 'Team', href: '/#team' },
  { name: 'Blog', href: '/#blog' },
  { name: 'Contact', href: '/#contact' },
];

export const services: Service[] = [
  {
    id: 1,
    title: 'Digital Strategy',
    description: 'We develop comprehensive digital strategies to help your brand thrive in the digital landscape, focusing on growth and engagement.',
    icon: 'lightbulb',
  },
  {
    id: 2,
    title: 'Branding & Identity',
    description: 'Create a distinct and memorable brand identity that resonates with your audience and sets you apart from competitors.',
    icon: 'palette',
  },
  {
    id: 3,
    title: 'Social Media Marketing',
    description: 'Leverage the power of social platforms to build communities, drive engagement, and increase brand awareness.',
    icon: 'instagram',
  },
  {
    id: 4,
    title: 'SEO Optimization',
    description: 'Improve your online visibility and drive organic traffic through advanced search engine optimization techniques.',
    icon: 'search',
  },
  {
    id: 5,
    title: 'Content Creation',
    description: 'Develop compelling content that tells your story, engages your audience, and drives conversions across all channels.',
    icon: 'pencil',
  },
  {
    id: 6,
    title: 'Web Development',
    description: 'Build stunning, functional websites and applications that provide seamless user experiences and drive business results.',
    icon: 'code',
  },
];

export const portfolioItems: PortfolioItem[] = [
  {
    id: 1,
    title: 'Modern Retail Rebrand',
    category: 'Branding',
    image: 'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    description: 'Complete brand overhaul for a luxury retail chain, including new visual identity, marketing materials, and digital presence.',
  },
  {
    id: 2,
    title: 'E-commerce Growth Campaign',
    category: 'Digital Marketing',
    image: 'https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    description: 'Strategic digital marketing campaign that increased online sales by 200% and customer acquisition by 150%.',
  },
  {
    id: 3,
    title: 'Luxury Real Estate Platform',
    category: 'Web Development',
    image: 'https://images.pexels.com/photos/1693946/pexels-photo-1693946.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    description: 'Custom-built web platform for high-end real estate with interactive property tours and client management.',
  },
  {
    id: 4,
    title: 'Financial Services App',
    category: 'UX/UI Design',
    image: 'https://images.pexels.com/photos/6801647/pexels-photo-6801647.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    description: 'Intuitive mobile application redesign for a leading financial services provider, increasing user engagement by 75%.',
  },
  {
    id: 5,
    title: 'Sustainable Fashion Campaign',
    category: 'Content Strategy',
    image: 'https://images.pexels.com/photos/2467285/pexels-photo-2467285.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    description: 'Award-winning content campaign highlighting sustainable practices in the fashion industry, reaching over 2 million viewers.',
  },
  {
    id: 6,
    title: 'Tech Startup Launch',
    category: 'Integrated Marketing',
    image: 'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    description: 'Comprehensive launch strategy for an AI startup, including branding, PR, digital marketing, and event management.',
  },
];

export const teamMembers: TeamMember[] = [
  {
    id: 1,
    name: 'Sarah Johnson',
    position: 'CEO & Creative Director',
    image: 'https://images.pexels.com/photos/762020/pexels-photo-762020.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    bio: 'With over 15 years of experience in digital marketing and brand strategy, Sarah leads our creative vision and strategic direction.',
    socialLinks: {
      linkedin: '#',
      twitter: '#',
      instagram: '#',
    },
  },
  {
    id: 2,
    name: 'David Chen',
    position: 'Technical Director',
    image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    bio: 'David oversees all technical projects and ensures our digital solutions are innovative, scalable, and aligned with client objectives.',
    socialLinks: {
      linkedin: '#',
      twitter: '#',
    },
  },
  {
    id: 3,
    name: 'Amara Rodriguez',
    position: 'Head of Strategy',
    image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    bio: 'Amara combines analytical thinking with creative insight to develop winning strategies that drive measurable results for our clients.',
    socialLinks: {
      linkedin: '#',
      instagram: '#',
    },
  },
  {
    id: 4,
    name: 'James Wilson',
    position: 'Design Lead',
    image: 'https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    bio: 'James brings brands to life through stunning visual design, creating memorable experiences that resonate with target audiences.',
    socialLinks: {
      linkedin: '#',
      instagram: '#',
    },
  },
];

export const testimonials: Testimonial[] = [
  {
    id: 1,
    quote: 'Infinate Media Hub transformed our online presence completely. Their strategic approach and creative execution exceeded our expectations and delivered real business results.',
    author: 'Emily Roberts',
    company: 'CEO, Luxe Retail Group',
  },
  {
    id: 2,
    quote: 'Working with the team at Infinate Media Hub was a game-changer for our brand. Their insights and execution capability helped us achieve our marketing goals faster than we thought possible.',
    author: 'Michael Chang',
    company: 'Marketing Director, TechNova',
  },
  {
    id: 3,
    quote: 'The dedication and creativity that Infinate Media Hub brings to every project is unmatched. They truly understand our brand and consistently deliver work that drives real business impact.',
    author: 'Jessica Williams',
    company: 'Founder, Evergreen Solutions',
  },
];

export const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: 'The Future of AI in Digital Marketing',
    excerpt: 'Exploring how artificial intelligence is reshaping marketing strategies and customer engagement in the digital age.',
    date: 'March 15, 2025',
    image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    author: 'Sarah Johnson',
  },
  {
    id: 2,
    title: 'Building Brand Loyalty in a Digital World',
    excerpt: 'Strategies for creating meaningful connections with consumers and fostering long-term brand loyalty in today\'s competitive landscape.',
    date: 'March 3, 2025',
    image: 'https://images.pexels.com/photos/5911230/pexels-photo-5911230.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    author: 'Amara Rodriguez',
  },
  {
    id: 3,
    title: 'The Psychology of Effective Web Design',
    excerpt: 'Understanding how psychological principles can be applied to web design to create more engaging and effective user experiences.',
    date: 'February 22, 2025',
    image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    author: 'James Wilson',
  },
];