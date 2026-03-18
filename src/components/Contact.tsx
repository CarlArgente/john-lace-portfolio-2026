import { ExternalLink } from 'lucide-react'
import { portfolioData } from '../constant.js'

export function Contact() {
  const { resources } = portfolioData

  return (
    <section
      id="contact"
      className="py-20 px-4 sm:px-8 md:px-12 relative"
    >
      <div className="max-w-4xl mx-auto">
        {/* Section heading */}
        <div className="mb-16 text-center px-2">
          <h2 className="h2-cyber mb-4 text-[clamp(1.25rem,8.2vw,3.8rem)] leading-[0.95] tracking-[0.014em] sm:tracking-[0.04em]">LET'S WORK TOGETHER</h2>
          <div className="w-20 h-1 bg-accent shadow-neon mx-auto mb-8" />
          <p className="text-muted-foreground max-w-2xl mx-auto text-sm sm:text-base">
            Open to opportunities and collaborations. Reach out and let's build something great.
          </p>

          <div className="mt-6 flex justify-center">
            <a
              href={resources.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-cyber-secondary inline-flex items-center justify-center gap-2"
            >
              <ExternalLink className="w-4 h-4" />
              VIEW RESUME
            </a>
          </div>
        </div>


      </div>
    </section>
  )
}
