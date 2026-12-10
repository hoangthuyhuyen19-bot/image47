/**
 * 网站配置（由 new-site.mjs 生成，可随时手动调整）
 */

import { SiteConfig } from '@/types/article';

export const siteConfig: SiteConfig = {
  name: 'Image47',

  description: 'Camera gear reviews, photography guides and editing tutorials from Image47.',

  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://image47.co.uk',

  contactEmail: 'contact@example.com',

  categories: [
    {
      id: 'category-1',
      name: 'Camera Gear Reviews',
      slug: 'gear-reviews',
      description: 'Camera Gear Reviews articles and buying advice',
    },
    {
      id: 'category-2',
      name: 'Photography Guides',
      slug: 'photography-guides',
      description: 'Photography Guides articles and buying advice',
    },
    {
      id: 'category-3',
      name: 'Editing Tutorials',
      slug: 'editing-tutorials',
      description: 'Editing Tutorials articles and buying advice',
    },
    {
      id: 'category-4',
      name: 'Phone Photography',
      slug: 'phone-photography-guides',
      description: 'Phone Photography articles and buying advice',
    },
    {
      id: 'category-5',
      name: 'Photography Business',
      slug: 'photo-business',
      description: 'Photography Business articles and buying advice',
    },
  ],
};


/** 分类 slug → 展示名（文章卡片/标签等处避免直接显示 slug） */
export function categoryName(slug: string): string {
  const matched = siteConfig.categories.find(
    (c) => c.slug.toLowerCase() === String(slug).toLowerCase()
  );
  return matched ? matched.name : String(slug);
}
