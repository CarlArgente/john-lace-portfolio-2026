import { portfolioData } from '../constant.js'

export function About() {
  const { about } = portfolioData

  return (
    <section
      id="about"
      className="py-20 px-4 sm:px-8 md:px-12 relative"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section heading */}
        <div className="mb-16 px-2">
          <h2 className="h2-cyber mb-4 text-[clamp(1.3rem,8.5vw,3.8rem)] leading-[0.95] tracking-[0.015em] sm:tracking-[0.04em]">ABOUT ME</h2>
          <div className="w-20 h-1 bg-accent-tertiary shadow-neon-tertiary mb-8" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* About content */}
          <div className="space-y-6">
            <p className="text-muted-foreground leading-relaxed">
              {about.profileDescription}
            </p>
          </div>

          {/* Skills and tools */}
          <div className="space-y-6">
            <div className="card-cyber">
              <h3 className="h3-cyber mb-4">SKILLS & QUALIFICATIONS</h3>
              <ul className="space-y-3">
                {about.skillsAndQualifications.map((skill) => (
                  <li key={skill} className="text-sm text-muted-foreground leading-relaxed flex gap-2">
                    <span className="text-accent">-</span>
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="card-cyber">
              <h3 className="h3-cyber mb-4">TOOLS</h3>
              <div className="flex flex-wrap gap-3">
                {about.tools.map((tool) => (
                  <span
                    key={tool}
                    className="px-3 py-2 border border-accent text-accent text-xs font-mono uppercase tracking-wider"
                    style={{
                      clipPath: 'polygon(0 3px, 3px 0, calc(100% - 3px) 0, 100% 3px, 100% calc(100% - 3px), calc(100% - 3px) 100%, 3px 100%, 0 calc(100% - 3px))',
                    }}
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
