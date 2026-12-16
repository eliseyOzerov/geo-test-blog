// Every Markdown file in content/blog is a post; its file name is the slug.
const files = import.meta.glob("../content/blog/*.md", { eager: true }) as Record<string, any>;
export const posts = Object.entries(files)
  .map(([path, mod]) => ({
    slug: path.split("/").pop()!.replace(/\.md$/, ""),
    title: mod.frontmatter?.title ?? "Untitled",
    date: String(mod.frontmatter?.date ?? ""),
    description: mod.frontmatter?.description ?? "",
    Content: mod.Content,
  }))
  .sort((a, b) => b.date.localeCompare(a.date));
