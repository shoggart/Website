export default function Education() {
  return (
    <div className="min-h-screen py-16">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-gradient">Education</h1>
          <p className="text-xl text-secondary max-w-2xl mx-auto">
            A multidisciplinary academic foundation spanning data science, computer science, and physics
          </p>
        </div>

        <div className="space-y-12">
          <div className="bg-muted/30 p-8 rounded-xl border border-border">
            <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start mb-6">
              <div className="flex-1">
                <h2 className="text-2xl font-bold mb-2 text-primary">Master&apos;s of Science in Engineering in Data Science</h2>
                <h3 className="text-xl text-secondary mb-2">University of Pennsylvania</h3>
                <p className="text-secondary">Philadelphia, PA</p>
              </div>
              <div className="mt-4 lg:mt-0 lg:text-right">
                <span className="bg-primary/10 text-primary px-4 py-2 rounded-lg font-medium block mb-2">
                  2025
                </span>
                <span className="text-accent font-semibold">GPA: 3.87</span>
              </div>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8 mb-6">
              <div>
                <h4 className="font-semibold mb-3 text-accent">Program Highlights</h4>
                <ul className="space-y-2 text-secondary">
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    Rigorous Ivy League curriculum
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    10 course units over 1.5 years
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    Fully online program format
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    Industry-focused curriculum
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-3 text-accent">Core Areas</h4>
                <div className="flex flex-wrap gap-2">
                  {['Machine Learning', 'Big Data Analytics', 'Statistics', 'AI', 'Network Science', 'Python'].map((area) => (
                    <span key={area} className="px-3 py-1 bg-primary/10 text-primary rounded-md text-sm">
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <p className="text-secondary leading-relaxed">
              Completed the University of Pennsylvania&apos;s Master of Science in Engineering in Data Science (MSE-DS) 
              Online program, mastering data science, machine learning, and big data analytics through a rigorous 
              Ivy League curriculum. The program included foundational programming and mathematics, core machine learning 
              and statistics courses, and specialized electives in artificial intelligence and network science, 
              providing cutting-edge skills for data-driven roles in technology and engineering.
            </p>
          </div>

          <div className="bg-muted/30 p-8 rounded-xl border border-border">
            <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start mb-6">
              <div className="flex-1">
                <h2 className="text-2xl font-bold mb-2 text-primary">Bachelor of Science in Computer Science</h2>
                <h3 className="text-xl text-secondary mb-2">University of London</h3>
                <p className="text-secondary mb-2">London, United Kingdom</p>
                <p className="text-sm text-accent">Minor in Machine Learning & Artificial Intelligence</p>
              </div>
              <div className="mt-4 lg:mt-0 lg:text-right">
                <span className="bg-secondary/10 text-secondary px-4 py-2 rounded-lg font-medium block mb-2">
                  2023
                </span>
                <span className="text-accent font-semibold">First Class Honors (4.0)</span>
              </div>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8 mb-6">
              <div>
                <h4 className="font-semibold mb-3 text-accent">Academic Excellence</h4>
                <ul className="space-y-2 text-secondary">
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    23 courses (360 credit hours)
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    Three-year intensive program
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    Hands-on project portfolio
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    Industry-standard tools focus
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-3 text-accent">Technical Skills</h4>
                <div className="flex flex-wrap gap-2">
                  {['Python', 'C++', 'JavaScript', 'Neural Networks', 'Data Visualization', 'Web Development'].map((skill) => (
                    <span key={skill} className="px-3 py-1 bg-secondary/10 text-secondary rounded-md text-sm">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <p className="text-secondary leading-relaxed">
              Graduated with First Class Honors from the University of London&apos;s Bachelor of Science in Computer Science 
              program with a specialization in Machine Learning and Artificial Intelligence. The comprehensive curriculum 
              covered advanced programming concepts, machine learning algorithms, neural networks, and data science through 
              extensive hands-on projects including web and mobile applications and complex data visualizations.
            </p>
          </div>

          <div className="bg-muted/30 p-8 rounded-xl border border-border">
            <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start mb-6">
              <div className="flex-1">
                <h2 className="text-2xl font-bold mb-2 text-primary">Bachelor of Science in Physics</h2>
                <h3 className="text-xl text-secondary mb-2">University of Washington, Seattle</h3>
                <p className="text-secondary mb-2">Seattle, WA</p>
                <p className="text-sm text-accent">Minor in Mathematics</p>
              </div>
              <div className="mt-4 lg:mt-0">
                <span className="bg-accent/10 text-accent px-4 py-2 rounded-lg font-medium">
                  2016
                </span>
              </div>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8 mb-6">
              <div>
                <h4 className="font-semibold mb-3 text-accent">Specialization</h4>
                <ul className="space-y-2 text-secondary">
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    Comprehensive Physics focus
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    Advanced mathematical modeling
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    Analytical problem-solving
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    Research methodology
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-3 text-accent">Core Studies</h4>
                <div className="flex flex-wrap gap-2">
                  {['Classical Mechanics', 'Quantum Physics', 'Mathematical Modeling', 'Statistical Analysis'].map((subject) => (
                    <span key={subject} className="px-3 py-1 bg-accent/10 text-accent rounded-md text-sm">
                      {subject}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <p className="text-secondary leading-relaxed">
              Earned a Bachelor of Science in Physics with a minor in Mathematics from the University of Washington, Seattle. 
              The program provided a strong foundation in analytical problem-solving through rigorous coursework in classical 
              mechanics, quantum physics, and advanced mathematical modeling, building essential skills for tackling complex 
              technical challenges in scientific and engineering domains.
            </p>
          </div>
        </div>

        <div className="mt-16 text-center">
          <h2 className="text-2xl font-bold mb-8">Academic Timeline</h2>
          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-border"></div>
            <div className="space-y-8">
              <div className="flex items-center">
                <div className="flex-1 text-right pr-8">
                  <h3 className="font-semibold">MSE Data Science</h3>
                  <p className="text-secondary text-sm">University of Pennsylvania</p>
                </div>
                <div className="w-4 h-4 bg-primary rounded-full border-4 border-background z-10"></div>
                <div className="flex-1 pl-8">
                  <span className="text-primary font-semibold">2025</span>
                </div>
              </div>
              <div className="flex items-center">
                <div className="flex-1 text-right pr-8">
                  <span className="text-secondary font-semibold">2023</span>
                </div>
                <div className="w-4 h-4 bg-secondary rounded-full border-4 border-background z-10"></div>
                <div className="flex-1 pl-8">
                  <h3 className="font-semibold">BS Computer Science</h3>
                  <p className="text-secondary text-sm">University of London</p>
                </div>
              </div>
              <div className="flex items-center">
                <div className="flex-1 text-right pr-8">
                  <h3 className="font-semibold">BS Physics</h3>
                  <p className="text-secondary text-sm">University of Washington</p>
                </div>
                <div className="w-4 h-4 bg-accent rounded-full border-4 border-background z-10"></div>
                <div className="flex-1 pl-8">
                  <span className="text-accent font-semibold">2016</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}