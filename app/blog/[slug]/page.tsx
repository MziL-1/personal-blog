import Link from "next/link";
import { notFound } from "next/navigation";
import { getPostBySlug, getAllPosts } from "@/lib/posts";
import { TableOfContents } from "@/components/blog/TableOfContents";
import { Comments } from "@/components/blog/Comments";
import hljs from "highlight.js";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  return { title: `${post.title} - Blog`, description: post.excerpt };
}

export default async function PostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const allPosts = getAllPosts();
  const currentIndex = allPosts.findIndex((p) => p.slug === slug);
  const prevPost = currentIndex < allPosts.length - 1 ? allPosts[currentIndex + 1] : null;
  const nextPost = currentIndex > 0 ? allPosts[currentIndex - 1] : null;

  return (
    <div className="min-h-screen px-6 py-12">
      <div className="max-w-6xl mx-auto">
        <Link href="/blog" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
          返回博客
        </Link>
        <div className="grid lg:grid-cols-[1fr_240px] gap-12">
          <div>
            <header className="mb-12">
              <span className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">{post.category}</span>
              <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight">{post.title}</h1>
              <div className="flex flex-wrap items-center gap-4 text-muted-foreground">
                <span>{new Date(post.date).toLocaleDateString("zh-CN", { year: "numeric", month: "long", day: "numeric" })}</span>
                <span>·</span>
                <span>{post.readingTime} 阅读</span>
              </div>
              {post.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-4">
                  {post.tags.map((tag) => (<span key={tag} className="px-3 py-1 bg-muted rounded-full text-sm text-muted-foreground">#{tag}</span>))}
                </div>
              )}
            </header>
            <div className="aspect-video bg-muted rounded-xl mb-12 overflow-hidden">
              <div className="w-full h-full bg-gradient-to-br from-primary/30 via-secondary/20 to-primary/10" />
            </div>
            <article className="prose prose-lg max-w-none">
              <div className="prose-content" dangerouslySetInnerHTML={{ __html: formatContent(post.content) }} />
            </article>
            <div className="border-t border-border mt-12 pt-8">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">分享这篇文章</span>
                <div className="flex items-center gap-3">
                  <button className="p-2 rounded-lg border border-border hover:bg-muted transition-colors" aria-label="分享到 Twitter">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                  </button>
                  <button className="p-2 rounded-lg border border-border hover:bg-muted transition-colors" aria-label="复制链接">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
                  </button>
                </div>
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-4 mt-12">
              {prevPost && <Link href={`/blog/${prevPost.slug}`} className="p-6 border border-border rounded-xl hover:bg-muted transition-colors group"><span className="text-sm text-muted-foreground block mb-2">← 上一篇</span><span className="font-serif font-semibold group-hover:text-primary transition-colors line-clamp-2">{prevPost.title}</span></Link>}
              {nextPost && <Link href={`/blog/${nextPost.slug}`} className={`p-6 border border-border rounded-xl hover:bg-muted transition-colors group ${!prevPost ? "md:col-start-2" : ""}`}><span className="text-sm text-muted-foreground block mb-2 text-right">下一篇 →</span><span className="font-serif font-semibold group-hover:text-primary transition-colors line-clamp-2 text-right block">{nextPost.title}</span></Link>}
            </div>
          </div>
          <aside className="hidden lg:block"><TableOfContents content={post.content} /></aside>
        </div>
        <Comments slug={slug} />
      </div>
    </div>
  );
}

function formatContent(content: string): string {
  const codeBlocks: string[] = [];
  
  let processed = content.replace(/```(\w+)?\n([\s\S]*?)```/g, (m, lang, code) => {
    const trimmedCode = code.trimEnd();
    const lines = trimmedCode.split('\n');
    
    let escapedCode = trimmedCode
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
    
    const language = lang || 'plaintext';
    try {
      if (hljs.getLanguage(language)) {
        escapedCode = hljs.highlight(trimmedCode, { language }).value;
      }
    } catch {}
    
    const highlightedLines = escapedCode.split('\n').map((line, i) => 
      `<span class="code-line"><span class="line-number">${String(i + 1).padStart(2, ' ')}</span><span class="line-content">${line}</span></span>`
    ).join('\n');
    
    const langLabel = lang ? `<span class="code-lang">${lang}</span>` : '<span class="code-lang">code</span>';
    
    codeBlocks.push(`
<div class="code-block my-6 rounded-xl overflow-hidden border border-[#2d2d2d] shadow-2xl">
  <div class="code-header bg-[#1e1e1e] px-4 py-3 flex items-center justify-between border-b border-[#2d2d2d]">
    <div class="flex items-center gap-2">
      <div class="w-3 h-3 rounded-full bg-[#ff5f56] hover:bg-[#ff5f56]/80 cursor-pointer"></div>
      <div class="w-3 h-3 rounded-full bg-[#ffbd2e] hover:bg-[#ffbd2e]/80 cursor-pointer"></div>
      <div class="w-3 h-3 rounded-full bg-[#27c93f] hover:bg-[#27c93f]/80 cursor-pointer"></div>
    </div>
    ${langLabel}
  </div>
  <pre class="code-content bg-[#1e1e1e] text-[#d4d4d4] p-4 overflow-x-auto text-sm leading-6 m-0"><code class="font-mono block">${highlightedLines}</code></pre>
</div>
    `.trim());
    return `__CODE_${codeBlocks.length - 1}__`;
  });
  
  processed = processed.replace(/`([^`]+)`/g, "<code class='bg-muted px-1.5 py-0.5 rounded text-sm font-mono text-primary'>$1</code>");
  processed = processed.replace(/^### (.+)$/gm, (m, p1) => `<h3 id="${p1.toLowerCase().replace(/\s+/g, "-").replace(/[^\w-]/g, "")}" class="font-serif text-xl font-semibold mt-8 mb-3">${p1}</h3>`);
  processed = processed.replace(/^## (.+)$/gm, (m, p1) => `<h2 id="${p1.toLowerCase().replace(/\s+/g, "-").replace(/[^\w-]/g, "")}" class="font-serif text-2xl font-bold mt-12 mb-4">${p1}</h2>`);
  processed = processed.replace(/^# (.+)$/gm, "<h1 class='font-serif text-3xl font-bold mt-12 mb-6'>$1</h1>");
  processed = processed.replace(/\*\*\*(.+?)\*\*\*/g, "<strong><em>$1</em></strong>");
  processed = processed.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  processed = processed.replace(/\*(.+?)\*/g, "<em>$1</em>");
  processed = processed.replace(/^&gt; (.+)$/gm, "<blockquote class='border-l-4 border-primary pl-4 italic text-muted-foreground my-6'>$1</blockquote>");
  processed = processed.replace(/^- (.+)$/gm, "<li class='ml-4'>$1</li>");
  processed = processed.replace(/(<li>.*<\/li>\n?)+/g, "<ul class='list-disc my-4'>$&</ul>");
  processed = processed.replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2" class="text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary">$1</a>');
  processed = processed.replace(/^\|(.+)\|$/gm, (m) => `<tr>${m.split("|").filter(Boolean).map(c => `<td class='border px-4 py-2'>${c.trim()}</td>`).join("")}</tr>`);
  processed = processed.replace(/(<tr>.*<\/tr>\n?)+/g, "<table class='border-collapse border my-4'>$&</table>");
  processed = processed.replace(/([^>\n])(\n\n)([^<\n])/g, "$1</p><p class='leading-relaxed mb-4'>$3");
  processed = `<p class='leading-relaxed mb-4'>${processed}</p>`;
  codeBlocks.forEach((b, i) => { processed = processed.replace(`__CODE_${i}__`, b); });
  return processed;
}
