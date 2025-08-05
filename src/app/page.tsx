import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="text-gradient">Spencer Hoggart</span>
          </h1>
          <p className="text-2xl md:text-3xl text-secondary mb-8 font-light">
            Software Engineer & Data Scientist
          </p>
          <p className="text-lg text-secondary max-w-3xl mx-auto leading-relaxed mb-12">
            Detail-oriented software engineer with expertise in full-stack development, data processing, 
            and test automation. Building scalable applications with React, TypeScript, and modern data science tools.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link 
              href="/about" 
              className="bg-primary hover:bg-primary-dark text-white px-8 py-3 rounded-lg transition-colors font-medium"
            >
              Learn More About Me
            </Link>
            <a 
              href="https://linkedin.com/in/spencer-hoggart" 
              target="_blank" 
              rel="noopener noreferrer"
              className="border border-primary text-primary hover:bg-primary hover:text-white px-8 py-3 rounded-lg transition-colors font-medium"
            >
              View LinkedIn
            </a>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-muted/50 p-8 rounded-xl border border-border hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold mb-3">Full-Stack Development</h3>
            <p className="text-secondary">
              Expert in React, TypeScript, and Node.js with experience building enterprise-scale applications 
              serving thousands of users.
            </p>
          </div>

          <div className="bg-muted/50 p-8 rounded-xl border border-border hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold mb-3">Data Science & ML</h3>
            <p className="text-secondary">
              MSE in Data Science from UPenn with hands-on experience in machine learning, neural networks, 
              and processing large datasets.
            </p>
          </div>

          <div className="bg-muted/50 p-8 rounded-xl border border-border hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold mb-3">Test Automation</h3>
            <p className="text-secondary">
              Specialized in building comprehensive test suites with Jest and Testing Library, 
              improving code reliability and team productivity.
            </p>
          </div>
        </div>

        <div className="text-center">
          <h2 className="text-3xl font-bold mb-8">Recent Highlights</h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="text-left">
              <h3 className="text-xl font-semibold mb-2 text-primary">Software Engineer II at Technergetics</h3>
              <p className="text-secondary mb-4">February 2023 - Present</p>
              <p className="text-foreground">
                Leading development of enterprise-scale React applications with 50+ modules, 
                improving test coverage by 30% and reducing build errors by 25% in a 100+ package monorepo.
              </p>
            </div>
            <div className="text-left">
              <h3 className="text-xl font-semibold mb-2 text-accent">Data Science Master&apos;s Degree</h3>
              <p className="text-secondary mb-4">University of Pennsylvania, 2025</p>
              <p className="text-foreground">
                Completed rigorous Ivy League curriculum covering machine learning, big data analytics, 
                AI, and network science with a 3.87 GPA.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
