export default function About() {
  return (
    <div className="min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-gradient">About Me</h1>
          <p className="text-xl text-secondary max-w-2xl mx-auto">
            Passionate about building scalable software solutions and extracting insights from complex data
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <div>
            <h2 className="text-2xl font-bold mb-6">My Journey</h2>
            <div className="space-y-4 text-secondary">
              <p>
                I&apos;m a detail-oriented software engineer with a unique blend of technical expertise spanning 
                full-stack development, data science, and test automation. My journey in technology has been 
                driven by a passion for building robust, scalable solutions that make a real impact.
              </p>
              <p>
                Currently working as a Software Engineer II at Technergetics, I lead the development of 
                enterprise-scale React applications with over 50 interactive modules, serving thousands of 
                daily users. My work focuses on creating maintainable, well-tested codebases that stand the 
                test of time.
              </p>
              <p>
                My academic background is equally diverse, with a Master&apos;s in Data Science from the University 
                of Pennsylvania, a Computer Science degree with AI specialization from the University of London, 
                and a Physics degree from the University of Washington. This multidisciplinary foundation gives 
                me a unique perspective on problem-solving.
              </p>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-6">What Drives Me</h2>
            <div className="space-y-4 text-secondary">
              <p>
                I believe in the power of clean, maintainable code and comprehensive testing. Having worked 
                in large monorepos with 100+ packages and 50+ developers, I understand the importance of 
                scalable architecture and developer productivity.
              </p>
              <p>
                My experience with data processing is extensive - I&apos;ve built XML anonymization tools that 
                securely process millions of sensitive records monthly, and engineered persistent, idempotent 
                mapping logic for document processing pipelines used across multiple projects.
              </p>
              <p>
                Beyond the technical aspects, I&apos;m passionate about mentoring fellow developers and contributing 
                to team efficiency. I&apos;ve successfully reduced build errors by 25% and improved test coverage 
                by 30% in my current role, demonstrating my commitment to code quality and team productivity.
              </p>
            </div>
          </div>
        </div>

        <div className="mb-16">
          <h2 className="text-2xl font-bold mb-8 text-center">Core Competencies</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-muted/50 p-6 rounded-lg border border-border">
              <h3 className="font-semibold mb-3 text-primary">Frontend Development</h3>
              <ul className="text-sm text-secondary space-y-1">
                <li>React & TypeScript</li>
                <li>Component Architecture</li>
                <li>State Management</li>
                <li>Performance Optimization</li>
              </ul>
            </div>
            <div className="bg-muted/50 p-6 rounded-lg border border-border">
              <h3 className="font-semibold mb-3 text-primary">Backend & Data</h3>
              <ul className="text-sm text-secondary space-y-1">
                <li>Node.js & Express</li>
                <li>Python Scripting</li>
                <li>XML/JSON Processing</li>
                <li>Data Pipelines</li>
              </ul>
            </div>
            <div className="bg-muted/50 p-6 rounded-lg border border-border">
              <h3 className="font-semibold mb-3 text-accent">Testing & Quality</h3>
              <ul className="text-sm text-secondary space-y-1">
                <li>Jest & Testing Library</li>
                <li>Unit & Integration Tests</li>
                <li>Test-Driven Development</li>
                <li>Code Coverage</li>
              </ul>
            </div>
            <div className="bg-muted/50 p-6 rounded-lg border border-border">
              <h3 className="font-semibold mb-3 text-accent">Data Science</h3>
              <ul className="text-sm text-secondary space-y-1">
                <li>Machine Learning</li>
                <li>Neural Networks</li>
                <li>PyTorch</li>
                <li>Data Analytics</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="text-center bg-muted/30 p-8 rounded-xl border border-border">
          <h2 className="text-2xl font-bold mb-4">Let&apos;s Connect</h2>
          <p className="text-secondary mb-6">
            I&apos;m always interested in discussing new opportunities, collaborating on interesting projects, 
            or simply talking about technology and software engineering best practices.
          </p>
          <a 
            href="https://linkedin.com/in/spencer-hoggart" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white px-6 py-3 rounded-lg transition-colors"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M16.338 16.338H13.67V12.16c0-.995-.017-2.277-1.387-2.277-1.39 0-1.601 1.086-1.601 2.207v4.248H8.014v-8.59h2.559v1.174h.037c.356-.675 1.227-1.387 2.526-1.387 2.703 0 3.203 1.778 3.203 4.092v4.711zM5.005 6.575a1.548 1.548 0 11-.003-3.096 1.548 1.548 0 01.003 3.096zm-1.337 9.763H6.34v-8.59H3.667v8.59zM17.668 1H2.328C1.595 1 1 1.581 1 2.298v15.403C1 18.418 1.595 19 2.328 19h15.34c.734 0 1.332-.582 1.332-1.299V2.298C19 1.581 18.402 1 17.668 1z" clipRule="evenodd" />
            </svg>
            Connect on LinkedIn
          </a>
        </div>
      </div>
    </div>
  );
}