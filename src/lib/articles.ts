// 长文（docs/articles.md）：爆款长文 + AI 工程实践长文
import { getCollection, type CollectionEntry } from 'astro:content';

export type Article = CollectionEntry<'articles'>;

/** 排序日期：日报日期优先，独立收录的长文用发布日期 */
export const artDay = (a: Article) => a.data.day || a.data.published.toISOString().slice(0, 10);

export async function allArticles(): Promise<Article[]> {
  return (await getCollection('articles')).sort((a, b) => artDay(b).localeCompare(artDay(a)) || b.data.published.getTime() - a.data.published.getTime());
}

export const isEngineering = (a: Article) => (a.data.tags || []).includes('AI Engineering') || !!a.data.takeaways;

/** 正文是否带逐段译文（顶层 `> [zh]` / `> [en]` 引用块） */
export const hasTranslation = (a: Article) => /^\s*>\s*[\[［]\s*(en|zh)\s*[\]］]/im.test(a.body || '');
