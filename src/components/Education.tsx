import { Calendar } from 'lucide-react'
import { portfolioData } from '../constant.js'

export function Education() {
  const education = portfolioData.education

  return (
    <section
      id="education"
      className="py-20 px-4 sm:px-8 md:px-12 relative"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section heading */}
        <div className="mb-16 px-2">
          <h2 className="h2-cyber mb-4 text-[clamp(0.95rem,6.8vw,3.5rem)] leading-[0.95] tracking-[0.01em] sm:tracking-[0.03em]">EDUCATION & CERTIFICATIONS</h2>
          <div className="w-20 h-1 bg-accent shadow-neon mb-8" />
        </div>

        <div>
          <div className="flex items-center gap-3 mb-8">
            <Calendar className="w-6 h-6 text-accent-secondary" />
            <h3 className="h3-cyber">ACADEMIC BACKGROUND</h3>
          </div>

          <div className="space-y-6">
            {education.map((item, index) => (
              <div
                key={`${item.school}-${item.period}`}
                className="card-cyber hover:shadow-neon-lg transition-all duration-300 group"
              >
                {index !== education.length - 1 && (
                  <div className="absolute left-8 top-full w-1 h-12 bg-gradient-to-b from-accent to-transparent" />
                )}

                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-4 h-4 rounded-full bg-accent shadow-neon mt-1" />
                  </div>

                  <div className="flex-1">
                    <p className="text-xs text-accent-secondary font-mono tracking-widest mb-2">
                      {item.level} | {item.period}
                    </p>
                    <h4 className="text-lg font-heading font-bold text-foreground mb-1">
                      {item.degree}
                    </h4>
                    <p className="text-sm text-accent mb-2">{item.school}</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
