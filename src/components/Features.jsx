import { GraduationCap, Clock, Award, Users, Globe } from 'lucide-react'

const Features = () => {
  const features = [
    {
      icon: GraduationCap,
      title: "Expert Instructors",
      subtitle: "Learn from the best in the industry.",
      description: "Our instructors are certified professionals with years of hands-on experience. They provide practical insights, real-world examples, and personalized guidance to help you succeed."
    },
    {
      icon: Clock,
      title: "Flexible Learning",
      subtitle: "Study on your own terms.",
      description: "Access course materials 24/7 from any device. Whether you have 15 minutes or 2 hours, our platform adapts to your schedule so you never fall behind."
    },
    {
      icon: Award,
      title: "Certificates",
      subtitle: "Boost your career with credentials that matter.",
      description: "Earn industry-recognized certificates upon completion. Showcase your achievements to employers and open doors to better career opportunities."
    },
    {
      icon: Users,
      title: "Interactive Learning",
      subtitle: "Master skills through hands-on experience.",
      description: "Engage with live sessions, interactive quizzes, and real-world projects. Our dynamic learning approach ensures you not only learn but truly master the skills."
    },
    {
      icon: Globe,
      title: "Global Community",
      subtitle: "Connect and collaborate worldwide.",
      description: "Join a diverse community of learners from around the world. Share experiences, collaborate on projects, and build valuable professional networks."
    }
  ]

  return (
    <section id="features" className="section-padding bg-gray-50">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 text-center group"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              {/* Icon */}
              <div className="w-20 h-20 bg-gradient-to-br from-primary-500 to-primary-600 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <feature.icon className="w-10 h-10 text-white" />
              </div>
              
              {/* Content */}
              <h3 className="text-2xl font-bold text-gray-800 mb-2 group-hover:text-primary-500 transition-colors duration-300">
                {feature.title}
              </h3>
              
              <p className="text-primary-600 font-medium mb-3 text-sm">
                {feature.subtitle}
              </p>
              
              <p className="text-gray-600 leading-relaxed text-sm">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Features
