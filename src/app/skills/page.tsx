export default function Skills() {
  const skillCategories = [
    {
      title: "Programming Languages",
      icon: "💻",
      color: "primary",
      skills: [
        { name: "TypeScript", level: 95 },
        { name: "JavaScript", level: 95 },
        { name: "Python", level: 90 },
        { name: "C", level: 75 },
        { name: "Bash", level: 80 }
      ]
    },
    {
      title: "Frontend Development",
      icon: "🎨",
      color: "accent",
      skills: [
        { name: "React", level: 95 },
        { name: "Next.js", level: 85 },
        { name: "HTML/CSS", level: 90 },
        { name: "Tailwind CSS", level: 85 },
        { name: "Component Libraries", level: 90 }
      ]
    },
    {
      title: "Backend & APIs",
      icon: "⚙️",
      color: "primary",
      skills: [
        { name: "Node.js", level: 90 },
        { name: "Express", level: 85 },
        { name: "REST APIs", level: 90 },
        { name: "XML/JSON Processing", level: 95 },
        { name: "xml2js", level: 90 }
      ]
    },
    {
      title: "Testing & Quality",
      icon: "🧪",
      color: "accent",
      skills: [
        { name: "Jest", level: 95 },
        { name: "React Testing Library", level: 95 },
        { name: "Unit Testing", level: 95 },
        { name: "Integration Testing", level: 90 },
        { name: "Test-Driven Development", level: 85 }
      ]
    },
    {
      title: "Data Science & ML",
      icon: "📊",
      color: "primary",
      skills: [
        { name: "PyTorch", level: 80 },
        { name: "Machine Learning", level: 85 },
        { name: "Neural Networks", level: 80 },
        { name: "Data Processing", level: 90 },
        { name: "Statistical Analysis", level: 85 }
      ]
    },
    {
      title: "Tools & DevOps",
      icon: "🛠️",
      color: "accent",
      skills: [
        { name: "Git", level: 95 },
        { name: "Docker", level: 80 },
        { name: "VS Code", level: 95 },
        { name: "Monorepo Workflows", level: 90 },
        { name: "CI/CD", level: 80 }
      ]
    }
  ];

  const getColorClass = (color: string, type: 'bg' | 'text' | 'border') => {
    if (color === 'primary') {
      return type === 'bg' ? 'bg-primary' : type === 'text' ? 'text-primary' : 'border-primary';
    }
    return type === 'bg' ? 'bg-accent' : type === 'text' ? 'text-accent' : 'border-accent';
  };

  return (
    <div className="min-h-screen py-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-gradient">Technical Skills</h1>
          <p className="text-xl text-secondary max-w-2xl mx-auto">
            Comprehensive expertise across the full software development lifecycle
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {skillCategories.map((category, index) => (
            <div key={index} className="bg-muted/30 p-8 rounded-xl border border-border">
              <div className="flex items-center gap-3 mb-6">
                <span className="text-2xl">{category.icon}</span>
                <h2 className={`text-2xl font-bold ${getColorClass(category.color, 'text')}`}>
                  {category.title}
                </h2>
              </div>
              
              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium text-foreground">{skill.name}</span>
                      <span className="text-sm text-secondary">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-border rounded-full h-2">
                      <div
                        className={`h-2 rounded-full transition-all duration-1000 ${getColorClass(category.color, 'bg')}`}
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-8">Professional Expertise</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3">Quality Assurance</h3>
              <p className="text-secondary">
                Expert in building comprehensive test suites with Jest and Testing Library. 
                Improved test coverage by 30% in enterprise applications.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3">Performance Optimization</h3>
              <p className="text-secondary">
                Specialized in frontend performance tuning, achieving 20% load time reductions 
                through strategic refactoring and state management.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3">Data Processing</h3>
              <p className="text-secondary">
                Advanced experience in XML/JSON processing and data pipeline development, 
                handling millions of records with security and compliance focus.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-muted/30 p-8 rounded-xl border border-border">
          <h2 className="text-2xl font-bold text-center mb-8">Development Philosophy</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-4 text-primary">Code Quality Principles</h3>
              <ul className="space-y-3 text-secondary">
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  Write maintainable, self-documenting code
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  Comprehensive test coverage for reliability
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  Performance-first optimization strategies
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  Security-conscious development practices
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4 text-accent">Team Collaboration</h3>
              <ul className="space-y-3 text-secondary">
                <li className="flex items-start gap-2">
                  <span className="text-accent mt-1">•</span>
                  Effective code review and mentoring
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent mt-1">•</span>
                  Clear technical documentation
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent mt-1">•</span>
                  Agile development methodologies
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent mt-1">•</span>
                  Cross-functional team communication
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 text-center">
          <h2 className="text-2xl font-bold mb-4">Continuous Learning</h2>
          <p className="text-secondary mb-8 max-w-2xl mx-auto">
            Technology evolves rapidly, and I&apos;m committed to staying current with the latest 
            tools, frameworks, and best practices in software engineering and data science.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {['Next.js 15', 'React 18', 'TypeScript 5', 'Jest 29', 'PyTorch 2.0', 'Docker'].map((tech) => (
              <span key={tech} className="px-4 py-2 bg-primary/10 text-primary rounded-lg font-medium">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}