import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { siteConfig } from '../config.ts';
import { getPosts } from './blog/_posts.ts';

export const GET: APIRoute = async ({ site }) => {
  if (!site) throw new Error('Set site in astro.config.mjs to build the RSS feed.');
  const root = new URL(`${import.meta.env.BASE_URL.replace(/\/$/, '')}/`, site);
  const posts = await getPosts();
  return rss({
    title: siteConfig.name,
    description: 'Entradas del blog de Adrian Montes.',
    site: root,
    items: posts.map(post => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.date,
      link: new URL(`blog/${post.id}/`, root).href,
    })),
    customData: '<language>es</language>',
  });
};
