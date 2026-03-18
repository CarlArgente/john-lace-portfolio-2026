import { Navigation, Footer, Hero, Projects, About, Education, Testimonials, SocialLinks, Contact } from './components'

function App() {
  return (
    <div className="min-h-screen bg-background text-foreground font-body overflow-x-hidden">
      {/* Navigation */}
      <Navigation />

      {/* Main content */}
      <main className="pt-20">
        <Hero />
        <Projects />
        <About />
        <Education />
        <Testimonials />
        <SocialLinks />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  )
}

export default App
