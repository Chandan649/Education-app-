import { useState, useEffect } from 'react'
import { BookOpen, ChevronDown, Menu, X, ArrowRight } from 'lucide-react'

const Header = ({ activeSection }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setIsMobileMenuOpen(false)
  }

  const menuItems = [
    { id: 'home', label: 'HOME' },
    { id: 'about', label: 'ABOUT' },
    { id: 'courses', label: 'COURSES' },
    { 
      id: 'pages', 
      label: 'PAGES',
      dropdown: [
        { id: 'team', label: 'Our Team' },
        { id: 'testimonials', label: 'Testimonial' },
        { id: '404', label: '404 Page' }
      ]
    },
    { id: 'contact', label: 'CONTACT' }
  ]

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-white/95 backdrop-blur-md shadow-lg' 
        : 'bg-white/90 backdrop-blur-sm'
    }`}>
      <div className="container-custom">
        <div className="flex items-center justify-between h-16 px-4">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <BookOpen className="w-8 h-8 text-primary-500" />
            <span className="text-2xl font-bold text-primary-500">eLEARNING</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {menuItems.map((item) => (
              <div key={item.id} className="relative group">
                <button
                  onClick={() => !item.dropdown && scrollToSection(item.id)}
                  className={`nav-link flex items-center space-x-1 ${
                    activeSection === item.id ? 'active' : ''
                  }`}
                >
                  <span>{item.label}</span>
                  {item.dropdown && <ChevronDown className="w-4 h-4" />}
                </button>
                
                {/* Dropdown Menu */}
                {item.dropdown && (
                  <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform origin-top">
                    <div className="py-2">
                      {item.dropdown.map((dropdownItem) => (
                        <button
                          key={dropdownItem.id}
                          onClick={() => scrollToSection(dropdownItem.id)}
                          className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-50 hover:text-primary-500 transition-colors duration-200"
                        >
                          {dropdownItem.label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* CTA Button */}
          <button 
            className="hidden lg:flex items-center space-x-2 btn-primary"
            onClick={() => {
              const coursesSection = document.getElementById('courses')
              if (coursesSection) {
                coursesSection.scrollIntoView({ behavior: 'smooth' })
              }
            }}
          >
            <span>Join Now</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6 text-gray-600" />
            ) : (
              <Menu className="w-6 h-6 text-gray-600" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-gray-100">
            <div className="px-4 py-4 space-y-4">
              {menuItems.map((item) => (
                <div key={item.id}>
                  <button
                    onClick={() => !item.dropdown && scrollToSection(item.id)}
                    className={`block w-full text-left py-2 nav-link ${
                      activeSection === item.id ? 'active' : ''
                    }`}
                  >
                    {item.label}
                  </button>
                  
                  {/* Mobile Dropdown */}
                  {item.dropdown && (
                    <div className="ml-4 mt-2 space-y-2">
                      {item.dropdown.map((dropdownItem) => (
                        <button
                          key={dropdownItem.id}
                          onClick={() => scrollToSection(dropdownItem.id)}
                          className="block w-full text-left py-1 text-sm text-gray-600 hover:text-primary-500"
                        >
                          {dropdownItem.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              
              {/* Mobile CTA Button */}
              <button 
                className="w-full btn-primary mt-4"
                onClick={() => {
                  const coursesSection = document.getElementById('courses')
                  if (coursesSection) {
                    coursesSection.scrollIntoView({ behavior: 'smooth' })
                  }
                  setIsMobileMenuOpen(false)
                }}
              >
                <span>Join Now</span>
                <ArrowRight className="w-4 h-4 ml-2" />
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header
