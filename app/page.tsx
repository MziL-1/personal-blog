import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="flex items-center justify-center min-h-[80vh] px-6">
        <div className="text-center max-w-3xl animate-fade-in-up">
          <h1 className="font-serif text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Thinking in <span className="text-primary italic">Code</span>,
            <br />
            Writing in Clarity
          </h1>
          <p className="text-muted-foreground text-lg md:text-xl mb-8">
            探索技术的边界，记录思考的轨迹
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link
              href="/blog"
              className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:opacity-90 transition-opacity"
            >
              阅读博客
            </Link>
            <Link
              href="/about"
              className="px-6 py-3 border border-border rounded-lg font-medium hover:bg-muted transition-colors"
            >
              了解更多
            </Link>
          </div>
          <div className="mt-12 h-px w-32 mx-auto bg-gradient-to-r from-transparent via-primary to-transparent" />
        </div>
      </section>

      {/* Latest Posts Preview */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-serif text-3xl font-bold mb-12">Latest</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <article
                key={i}
                className="group animate-fade-in-up"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className="aspect-video bg-muted rounded-lg mb-4 overflow-hidden">
                  <div className="w-full h-full bg-gradient-to-br from-primary/20 to-secondary/20 group-hover:scale-105 transition-transform duration-300" />
                </div>
                <span className="text-sm text-primary">技术</span>
                <h3 className="font-serif text-xl font-semibold mt-2 group-hover:text-primary transition-colors">
                  示例文章标题 {i}
                </h3>
                <p className="text-muted-foreground mt-2 text-sm">
                  2025年5月 · 5分钟阅读
                </p>
              </article>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link
              href="/blog"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              查看全部 →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
