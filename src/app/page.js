import Link from 'next/link';
import { getAllPosts } from '@/lib/mdx';

export default function Home() {
  const posts = getAllPosts();

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="text-4xl font-bold mb-8">My Blog</h1>
      
      <div className="space-y-6">
        {posts.map((post) => (
          <article key={post.slug} className="border-b pb-6">
            <h2 className="text-2xl font-bold">
              <Link href={`/blog/${post.slug}`}>
                {post.frontmatter.title}
              </Link>
            </h2>
            <p className="text-gray-500">{post.frontmatter.date}</p>
            <p className="mt-2">{post.frontmatter.excerpt}</p>
          </article>
        ))}
      </div>
    </div>
  );
}

