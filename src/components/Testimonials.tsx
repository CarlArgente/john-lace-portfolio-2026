import { Star } from 'lucide-react'
import { portfolioData } from '../constant.js'

export function Testimonials() {
  const testimonials = portfolioData.testimonials

  return (
    <section
      id="testimonials"
      className="py-20 px-4 sm:px-8 md:px-12 relative"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section heading */}
        <div className="mb-16 text-center px-2">
          <h2 className="h2-cyber mb-4 text-[clamp(1.2rem,8vw,3.8rem)] leading-[0.95] tracking-[0.013em] sm:tracking-[0.038em]">WHAT PEOPLE SAY</h2>
          <div className="w-20 h-1 bg-accent-secondary shadow-neon-secondary mx-auto mb-8" />
          <p className="text-muted-foreground max-w-2xl mx-auto text-sm sm:text-base">
            What my colleagues and clients have to say about working together.
          </p>
        </div>

        {/* Testimonials carousel/grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.name}
              className="card-cyber space-y-4 hover:shadow-neon-lg transition-all duration-300 group"
            >
              {/* Rating stars */}
              <div className="flex gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-accent-secondary text-accent-secondary"
                  />
                ))}
              </div>

              {/* Quote */}
              <p className="text-foreground leading-relaxed italic">"{testimonial.quote}"</p>

              {/* Author */}
              <div className="pt-4 border-t border-border">
                <h4 className="font-mono font-bold text-accent">{testimonial.name}</h4>
                <p className="text-xs text-muted-foreground mt-1">
                  {testimonial.role}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Call to action */}
        <div className="mt-16 p-8 card-cyber text-center hover:shadow-neon-lg transition-all duration-300">
          <h3 className="h3-cyber mb-4">READY TO WORK TOGETHER?</h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Let's create something amazing. Whether you have a project in mind or just want to chat about technology,
            I'd love to hear from you!
          </p>
          <a
            href="#contact"
            className="btn-cyber inline-flex gap-2"
          >
            GET IN TOUCH
          </a>
        </div>
      </div>
    </section>
  )
}
