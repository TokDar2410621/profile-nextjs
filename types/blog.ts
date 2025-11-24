export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  author: string;
  publishedAt: string;
  tags: string[];
  category: string;
  readingTime: number;
  featured: boolean;
  coverImage: string;
}

export interface BlogCategory {
  id: string;
  name: string;
  slug: string;
  description: string;
}
