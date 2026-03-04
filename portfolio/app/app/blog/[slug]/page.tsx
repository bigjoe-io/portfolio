import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPostBySlug, blogPosts } from "../data";

export async function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "Post" };
  return { title: post.title, description: post.description };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) notFound();

  return (
    <div className="min-h-screen bg-[#fafafa] text-[#171717]">
      <header className="border-b border-[#e5e5e5] py-6 px-6 md:px-12">
        <nav className="max-w-2xl mx-auto flex items-center justify-center">
          <div className="inline-flex items-center rounded-full border border-[#e5e5e5] bg-white p-1">
            <Link
              href="/"
              className="rounded-full px-4 py-2 text-sm font-medium text-[#737373] hover:text-[#171717] hover:bg-[#f5f5f5] transition-colors"
            >
              Index
            </Link>
            <span className="rounded-full px-4 py-2 text-sm font-medium text-[#171717] bg-[#f5f5f5]">
              Blog
            </span>
            <Link
              href="/catalogue"
              className="rounded-full px-4 py-2 text-sm font-medium text-[#737373] hover:text-[#171717] hover:bg-[#f5f5f5] transition-colors"
            >
              Catalogue
            </Link>
          </div>
        </nav>
      </header>

      <main className="max-w-2xl mx-auto py-16 px-6 md:px-12">
        <article>
          <h1 className="text-3xl font-semibold tracking-tight mb-12">
            {post.title}
          </h1>
          <div className="prose prose-neutral prose-lg max-w-none">
            {post.content.split("\n\n").map((paragraph, i) => (
              <p
                key={i}
                className="text-[15px] leading-[1.75] text-[#404040] mb-5"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </article>
      </main>
    </div>
  );
}
