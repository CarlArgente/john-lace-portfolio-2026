import { Heart, User } from 'lucide-react'
import { portfolioData } from '../constant.js'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-muted border-t border-border py-12 px-4 sm:px-8 md:px-12">
      <div className="max-w-6xl mx-auto">
        {/* Main footer content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="h3-cyber mb-4 inline-flex items-center gap-2">
              <User className="w-5 h-5" />
              JOHN LACE
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Data Executive focused on hotel connectivity, contract operations, and accurate distribution data management.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-sm font-mono uppercase tracking-widest text-accent mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { label: 'Home', href: '#hero' },
                { label: 'Projects', href: '#projects' },
                { label: 'About Me', href: '#about' },
                { label: 'Contact', href: '#contact' },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-muted-foreground hover:text-accent transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social links */}
          <div>
            <h4 className="text-sm font-mono uppercase tracking-widest text-accent mb-4">Follow Me</h4>
            <ul className="space-y-2">
              {[
                { label: 'LinkedIn', href: portfolioData.resources.linkedin },
                { label: 'Facebook', href: portfolioData.resources.facebook },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-accent-secondary transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-border py-8 text-center">
          <p className="text-xs text-muted-foreground flex items-center justify-center gap-2">
            Made with
            <Heart className="w-3 h-3 text-accent-secondary fill-current" />
            by John Lace © {currentYear}
          </p>
        </div>
      </div>
    </footer>
  )
}
