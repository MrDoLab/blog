import { getPostBySlug, getAllPosts } from '@/lib/mdx';
import { remark } from 'remark';
import remarkHtml from 'remark-html';

export async function generateStaticParams() {
  try {
    const posts = getAllPosts();
    return posts.map((post) => ({
      slug: post.slug,
    }));
  } catch (error) {
    console.error('Error generating static params:', error);
    return [];
  }
}

export default async function Post({ params }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  const processedContent = await remark()
    .use(remarkHtml)
    .process(post.content);
  const contentHtml = processedContent.toString();

  return (
    <article className="max-w-2xl mx-auto p-6">
      <h1 className="text-4xl font-bold mb-2">{post.frontmatter.title}</h1>
      <p className="text-gray-500 mb-8">{post.frontmatter.date}</p>
      <div 
        className="prose prose-sm max-w-none"
        dangerouslySetInnerHTML={{ __html: contentHtml }}
      />
    </article>
  );
}

