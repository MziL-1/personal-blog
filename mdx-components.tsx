import type { MDXComponents } from "mdx/types";

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h2: ({ children }) => (
      <h2 className="font-serif text-2xl font-bold mt-12 mb-4 scroll-mt-24" id={typeof children === "string" ? children.toLowerCase().replace(/\s+/g, "-") : undefined}>
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="font-serif text-xl font-semibold mt-8 mb-3 scroll-mt-24" id={typeof children === "string" ? children.toLowerCase().replace(/\s+/g, "-") : undefined}>
        {children}
      </h3>
    ),
    p: ({ children }) => <p className="leading-relaxed mb-4">{children}</p>,
    a: ({ href, children }) => (
      <a href={href} className="text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary transition-colors">
        {children}
      </a>
    ),
    code: ({ children, className }) => {
      const isInline = !className;
      return isInline ? (
        <code className="bg-muted px-1.5 py-0.5 rounded text-sm font-mono">{children}</code>
      ) : (
        <code className={className}>{children}</code>
      );
    },
    pre: ({ children }) => (
      <pre className="bg-zinc-900 text-zinc-100 p-4 rounded-lg overflow-x-auto my-6 text-sm">{children}</pre>
    ),
    blockquote: ({ children }) => (
      <blockquote className="border-l-4 border-primary pl-4 italic text-muted-foreground my-6">
        {children}
      </blockquote>
    ),
    ul: ({ children }) => <ul className="list-disc list-inside space-y-2 my-4">{children}</ul>,
    ol: ({ children }) => <ol className="list-decimal list-inside space-y-2 my-4">{children}</ol>,
    li: ({ children }) => <li className="my-1">{children}</li>,
    ...components,
  };
}
