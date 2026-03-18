import { portfolioData } from '../constant.js'

export function Projects() {
  const projects = portfolioData.featuredProjects

  return (
    <section
      id="projects"
      className="py-20 px-4 sm:px-8 md:px-12 relative"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section heading */}
        <div className="mb-16 relative z-10 px-2">
          <h2 className="h2-cyber mb-4 text-[clamp(1.05rem,7.2vw,3.8rem)] leading-[0.95] tracking-[0.012em] sm:tracking-[0.035em]">
            FEATURED PROJECTS
          </h2>
          <div className="w-20 h-1 bg-accent-secondary shadow-neon-secondary mb-8" />
          <p className="text-muted-foreground max-w-2xl text-sm sm:text-base">
            Showcase of my recent work demonstrating expertise in full-stack development,
            modern tooling, and best practices.
          </p>
        </div>

        {/* Projects grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={`${project.company}-${project.period}`}
              className="card-cyber group overflow-hidden transition-all duration-300"
            >
              <div className="relative">
                <p className="text-xs text-accent-secondary font-mono uppercase tracking-widest mb-3">
                  Featured Project {index + 1}
                </p>

                <h3 className="h3-cyber mb-2">{project.title}</h3>

                <p className="text-sm text-accent mb-1">
                  {project.company}
                </p>

                <p className="text-xs text-muted-foreground font-mono tracking-widest mb-4">
                  {project.period}
                </p>

                <ul className="space-y-2">
                  {project.highlights.map((highlight) => (
                    <li key={highlight} className="text-sm text-muted-foreground leading-relaxed flex gap-2">
                      <span className="text-accent mt-1">~</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
                </div>
              </div>
            
          ))}
        </div>
      </div>
    </section>
  )
}
