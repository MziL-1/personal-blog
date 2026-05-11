import Link from "next/link";

interface Project {
  id: number;
  title: string;
  description: string;
  tags: string[];
  demoUrl?: string;
  repoUrl?: string;
  image: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: "E-Commerce Dashboard",
    description: "一个功能完善的电商后台管理系统，支持商品管理、订单处理、数据分析等功能。采用 React + TypeScript 构建，具有响应式设计和暗色模式支持。",
    tags: ["React", "TypeScript", "Tailwind CSS", "Recharts"],
    demoUrl: "https://demo.example.com",
    repoUrl: "https://github.com",
    image: "gradient-1",
  },
  {
    id: 2,
    title: "AI Chat Assistant",
    description: "基于 OpenAI API 的智能对话助手，支持多轮对话、上下文记忆、代码高亮等功能。使用 Next.js App Router 和 Server Components 实现流式响应。",
    tags: ["Next.js", "OpenAI", "Prisma", "PostgreSQL"],
    demoUrl: "https://demo.example.com",
    repoUrl: "https://github.com",
    image: "gradient-2",
  },
  {
    id: 3,
    title: "Task Management App",
    description: "简洁高效的任务管理应用，支持看板视图、标签分类、截止日期提醒等功能。使用 React Native 开发，同时支持 iOS 和 Android 平台。",
    tags: ["React Native", "Expo", "Supabase", "Zustand"],
    repoUrl: "https://github.com",
    image: "gradient-3",
  },
  {
    id: 4,
    title: "Personal Blog",
    description: "极简高级感的个人博客系统，支持 MDX 文章、暗色模式、全文搜索等功能。采用 Next.js 14 构建，使用静态生成优化性能。",
    tags: ["Next.js", "MDX", "Tailwind CSS", "Pagefind"],
    demoUrl: "https://demo.example.com",
    repoUrl: "https://github.com",
    image: "gradient-4",
  },
];

const techStack = {
  frontend: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Vue.js"],
  backend: ["Node.js", "PostgreSQL", "Prisma", "Supabase", "GraphQL"],
  tools: ["Git", "Docker", "Figma", "VS Code", "Vercel"],
};

export default function ProjectsPage() {
  return (
    <div className="min-h-screen px-6 py-12">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">Projects</h1>
          <p className="text-muted-foreground text-lg">我构建的东西</p>
          <div className="mt-6 h-px w-24 mx-auto bg-gradient-to-r from-transparent via-primary to-transparent" />
        </div>

        {/* Projects */}
        <div className="space-y-24 mb-24">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className={`grid md:grid-cols-2 gap-8 items-center ${
                index % 2 === 1 ? "md:grid-flow-dense" : ""
              }`}
            >
              {/* Image */}
              <div className={`${index % 2 === 1 ? "md:col-start-2" : ""}`}>
                <div className="aspect-[4/3] bg-muted rounded-2xl overflow-hidden group">
                  <div
                    className={`w-full h-full transition-transform duration-500 group-hover:scale-105 ${
                      project.image === "gradient-1"
                        ? "bg-gradient-to-br from-blue-500/20 to-purple-500/20"
                        : project.image === "gradient-2"
                        ? "bg-gradient-to-br from-green-500/20 to-teal-500/20"
                        : project.image === "gradient-3"
                        ? "bg-gradient-to-br from-orange-500/20 to-red-500/20"
                        : "bg-gradient-to-br from-pink-500/20 to-rose-500/20"
                    }`}
                  />
                </div>
              </div>

              {/* Content */}
              <div className={`${index % 2 === 1 ? "md:col-start-1 md:row-start-1" : ""}`}>
                <span className="text-sm text-muted-foreground font-mono">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h2 className="font-serif text-2xl md:text-3xl font-bold mt-2 mb-4">
                  {project.title}
                </h2>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-muted rounded-full text-sm text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex items-center gap-4">
                  {project.demoUrl && (
                    <Link
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:opacity-90 transition-opacity"
                    >
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                      在线演示
                    </Link>
                  )}
                  {project.repoUrl && (
                    <Link
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 border border-border rounded-lg font-medium hover:bg-muted transition-colors"
                    >
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                      </svg>
                      源代码
                    </Link>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Tech Stack */}
        <div className="border-t border-border pt-16">
          <h2 className="font-serif text-2xl font-bold mb-8 text-center">Tech Stack</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {/* Frontend */}
            <div>
              <h3 className="font-medium mb-4 text-muted-foreground">前端</h3>
              <div className="flex flex-wrap gap-2">
                {techStack.frontend.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 bg-muted rounded-lg text-sm hover:border-primary border border-transparent transition-colors cursor-default"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Backend */}
            <div>
              <h3 className="font-medium mb-4 text-muted-foreground">后端</h3>
              <div className="flex flex-wrap gap-2">
                {techStack.backend.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 bg-muted rounded-lg text-sm hover:border-primary border border-transparent transition-colors cursor-default"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Tools */}
            <div>
              <h3 className="font-medium mb-4 text-muted-foreground">工具</h3>
              <div className="flex flex-wrap gap-2">
                {techStack.tools.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 bg-muted rounded-lg text-sm hover:border-primary border border-transparent transition-colors cursor-default"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
