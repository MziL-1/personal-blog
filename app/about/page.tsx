import Link from "next/link";

const experiences = [
  {
    year: "2023 - 至今",
    title: "高级前端工程师",
    company: "星辰科技",
    description: "负责公司核心产品的前端架构设计，带领 5 人团队完成多个重要项目。推动技术栈从 Vue 2 迁移至 Next.js，提升页面性能 40%。",
  },
  {
    year: "2021 - 2023",
    title: "前端工程师",
    company: "云帆数据",
    description: "参与数据可视化平台的开发，使用 D3.js 和 ECharts 实现复杂图表。优化构建流程，将打包时间从 3 分钟缩短至 45 秒。",
  },
  {
    year: "2019 - 2021",
    title: "初级前端工程师",
    company: "微光创意",
    description: "负责多个企业官网和电商平台的开发。深入学习 React 生态系统，积累了丰富的组件开发经验。",
  },
  {
    year: "2015 - 2019",
    title: "计算机科学学士",
    company: "浙江大学",
    description: "主修计算机科学与技术，GPA 3.8/4.0。在校期间参与开源项目，获得 ACM 程序设计竞赛省级银奖。",
  },
];

const skills = {
  frontend: [
    { name: "React / Next.js", level: 95 },
    { name: "TypeScript", level: 90 },
    { name: "Tailwind CSS", level: 95 },
    { name: "Vue.js", level: 75 },
  ],
  backend: [
    { name: "Node.js", level: 80 },
    { name: "PostgreSQL", level: 70 },
    { name: "GraphQL", level: 75 },
  ],
  other: [
    { name: "Git / CI/CD", level: 85 },
    { name: "Docker", level: 70 },
    { name: "Figma", level: 80 },
  ],
};

export default function AboutPage() {
  return (
    <div className="min-h-screen px-6 py-12">
      <div className="max-w-4xl mx-auto">
        {/* Hero Section */}
        <section className="text-center mb-20">
          {/* Avatar */}
          <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
            <span className="text-4xl font-serif font-bold text-primary">L</span>
          </div>

          {/* Name */}
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">林逸晨</h1>

          {/* Bio */}
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-6">
            热爱技术的前端工程师，专注于构建高性能、可访问的 Web 应用。
            相信好的代码不仅要能运行，还要易于理解和维护。
          </p>

          {/* Social Links */}
          <div className="flex items-center justify-center gap-4">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full border border-border hover:bg-muted transition-colors"
              aria-label="GitHub"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full border border-border hover:bg-muted transition-colors"
              aria-label="Twitter"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
            </a>
            <a
              href="mailto:hello@example.com"
              className="p-3 rounded-full border border-border hover:bg-muted transition-colors"
              aria-label="Email"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </a>
          </div>
        </section>

        {/* About Text */}
        <section className="mb-20">
          <h2 className="font-serif text-2xl font-bold mb-6">关于我</h2>
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              我是一名有 5 年经验的前端工程师，目前就职于星辰科技，专注于构建高性能的 Web 应用。
              我热爱开源社区，是多个开源项目的贡献者，包括 Next.js 和 Tailwind CSS。
            </p>
            <p>
              在工作之余，我喜欢写技术博客，分享我在前端开发中的经验和思考。
              我相信知识分享是技术进步的重要推动力。
            </p>
            <blockquote className="border-l-4 border-primary pl-4 italic my-6">
              "代码是写给人看的，只是顺便让机器执行。" —— Donald Knuth
            </blockquote>
            <p>
              除了编程，我还喜欢摄影、阅读和旅行。这些爱好帮助我保持创造力，
              从不同角度思考问题。
            </p>
          </div>
        </section>

        {/* Experience Timeline */}
        <section className="mb-20">
          <h2 className="font-serif text-2xl font-bold mb-8">职业经历</h2>
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-4 top-0 bottom-0 w-px bg-border" />

            {/* Timeline Items */}
            <div className="space-y-8">
              {experiences.map((exp, index) => (
                <div key={index} className="relative pl-12">
                  {/* Dot */}
                  <div className="absolute left-0 top-1 w-8 h-8 rounded-full bg-primary/10 border-2 border-primary flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                  </div>

                  {/* Content */}
                  <div className="animate-fade-in-up" style={{ animationDelay: `${index * 100}ms` }}>
                    <span className="text-sm text-primary font-medium">{exp.year}</span>
                    <h3 className="font-serif text-xl font-semibold mt-1">{exp.title}</h3>
                    <p className="text-muted-foreground font-medium">{exp.company}</p>
                    <p className="text-muted-foreground mt-2 leading-relaxed">{exp.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Skills */}
        <section className="mb-20">
          <h2 className="font-serif text-2xl font-bold mb-8">技能</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {/* Frontend */}
            <div>
              <h3 className="font-medium mb-4 text-muted-foreground">前端</h3>
              <div className="space-y-3">
                {skills.frontend.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between text-sm mb-1">
                      <span>{skill.name}</span>
                      <span className="text-muted-foreground">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-primary to-secondary rounded-full transition-all duration-1000"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Backend */}
            <div>
              <h3 className="font-medium mb-4 text-muted-foreground">后端</h3>
              <div className="space-y-3">
                {skills.backend.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between text-sm mb-1">
                      <span>{skill.name}</span>
                      <span className="text-muted-foreground">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-primary to-secondary rounded-full transition-all duration-1000"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Other */}
            <div>
              <h3 className="font-medium mb-4 text-muted-foreground">其他</h3>
              <div className="space-y-3">
                {skills.other.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between text-sm mb-1">
                      <span>{skill.name}</span>
                      <span className="text-muted-foreground">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-primary to-secondary rounded-full transition-all duration-1000"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section className="text-center py-12 border-t border-border">
          <h2 className="font-serif text-2xl font-bold mb-4">Get in Touch</h2>
          <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
            如果你有任何问题，或者想讨论技术话题，欢迎随时联系我。
            我很乐意与志同道合的朋友交流。
          </p>
          <Link
            href="mailto:hello@example.com"
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:opacity-90 transition-opacity"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            hello@example.com
          </Link>
        </section>
      </div>
    </div>
  );
}
