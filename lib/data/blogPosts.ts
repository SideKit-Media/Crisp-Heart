export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  imageKey: string;
  slug: string;
}

export const blogPosts: BlogPost[] = [
  {
    id: '1',
    title: 'How Solar Panels Cut My Monthly Bills to Zero',
    excerpt: 'A real breakdown of 12 months of solar living in our Baner home.',
    category: 'Solar Living',
    date: 'June 12, 2025',
    readTime: '5 min read',
    imageKey: 'feature-solar',
    slug: 'solar-panels-zero-bills',
  },
  {
    id: '2',
    title: '5 Things to Check Before Buying a Home Alone',
    excerpt: "Solo buyers have different priorities. Here's the honest checklist.",
    category: 'Buying Guide',
    date: 'May 28, 2025',
    readTime: '7 min read',
    imageKey: 'intro-interior',
    slug: 'buying-home-alone',
  },
  {
    id: '3',
    title: 'The Rise of Solo Living in Indian Cities',
    excerpt: 'Urban India is shifting. The market is finally catching up.',
    category: 'Lifestyle',
    date: 'May 10, 2025',
    readTime: '4 min read',
    imageKey: 'solar-living',
    slug: 'solo-living-india',
  },
];
