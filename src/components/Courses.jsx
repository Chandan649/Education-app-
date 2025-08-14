import { Clock, Users, ArrowRight } from 'lucide-react'

const Courses = () => {
  const courses = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      category: "Development",
      title: "Complete Web Development Bootcamp",
      description: "Master HTML, CSS, JavaScript, and modern frameworks to build responsive websites and web applications.",
      duration: "40 hours",
      students: "2.5k",
      price: 89,
      originalPrice: 199
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      category: "Data Science",
      title: "Data Science Fundamentals",
      description: "Learn Python, statistics, and machine learning basics to analyze data and make informed decisions.",
      duration: "35 hours",
      students: "1.8k",
      price: 99,
      originalPrice: 249
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      category: "Marketing",
      title: "Digital Marketing Masterclass",
      description: "Master SEO, social media, and content marketing strategies to grow your business online.",
      duration: "28 hours",
      students: "3.2k",
      price: 79,
      originalPrice: 179
    }
  ]

  return (
    <section id="courses" className="section-padding">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Popular Courses
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover our most sought-after courses designed to advance your career and expand your skills
          </p>
        </div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course, index) => (
            <div
              key={course.id}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              {/* Course Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <button 
                    className="btn-primary flex items-center space-x-2"
                    onClick={() => {
                      alert(`Learn More about ${course.title}...\n\nThis would typically show detailed course information.`)
                    }}
                  >
                    <span>Learn More</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
                
                {/* Category Badge */}
                <div className="absolute top-4 left-4">
                  <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-semibold">
                    {course.category}
                  </span>
                </div>
              </div>

              {/* Course Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-primary-500 transition-colors duration-300">
                  {course.title}
                </h3>
                
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {course.description}
                </p>

                {/* Course Meta */}
                <div className="flex items-center justify-between mb-4 text-sm text-gray-500">
                  <div className="flex items-center space-x-1">
                    <Clock className="w-4 h-4" />
                    <span>{course.duration}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Users className="w-4 h-4" />
                    <span>{course.students} students</span>
                  </div>
                </div>

                {/* Price */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="text-2xl font-bold text-primary-500">
                      ${course.price}
                    </span>
                    <span className="text-lg text-gray-400 line-through">
                      ${course.originalPrice}
                    </span>
                  </div>
                  
                  <button 
                    className="text-primary-500 hover:text-primary-600 font-semibold transition-colors duration-300"
                    onClick={() => {
                      alert(`Enrolling in ${course.title}...\n\nThis would typically redirect to a payment/registration page.`)
                    }}
                  >
                    Enroll Now →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Courses Button */}
        <div className="text-center mt-12">
          <button 
            className="btn-primary"
            onClick={() => {
              alert('This would typically show all available courses or redirect to a course catalog page.')
            }}
          >
            View All Courses
            <ArrowRight className="w-4 h-4 ml-2" />
          </button>
        </div>
      </div>
    </section>
  )
}

export default Courses
