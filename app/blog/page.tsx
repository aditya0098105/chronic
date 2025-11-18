import Link from 'next/link';
import SectionHeader from '@/components/SectionHeader';
import { getAllPosts } from '@/lib/blog';

export const metadata = {
  title: 'Blog',
  description: 'Clinical pearls, patient stories, and CIU updates curated from Markdown content.',
};

export default async function BlogPage() {
  const posts = await getAllPosts();

  return (
    <div className="space-y-12">
      <SectionHeader
        eyebrow="Blog"
        title="Research briefs & lived experience"
        description="Content is sourced from Markdown files, enabling clinicians to contribute without touching the UI layer."
      />
      <div className="grid md:grid-cols-2 gap-8">
        {posts.map((post) => (
          <article key={post.slug} className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow">
            <p className="text-xs uppercase tracking-[0.3em] text-teal">{new Date(post.date).toLocaleDateString()}</p>
            <h3 className="text-2xl font-semibold my-2">{post.title}</h3>
            <p className="text-slate-600 dark:text-slate-300">{post.excerpt}</p>
            <p className="text-sm text-slate-500 mt-2">By {post.author}</p>
            <Link href={`/blog/${post.slug}`} className="mt-4 inline-block text-primary font-medium">
              Read more →
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
