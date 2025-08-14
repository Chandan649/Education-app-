import { useState, useEffect } from 'react'

const About = () => {
  const [counts, setCounts] = useState({
    students: 0,
    instructors: 0,
    courses: 0
  })

  const targetCounts = {
    students: 50000,
    instructors: 200,
    courses: 500
  }

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounters()
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.5 })

    const aboutSection = document.getElementById('about')
    if (aboutSection) {
      observer.observe(aboutSection)
    }

    return () => observer.disconnect()
  }, [])

  const animateCounters = () => {
    const duration = 2000
    const steps = 60
    const stepDuration = duration / steps

    let step = 0
    const timer = setInterval(() => {
      step++
      const progress = step / steps

      setCounts({
        students: Math.floor(targetCounts.students * progress),
        instructors: Math.floor(targetCounts.instructors * progress),
        courses: Math.floor(targetCounts.courses * progress)
      })

      if (step >= steps) {
        clearInterval(timer)
        setCounts(targetCounts)
      }
    }, stepDuration)
  }

  return (
    <section id="about" className="section-padding bg-gray-50">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
                Why Choose eLEARNING?
              </h2>
              <p className="text-xl text-gray-600 leading-relaxed">
                We're committed to providing the best online learning experience with cutting-edge technology 
                and proven educational methods. Our platform connects learners with world-class instructors 
                and provides flexible, accessible education for everyone.
              </p>
            </div>

            {/* Statistics */}
            <div className="grid grid-cols-3 gap-8">
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-primary-500 mb-2">
                  {counts.students.toLocaleString()}+
                </div>
                <p className="text-gray-600 font-medium">Students Enrolled</p>
              </div>
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-primary-500 mb-2">
                  {counts.instructors}+
                </div>
                <p className="text-gray-600 font-medium">Expert Instructors</p>
              </div>
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-primary-500 mb-2">
                  {counts.courses}+
                </div>
                <p className="text-gray-600 font-medium">Courses Available</p>
              </div>
            </div>

            {/* Features List */}
            <div className="space-y-4">
              <div className="flex items-start space-x-4">
                <div className="w-6 h-6 bg-primary-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 mb-1">Industry-Relevant Content</h4>
                  <p className="text-gray-600">Courses designed by industry experts with real-world applications</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="w-6 h-6 bg-primary-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 mb-1">Flexible Learning Schedule</h4>
                  <p className="text-gray-600">Learn at your own pace with 24/7 access to course materials</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="w-6 h-6 bg-primary-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 mb-1">Certified Completion</h4>
                  <p className="text-gray-600">Earn recognized certificates to boost your career prospects</p>
                </div>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
                alt="Students learning together"
                className="w-full h-auto"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
            </div>
            
            {/* Floating Stats Card */}
            <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-lg p-6 max-w-xs">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                  <div className="w-6 h-6 bg-primary-500 rounded-full"></div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-gray-800">98%</div>
                  <div className="text-sm text-gray-600">Success Rate</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
