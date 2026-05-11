"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

interface SearchResult {
  url: string;
  title: string;
  excerpt: string;
}

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

// 模拟搜索数据（实际项目中可以从 API 获取或使用 Pagefind）
const searchableContent: SearchResult[] = [
  {
    url: "/blog/react-server-components",
    title: "深入理解 React Server Components",
    excerpt: "React Server Components 是 React 生态系统的一次重大变革...",
  },
  {
    url: "/blog/typescript-tips",
    title: "TypeScript 高级技巧：提升代码质量",
    excerpt: "掌握这些 TypeScript 高级技巧，让你的代码更加健壮...",
  },
  {
    url: "/blog/css-grid-layout",
    title: "CSS Grid 布局完全指南",
    excerpt: "从基础到进阶，全面掌握 CSS Grid 布局系统...",
  },
  {
    url: "/blog/nextjs-15-features",
    title: "Next.js 15 新特性速览",
    excerpt: "Next.js 15 带来了许多激动人心的新特性...",
  },
];

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);

  // Handle ESC key to close
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("keydown", handleEsc);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleEsc);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  // Search function
  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    const searchQuery = query.toLowerCase();
    const filtered = searchableContent.filter(
      (item) =>
        item.title.toLowerCase().includes(searchQuery) ||
        item.excerpt.toLowerCase().includes(searchQuery)
    );

    setResults(filtered);
  }, [query]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-[20vh]">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-background/80 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative w-full max-w-2xl mx-4 bg-background border border-border rounded-xl shadow-2xl overflow-hidden">
        {/* Search Input */}
        <div className="flex items-center gap-3 p-4 border-b border-border">
          <svg
            className="w-5 h-5 text-muted-foreground"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          <input
            type="text"
            placeholder="搜索文章..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 bg-transparent outline-none text-lg"
            autoFocus
          />
          <button
            onClick={onClose}
            className="px-2 py-1 text-xs text-muted-foreground border border-border rounded hover:bg-muted transition-colors"
          >
            ESC
          </button>
        </div>

        {/* Results */}
        <div className="max-h-[60vh] overflow-y-auto">
          {results.length > 0 ? (
            <div className="py-2">
              {results.map((result, index) => (
                <Link
                  key={index}
                  href={result.url}
                  onClick={onClose}
                  className="block px-4 py-3 hover:bg-muted transition-colors border-b border-border last:border-0"
                >
                  <h3 className="font-medium mb-1">{result.title}</h3>
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {result.excerpt}
                  </p>
                </Link>
              ))}
            </div>
          ) : query ? (
            <div className="p-8 text-center text-muted-foreground">
              没有找到相关文章
            </div>
          ) : (
            <div className="p-8 text-center text-muted-foreground">
              输入关键词开始搜索
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
