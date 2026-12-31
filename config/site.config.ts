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
      name: 'Gear Reviews',
      slug: 'gear-reviews',
      description: 'Cameras and lenses reviewed by working photographers',
    },
    {
      id: 'category-2',
      name: 'Gear Comparisons',
      slug: 'gear-comparisons',
      description: 'Camera systems compared head to head',
    },
    {
      id: 'category-3',
      name: 'Photography Guides',
      slug: 'photography-guides',
      description: 'Skills that outlast any camera upgrade',
    },
    {
      id: 'category-4',
      name: 'Editing Tutorials',
      slug: 'editing-tutorials',
      description: 'Editing software and techniques compared',
    },
    {
      id: 'category-5',
      name: 'Phone Photography',
      slug: 'phone-photography-guides',
      description: 'Getting the most from the camera you already own',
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
