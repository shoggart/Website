export default function Contact() {
  return (
    <div className="min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-gradient">Get In Touch</h1>
          <p className="text-xl text-secondary max-w-2xl mx-auto">
            I&apos;m always interested in discussing new opportunities, collaborating on projects, 
            or sharing insights about software engineering and data science
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <div>
            <h2 className="text-2xl font-bold mb-6">Let&apos;s Connect</h2>
            <div className="space-y-4 text-secondary">
              <p>
                Whether you&apos;re looking for a software engineer with expertise in full-stack development 
                and data science, or you&apos;d like to discuss technology trends and best practices, 
                I&apos;d love to hear from you.
              </p>
              <p>
                I&apos;m particularly interested in opportunities that involve:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Enterprise-scale React/TypeScript applications</li>
                <li>Data processing and machine learning projects</li>
                <li>Test automation and quality assurance initiatives</li>
                <li>Technical leadership and mentoring roles</li>
                <li>Complex problem-solving in fast-paced environments</li>
              </ul>
            </div>
          </div>

          <div className="bg-muted/30 p-8 rounded-xl border border-border">
            <h3 className="text-xl font-semibold mb-6">Professional Links</h3>
            <div className="space-y-4">
              <a 
                href="https://linkedin.com/in/spencer-hoggart" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 bg-background/50 rounded-lg border border-border hover:border-primary transition-colors group"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <svg className="w-6 h-6 text-primary" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.338 16.338H13.67V12.16c0-.995-.017-2.277-1.387-2.277-1.39 0-1.601 1.086-1.601 2.207v4.248H8.014v-8.59h2.559v1.174h.037c.356-.675 1.227-1.387 2.526-1.387 2.703 0 3.203 1.778 3.203 4.092v4.711zM5.005 6.575a1.548 1.548 0 11-.003-3.096 1.548 1.548 0 01.003 3.096zm-1.337 9.763H6.34v-8.59H3.667v8.59zM17.668 1H2.328C1.595 1 1 1.581 1 2.298v15.403C1 18.418 1.595 19 2.328 19h15.34c.734 0 1.332-.582 1.332-1.299V2.298C19 1.581 18.402 1 17.668 1z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground group-hover:text-primary transition-colors">LinkedIn</h4>
                  <p className="text-sm text-secondary">Connect professionally</p>
                </div>
              </a>

              <div className="flex items-center gap-4 p-4 bg-background/50 rounded-lg border border-border">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">Location</h4>
                  <p className="text-sm text-secondary">Open to remote opportunities</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-16">
          <h2 className="text-2xl font-bold text-center mb-8">What I&apos;m Looking For</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-muted/30 p-6 rounded-xl border border-border text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-3 text-primary">Team Leadership</h3>
              <p className="text-secondary text-sm">
                Technical leadership roles where I can mentor developers and drive architectural decisions
              </p>
            </div>
            <div className="bg-muted/30 p-6 rounded-xl border border-border text-center">
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-3 text-accent">Data-Driven Products</h3>
              <p className="text-secondary text-sm">
                Positions combining software engineering with data science and machine learning applications
              </p>
            </div>
            <div className="bg-muted/30 p-6 rounded-xl border border-border text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-3 text-primary">High-Impact Projects</h3>
              <p className="text-secondary text-sm">
                Challenging projects with significant scale and complexity that push technical boundaries
              </p>
            </div>
          </div>
        </div>

        <div className="text-center bg-muted/30 p-8 rounded-xl border border-border">
          <h2 className="text-2xl font-bold mb-4">Ready to Collaborate?</h2>
          <p className="text-secondary mb-6 max-w-2xl mx-auto">
            I&apos;m actively exploring new opportunities and would love to discuss how my experience 
            in full-stack development, data science, and test automation can contribute to your team&apos;s success.
          </p>
          <a 
            href="https://linkedin.com/in/spencer-hoggart" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white px-8 py-3 rounded-lg transition-colors font-medium"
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