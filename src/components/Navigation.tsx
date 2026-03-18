import { useState, useEffect } from 'react'
import { Link as ScrollLink } from 'react-scroll'
import { Menu, User, X } from 'lucide-react'

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { label: 'Home', to: 'hero' },
    { label: 'Projects', to: 'projects' },
    { label: 'About', to: 'about' },
    { label: 'Education', to: 'education' },
    { label: 'Testimonials', to: 'testimonials' },
    { label: 'Contact', to: 'contact' },
  ]

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-background/95 border-b border-border backdrop-blur-sm shadow-neon-sm'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <ScrollLink
            to="hero"
            smooth={true}
            duration={500}
            className="inline-flex items-center gap-2 text-xl sm:text-2xl font-heading font-bold text-accent cursor-pointer hover:text-accent-secondary transition-colors hover:shadow-neon-lg"
          >
            <User className="w-5 h-5 sm:w-6 sm:h-6" />
            JOHN LACE
          </ScrollLink>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <ScrollLink
                key={item.to}
                to={item.to}
                smooth={true}
                duration={500}
                className="font-mono text-sm uppercase tracking-widest text-muted-foreground hover:text-accent transition-colors cursor-pointer hover:shadow-neon"
              >
                {item.label}
              </ScrollLink>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <ScrollLink
              to="contact"
              smooth={true}
              duration={500}
              className="btn-cyber cursor-pointer text-xs"
            >
              HIRE ME
            </ScrollLink>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-accent hover:text-accent-secondary transition-colors"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden border-t border-border py-4 space-y-2">
            {navItems.map((item) => (
              <ScrollLink
                key={item.to}
                to={item.to}
                smooth={true}
                duration={500}
                onClick={() => setIsOpen(false)}
                className="block px-4 py-2 font-mono text-sm uppercase tracking-widest text-muted-foreground hover:text-accent hover:bg-muted transition-colors cursor-pointer"
              >
                {item.label}
              </ScrollLink>
            ))}
            <div className="px-4 pt-2">
              <ScrollLink
                to="contact"
                smooth={true}
                duration={500}
                onClick={() => setIsOpen(false)}
                className="btn-cyber block w-full text-center cursor-pointer text-xs"
              >
                HIRE ME
              </ScrollLink>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
