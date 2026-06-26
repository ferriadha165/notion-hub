export type Template = {
  id: string;
  name: string;
  category: string;
  description: string;
  features: string[];
  thumbnail: string;
  rating: number;
  reviews: number;
  downloads: number;
  isFree: boolean;
  price?: number;
  creator: string;
  notion_url?: string;
};

export const categories = [
  { id: 'productivity', name: 'Productivity', count: 12 },
  { id: 'crm', name: 'CRM', count: 10 },
  { id: 'content', name: 'Content', count: 15 },
  { id: 'finance', name: 'Finance', count: 8 },
  { id: 'business', name: 'Business', count: 20 },
  { id: 'personal', name: 'Personal', count: 14 },
  { id: 'learning', name: 'Learning', count: 9 },
  { id: 'agency', name: 'Agency', count: 5 },
  { id: 'startup', name: 'Startup', count: 7 },
];

export const mockTemplates: Template[] = [
  {
    id: 't-1',
    name: 'Ultimate Life Planner',
    category: 'Productivity',
    description: 'Organize your entire life with this comprehensive Notion template. Includes habit tracking, goal setting, daily planning, and journaling.',
    features: ['Daily Planner', 'Habit Tracker', 'Goal Setting', 'Journaling'],
    thumbnail: '/template1.png',
    rating: 4.9,
    reviews: 128,
    downloads: 5000,
    isFree: false,
    price: 19,
    creator: 'NotionPro'
  },
  {
    id: 't-2',
    name: 'Freelance Client CRM',
    category: 'CRM',
    description: 'Manage all your freelance clients, projects, invoices, and meetings in one place.',
    features: ['Client Database', 'Project Tracking', 'Invoice Management', 'Meeting Notes'],
    thumbnail: '/template2.png',
    rating: 4.7,
    reviews: 85,
    downloads: 3200,
    isFree: true,
    creator: 'FreelanceOS'
  },
  {
    id: 't-3',
    name: 'Content Creator Planner',
    category: 'Content',
    description: 'Plan your YouTube, Instagram, and TikTok content easily. Includes content calendar and sponsor tracking.',
    features: ['Content Calendar', 'Sponsor Tracker', 'Script Writing', 'Idea Board'],
    thumbnail: '/template3.png',
    rating: 4.8,
    reviews: 210,
    downloads: 8500,
    isFree: false,
    price: 29,
    creator: 'CreatorHub'
  },
  {
    id: 't-4',
    name: 'Personal Finance Tracker',
    category: 'Finance',
    description: 'Track your income, expenses, subscriptions, and investments. Take control of your financial life.',
    features: ['Income Tracker', 'Expense Tracker', 'Subscription Manager', 'Investment Portfolio'],
    thumbnail: '/template4.png',
    rating: 4.6,
    reviews: 56,
    downloads: 1500,
    isFree: true,
    creator: 'MoneyMatters'
  },
  {
    id: 't-5',
    name: 'Startup OS',
    category: 'Startup',
    description: 'The complete operating system for early-stage startups. Includes fundraising CRM, product roadmap, and team wiki.',
    features: ['Fundraising CRM', 'Product Roadmap', 'Team Directory', 'Company Wiki'],
    thumbnail: '/template5.png',
    rating: 5.0,
    reviews: 312,
    downloads: 12000,
    isFree: false,
    price: 49,
    creator: 'BuildFast'
  },
  {
    id: 't-6',
    name: 'Student Study Planner',
    category: 'Learning',
    description: 'Keep track of assignments, exams, class notes, and grades. Perfect for college and high school students.',
    features: ['Assignment Tracker', 'Exam Schedule', 'Class Notes', 'Grade Calculator'],
    thumbnail: '/template6.png',
    rating: 4.9,
    reviews: 420,
    downloads: 25000,
    isFree: true,
    creator: 'StudySmart'
  }
];
