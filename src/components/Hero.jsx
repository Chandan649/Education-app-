import { ChevronUp, ChevronDown } from 'lucide-react'

const Hero = () => {
  const scrollToSection = (direction) => {
    const sections = ['home', 'features', 'courses', 'about', 'testimonials', 'contact']
    const currentSection = document.querySelector('section[id]')
    const currentIndex = sections.indexOf(currentSection?.id || 'home')
    
    let targetIndex
    if (direction === 'up') {
      targetIndex = Math.max(0, currentIndex - 1)
    } else {
      targetIndex = Math.min(sections.length - 1, currentIndex + 1)
    }
    
    const targetSection = document.getElementById(sections[targetIndex])
    if (targetSection) {
      targetSection.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1523240798132-8757214e76be?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')`
        }}
      />
      
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/50 to-black/40" />
      
      {/* Content */}
      <div className="relative z-10 container-custom text-center text-white px-4">
        <div className="max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-block bg-primary-500/90 text-white px-6 py-2 rounded-full text-sm font-semibold uppercase tracking-wider mb-6 animate-fade-in-up">
            Best Online Courses
          </div>
          
          {/* Main Heading */}
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            Upgrade Your Skills. Anytime. Anywhere.
          </h1>
          
          {/* Subheadline */}
          <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            Access 500+ expert-led online courses. Learn at your own pace, earn certifications, and take the next step in your career.
          </p>
          
          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
            <button 
              className="btn-primary"
              onClick={() => {
                const aboutSection = document.getElementById('about')
                if (aboutSection) {
                  aboutSection.scrollIntoView({ behavior: 'smooth' })
                }
              }}
            >
              Read More
            </button>
            <button 
              className="btn-secondary"
              onClick={() => {
                const coursesSection = document.getElementById('courses')
                if (coursesSection) {
                  coursesSection.scrollIntoView({ behavior: 'smooth' })
                }
              }}
            >
              Browse Courses
            </button>
          </div>
          
          {/* Trust Highlights */}
          <div className="flex flex-wrap justify-center items-center gap-8 mt-12 animate-fade-in-up" style={{ animationDelay: '0.8s' }}>
            <div className="flex items-center space-x-2 text-white/90">
              <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                </svg>
              </div>
              <span className="text-sm font-medium">500+ Courses</span>
            </div>
            
            <div className="flex items-center space-x-2 text-white/90">
              <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                  <circle cx="9" cy="7" r="4"/>
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                  <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                </svg>
              </div>
              <span className="text-sm font-medium">50,000+ Students</span>
            </div>
            
            <div className="flex items-center space-x-2 text-white/90">
              <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                  <polyline points="22,4 12,14.01 9,11.01"/>
                </svg>
              </div>
              <span className="text-sm font-medium">Certified Instructors</span>
            </div>
            
            <div className="flex items-center space-x-2 text-white/90">
              <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                </svg>
              </div>
              <span className="text-sm font-medium">Lifetime Access</span>
            </div>
          </div>
        </div>
      </div>
      
      {/* Navigation Arrows */}
      <div className="absolute right-8 top-1/2 transform -translate-y-1/2 flex flex-col gap-4 z-20">
        <button
          onClick={() => scrollToSection('up')}
          className="w-12 h-12 bg-white/20 backdrop-blur-sm border border-white/30 rounded-lg flex items-center justify-center text-white hover:bg-white/30 transition-all duration-300 hover:scale-110"
        >
          <ChevronUp className="w-6 h-6" />
        </button>
        <button
          onClick={() => scrollToSection('down')}
          className="w-12 h-12 bg-white/20 backdrop-blur-sm border border-white/30 rounded-lg flex items-center justify-center text-white hover:bg-white/30 transition-all duration-300 hover:scale-110"
        >
          <ChevronDown className="w-6 h-6" />
        </button>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/50 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  )
}

export default Hero
