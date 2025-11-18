import { getAllPosts, getPostBySlug } from '@/lib/blog';
import { Metadata } from 'next';
import Link from 'next/link';

interface Params {
  params: { slug: string };
}

export async function generateStaticParams() {
  const posts = await getAllPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { meta } = await getPostBySlug(params.slug);
  return {
    title: meta.title,
    description: meta.excerpt,
    authors: { name: meta.author },
  };
}

export default async function BlogPostPage({ params }: Params) {
  const { meta, contentHtml } = await getPostBySlug(params.slug);

  return (
    <article className="bg-white dark:bg-slate-900 p-8 rounded-3xl shadow-xl space-y-6">
      <Link href="/blog" className="text-sm">← Back to blog</Link>
      <header>
        <p className="text-xs uppercase tracking-[0.3em] text-teal">{new Date(meta.date).toLocaleDateString()}</p>
        <h1 className="text-3xl font-semibold mt-2">{meta.title}</h1>
        <p className="text-sm text-slate-500">By {meta.author}</p>
      </header>
      <div className="space-y-4 text-slate-700 dark:text-slate-200" dangerouslySetInnerHTML={{ __html: contentHtml }} />
    </article>
  );
}
