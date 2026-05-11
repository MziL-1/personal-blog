"use client";

import { useState } from "react";

interface Comment {
  id: number;
  author: string;
  avatar: string;
  date: string;
  content: string;
  replies?: Comment[];
}

const sampleComments: Comment[] = [
  {
    id: 1,
    author: "张三",
    avatar: "Z",
    date: "2025-05-09",
    content: "写得太好了！RSC 确实是一个革命性的特性，期待更多相关内容。",
  },
  {
    id: 2,
    author: "李四",
    avatar: "L",
    date: "2025-05-08",
    content: "请问 Server Components 和 Client Components 的边界应该如何划分？",
    replies: [
      {
        id: 3,
        author: "作者",
        avatar: "A",
        date: "2025-05-08",
        content: "好问题！一般原则是：数据获取放在 Server Component，用户交互放在 Client Component。",
      },
    ],
  },
];

interface CommentsProps {
  slug: string;
}

export function Comments({ slug }: CommentsProps) {
  const [comments, setComments] = useState<Comment[]>(sampleComments);
  const [newComment, setNewComment] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    const comment: Comment = {
      id: Date.now(),
      author: "访客",
      avatar: "V",
      date: new Date().toISOString().split("T")[0],
      content: newComment,
    };

    setComments([comment, ...comments]);
    setNewComment("");
  };

  return (
    <div className="mt-12 pt-8 border-t border-border">
      <h3 className="font-serif text-xl font-semibold mb-6">评论 ({comments.length})</h3>

      {/* Comment Form */}
      <form onSubmit={handleSubmit} className="mb-8">
        <textarea
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          placeholder="写下你的想法..."
          className="w-full p-4 bg-muted rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-primary/20"
          rows={3}
        />
        <div className="flex justify-end mt-3">
          <button
            type="submit"
            disabled={!newComment.trim()}
            className="px-6 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
          >
            发表评论
          </button>
        </div>
      </form>

      {/* Comments List */}
      <div className="space-y-6">
        {comments.map((comment) => (
          <div key={comment.id} className="flex gap-4">
            {/* Avatar */}
            <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-semibold shrink-0">
              {comment.avatar}
            </div>

            {/* Content */}
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="font-medium">{comment.author}</span>
                <span className="text-muted-foreground text-sm">·</span>
                <span className="text-muted-foreground text-sm">{comment.date}</span>
              </div>
              <p className="text-muted-foreground">{comment.content}</p>

              {/* Replies */}
              {comment.replies && comment.replies.length > 0 && (
                <div className="mt-4 pl-4 border-l-2 border-border space-y-4">
                  {comment.replies.map((reply) => (
                    <div key={reply.id} className="flex gap-3">
                      <div className="w-8 h-8 rounded-full bg-secondary/10 text-secondary flex items-center justify-center text-sm font-semibold shrink-0">
                        {reply.avatar}
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-medium text-sm">{reply.author}</span>
                          <span className="text-muted-foreground text-xs">·</span>
                          <span className="text-muted-foreground text-xs">{reply.date}</span>
                        </div>
                        <p className="text-muted-foreground text-sm">{reply.content}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Giscus Integration Note */}
      <div className="mt-8 p-4 bg-muted rounded-lg">
        <p className="text-sm text-muted-foreground">
          💡 提示：实际部署时可接入 Giscus 评论系统，基于 GitHub Discussions。
        </p>
      </div>
    </div>
  );
}
