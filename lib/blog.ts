import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { remark } from 'remark';
import remarkHtml from 'remark-html';

const contentDirectory = path.join(process.cwd(), 'content', 'blog');

export interface BlogMeta {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  author: string;
}

export async function getAllPosts(): Promise<BlogMeta[]> {
  const files = fs.readdirSync(contentDirectory);
  return files
    .filter((file) => file.endsWith('.md'))
    .map((file) => {
      const slug = file.replace(/\.md$/, '');
      const fileContents = fs.readFileSync(path.join(contentDirectory, file), 'utf-8');
      const { data } = matter(fileContents);
      return {
        slug,
        title: data.title as string,
        excerpt: data.excerpt as string,
        date: data.date as string,
        author: data.author as string,
      };
    })
    .sort((a, b) => (new Date(b.date).getTime() ?? 0) - (new Date(a.date).getTime() ?? 0));
}

export async function getPostBySlug(slug: string) {
  const filePath = path.join(contentDirectory, `${slug}.md`);
  const fileContents = fs.readFileSync(filePath, 'utf-8');
  const { data, content } = matter(fileContents);
  const processedContent = await remark().use(remarkHtml as unknown as any).process(content);
  return {
    meta: {
      slug,
      title: data.title as string,
      excerpt: data.excerpt as string,
      date: data.date as string,
      author: data.author as string,
    },
    contentHtml: processedContent.toString(),
  };
}
