import {
  Linkedin,
  Mail,
  Facebook,
} from 'lucide-react'
import { portfolioData } from '../constant.js'

interface SocialLink {
  name: string
  url: string
  icon: React.ReactNode
  color: string
}

const socialLinks: SocialLink[] = [
  {
    name: 'LinkedIn',
    url: portfolioData.resources.linkedin,
    icon: <Linkedin className="w-6 h-6" />,
    color: 'hover:text-accent-tertiary hover:shadow-neon-tertiary',
  },
  {
    name: 'Facebook',
    url: portfolioData.resources.facebook,
    icon: <Facebook className="w-6 h-6" />,
    color: 'hover:text-accent-tertiary hover:shadow-neon-tertiary',
  },
  {
    name: 'Email',
    url: `mailto:${portfolioData.resources.email}`,
    icon: <Mail className="w-6 h-6" />,
    color: 'hover:text-accent hover:shadow-neon',
  },
]

export function SocialLinks() {
  return (
    <section
      id="social"
      className="py-20 px-4 sm:px-8 md:px-12 relative"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section heading */}
        <div className="mb-16 text-center px-2">
          <h2 className="h2-cyber mb-4 text-[clamp(1.15rem,7.6vw,3.8rem)] leading-[0.95] tracking-[0.012em] sm:tracking-[0.035em]">CONNECT WITH ME</h2>
          <div className="w-20 h-1 bg-accent shadow-neon mx-auto mb-8" />
          <p className="text-muted-foreground max-w-2xl mx-auto text-sm sm:text-base">
            Follow me on social platforms to stay updated with my latest projects, insights, and
            thoughts on web development.
          </p>
        </div>

        {/* Social links grid */}
        <div className="flex flex-wrap justify-center gap-4">
          {socialLinks.map((social) => (
            <a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              title={social.name}
              className={`flex flex-col items-center justify-center p-6 card-cyber group transition-all duration-300 ${social.color}`}
            >
              <div className="mb-2 text-accent transition-colors group-hover:text-current">
                {social.icon}
              </div>
              <span className="text-xs font-mono uppercase tracking-widest text-muted-foreground group-hover:text-current transition-colors">
                {social.name}
              </span>
            </a>
          ))}
        </div>


      </div>
    </section>
  )
}
