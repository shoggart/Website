export default function Experience() {
  return (
    <div className="min-h-screen py-16">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-gradient">Professional Experience</h1>
          <p className="text-xl text-secondary max-w-2xl mx-auto">
            Building scalable software solutions and leading technical initiatives across diverse industries
          </p>
        </div>

        <div className="space-y-12">
          <div className="bg-muted/30 p-8 rounded-xl border border-border">
            <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start mb-6">
              <div>
                <h2 className="text-2xl font-bold mb-2 text-primary">Software Engineer II</h2>
                <h3 className="text-xl text-secondary mb-2">Technergetics</h3>
                <p className="text-secondary">Utica, New York</p>
              </div>
              <div className="mt-4 lg:mt-0">
                <span className="bg-primary/10 text-primary px-4 py-2 rounded-lg font-medium">
                  February 2023 - Present
                </span>
              </div>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8 mb-6">
              <div>
                <h4 className="font-semibold mb-3 text-accent">Key Achievements</h4>
                <ul className="space-y-2 text-secondary">
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    Improved test coverage by 30% across 50+ React modules
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    Reduced build errors by 25% in 100+ package monorepo
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    Processed millions of sensitive records monthly
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    Supported thousands of daily active users
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-3 text-accent">Technologies Used</h4>
                <div className="flex flex-wrap gap-2">
                  {['React', 'TypeScript', 'Jest', 'Node.js', 'xml2js', 'Testing Library'].map((tech) => (
                    <span key={tech} className="px-3 py-1 bg-primary/10 text-primary rounded-md text-sm">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-4 text-secondary">
              <p>
                <strong className="text-foreground">Enterprise Application Development:</strong> Designed and maintained 
                comprehensive unit and integration test suites for complex React components in a large-scale enterprise 
                application with over 50+ interactive modules, significantly improving test reliability.
              </p>
              <p>
                <strong className="text-foreground">User Experience Enhancement:</strong> Built dynamic, data-driven UI 
                logic with progress indicators and visual state cues that supported thousands of daily users, enhancing 
                usability and reducing user errors.
              </p>
              <p>
                <strong className="text-foreground">Data Security & Compliance:</strong> Developed a custom XML anonymization 
                tool in TypeScript to securely process millions of sensitive data records monthly, preserving structure 
                and formatting while ensuring compliance.
              </p>
              <p>
                <strong className="text-foreground">DevOps & Team Productivity:</strong> Resolved complex TypeScript and 
                module resolution issues in a monorepo with 100+ packages and 50+ developers, streamlining build processes 
                and improving overall developer productivity.
              </p>
            </div>
          </div>

          <div className="bg-muted/30 p-8 rounded-xl border border-border">
            <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start mb-6">
              <div>
                <h2 className="text-2xl font-bold mb-2 text-primary">Software Engineer</h2>
                <h3 className="text-xl text-secondary mb-2">Odins3</h3>
                <p className="text-secondary">Bothell, WA</p>
              </div>
              <div className="mt-4 lg:mt-0">
                <span className="bg-secondary/10 text-secondary px-4 py-2 rounded-lg font-medium">
                  February 2021 - January 2023
                </span>
              </div>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8 mb-6">
              <div>
                <h4 className="font-semibold mb-3 text-accent">Key Achievements</h4>
                <ul className="space-y-2 text-secondary">
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    Achieved 20% reduction in application load times
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    Maintained UI stability during biweekly releases
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    Improved developer efficiency across 80+ packages
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    Processed millions of sensitive records securely
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-3 text-accent">Technologies Used</h4>
                <div className="flex flex-wrap gap-2">
                  {['React', 'TypeScript', 'JavaScript', 'Jest', 'Node.js', 'xml2js'].map((tech) => (
                    <span key={tech} className="px-3 py-1 bg-secondary/10 text-secondary rounded-md text-sm">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-4 text-secondary">
              <p>
                <strong className="text-foreground">Component Architecture:</strong> Built modular, reusable front-end 
                components in React and TypeScript for a multi-feature product used by thousands of users, enabling 
                scalable and maintainable UI development.
              </p>
              <p>
                <strong className="text-foreground">Quality Assurance:</strong> Developed comprehensive unit and integration 
                tests with Jest and Testing Library, maintaining UI stability during biweekly release cycles in a 
                fast-paced environment.
              </p>
              <p>
                <strong className="text-foreground">Performance Optimization:</strong> Optimized frontend performance by 
                refactoring legacy components and implementing state-driven rendering, resulting in a 20% reduction in 
                load times.
              </p>
              <p>
                <strong className="text-foreground">Legacy Migration:</strong> Refactored legacy JavaScript codebases 
                into strongly typed TypeScript modules, reducing runtime errors and improving long-term code maintainability.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-16 text-center">
          <h2 className="text-2xl font-bold mb-8">Professional Impact</h2>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="bg-primary/10 p-6 rounded-lg">
              <div className="text-3xl font-bold text-primary mb-2">50+</div>
              <div className="text-sm text-secondary">React Modules Tested</div>
            </div>
            <div className="bg-accent/10 p-6 rounded-lg">
              <div className="text-3xl font-bold text-accent mb-2">30%</div>
              <div className="text-sm text-secondary">Test Coverage Improvement</div>
            </div>
            <div className="bg-primary/10 p-6 rounded-lg">
              <div className="text-3xl font-bold text-primary mb-2">25%</div>
              <div className="text-sm text-secondary">Build Error Reduction</div>
            </div>
            <div className="bg-accent/10 p-6 rounded-lg">
              <div className="text-3xl font-bold text-accent mb-2">Millions</div>
              <div className="text-sm text-secondary">Records Processed</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}