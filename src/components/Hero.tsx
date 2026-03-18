import { ArrowRight } from 'lucide-react'
import { Link as ScrollLink } from 'react-scroll'
import johnLaceImage from '../images/JohnLace.jpg'
import { portfolioData } from '../constant.js'

export function Hero() {
  const { hero } = portfolioData

  return (
    <section
      id="hero"
      className="min-h-screen flex items-start lg:items-center justify-center px-4 sm:px-8 md:px-12 pt-28 pb-12 sm:pt-32 sm:pb-16 lg:pt-20 lg:pb-0 relative overflow-x-hidden"
    >
      {/* Animated background grid */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-gradient-to-b from-accent via-transparent to-transparent opacity-20" />
      </div>

      <div className="max-w-6xl w-full mx-auto z-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-12 items-center">
          <div className="text-center lg:text-left">
            {/* Main heading with glitch effect */}
            <div className="mb-6 animate-flicker">
              <h1
                className="h1-cyber mb-4 animate-pulse text-[clamp(1.9rem,12vw,6.4rem)] leading-[0.9] tracking-[0.015em] sm:tracking-[0.045em]"
                data-text={hero.name}
              >
                {hero.name}
              </h1>
              <p className="text-accent text-base sm:text-lg md:text-xl tracking-widest font-mono mb-4">
                {hero.title}
              </p>
            </div>

            {/* Subtitle */}
            <p className="text-muted-foreground max-w-2xl mx-auto lg:mx-0 mb-8 text-base md:text-lg leading-relaxed">
              {hero.subtitle}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12 lg:mb-0">
              <ScrollLink
                to="projects"
                smooth={true}
                duration={500}
                className="btn-cyber cursor-pointer inline-flex items-center justify-center gap-2 group"
              >
                VIEW MY WORK
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </ScrollLink>

              <ScrollLink
                to="about"
                smooth={true}
                duration={500}
                className="btn-cyber-secondary cursor-pointer inline-flex items-center justify-center"
              >
                LEARN MORE
              </ScrollLink>
            </div>
          </div>

          {/* Hero image panel */}
          <div className="relative w-full max-w-md mx-auto lg:mx-0 lg:justify-self-end">
            <div className="absolute -left-3 top-8 w-full h-full border-2 border-accent-secondary opacity-50" />
            <div className="absolute -right-3 -top-3 w-full h-full border-2 border-accent opacity-60" />
            <div className="relative bg-card border-2 border-border p-2 shadow-neon-lg">
              <img
                src={johnLaceImage}
                alt="John Lace portrait"
                className="w-full h-[420px] sm:h-[480px] object-cover"
                style={{
                  clipPath: 'polygon(0 10px, 10px 0, calc(100% - 10px) 0, 100% 10px, 100% calc(100% - 10px), calc(100% - 10px) 100%, 10px 100%, 0 calc(100% - 10px))',
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-accent rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-accent rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  )
}
