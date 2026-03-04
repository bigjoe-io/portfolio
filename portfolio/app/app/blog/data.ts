export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  date: string; // MM/DD format for display
  year: number;
  content: string;
}

export const blogPosts: BlogPost[] = [
  {
    slug: "website-refresh",
    title: "My Website Refresh",
    description: "New perspective on personal websites.",
    date: "05/03",
    year: 2025,
    content: `I used to wonder why my professors kept such simple websites—just lists of publications and projects. Now I understand: they focused on their work, letting it speak for itself.

For a long time, I treated my own site like a sandbox, full of half-baked posts and scattered components. It felt distracting and directionless. So I'm making a little change.

There's a tremendous power in using the least amount of information to get a point across. — Rick Rubin

That's the spirit behind this 2025 version of my personal website. Rather than implementing every new UI trend that catches my attention, I'm focusing on what matters most —curating work and references that reflect my journey and interests.

Don't get me wrong, I still enjoy experimenting with new web technologies, but I'm keeping that separate. This will be a focused space for sharing my work and the occasional life update. Peace ✌️`,
  },
  {
    slug: "gear",
    title: "Things I Use Daily: Tech Gear",
    description: "Some of my favorite tools and gear",
    date: "01/28",
    year: 2025,
    content: `A curated list of the tech gear I use every day. From my keyboard and monitor to the small tools that make development and content creation smoother.

[Placeholder content - expand with your own gear list and why each item matters to your workflow.]`,
  },
  {
    slug: "notion-setup",
    title: "My Notion Productivity Setup",
    description: "Workflow as a developer and creator (templates)",
    date: "03/19",
    year: 2024,
    content: `How I use Notion to stay organized as a developer and creator. Includes templates for project tracking, content planning, and personal knowledge management.

[Placeholder content - expand with your Notion workflow and share templates.]`,
  },
  {
    slug: "desk-setup",
    title: "Software Engineer's Productive and Minimal Desk Setup",
    description: "Curated to maximize my productivity.",
    date: "01/01",
    year: 2024,
    content: `A minimal desk setup designed for focus and productivity. Every item chosen with intention—nothing extra, everything purposeful.

[Placeholder content - expand with your desk setup details, gear list, and why minimalism works for you.]`,
  },
];

export const years = [...new Set(blogPosts.map((p) => p.year))].sort(
  (a, b) => b - a
);

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}

export function getPostsByYear(year: number): BlogPost[] {
  return blogPosts.filter((p) => p.year === year);
}
