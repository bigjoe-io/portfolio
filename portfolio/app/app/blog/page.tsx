import Link from "next/link";
import type { Metadata } from "next";
import { blogPosts, years, getPostsByYear } from "./data";

const siteName = "Bigjoe";

export const metadata: Metadata = {
  title: "Blog",
  description: "Blog and writing",
};

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-[#fafafa] text-[#171717] max-w-[600px] w-full mx-auto">
      <header className="border-b  border-[#e5e5e5] py-6 px-6 md:px-12 mt-[20px]">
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
        <h1 className="text-3xl font-semibold tracking-tight mb-16">
          {siteName}
        </h1>

        <div className="space-y-12">
          {years.map((year) => (
            <section key={year}>
              <h2 className="text-2xl font-semibold tracking-tight mb-6">
                {year}
              </h2>
              <ul className="space-y-8">
                {getPostsByYear(year).map((post) => (
                  <li key={post.slug}>
                    <h3 className="text-xl font-semibold tracking-tight mb-2">
                      {post.title}
                    </h3>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="text-[#737373] hover:text-[#171717] transition-colors text-[15px] leading-relaxed"
                    >
                      {post.description}
                      <span className="text-[#a3a3a3]">.{post.date}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </main>
    </div>
  );
}
