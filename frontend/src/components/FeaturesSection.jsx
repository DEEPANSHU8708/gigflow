import { Zap, Users, Shield, TrendingUp, Clock, Award } from 'lucide-react'
import { Link } from 'react-router-dom'

function FeaturesSection() {
  const features = [
    {
      icon: Zap,
      title: 'Quick Hiring',
      description: 'Post a gig and receive bids within minutes. Find the perfect freelancer fast.',
      color: 'from-teal-400 to-teal-600',
    },
    {
      icon: Users,
      title: 'Expert Freelancers',
      description: 'Access a curated network of skilled professionals across all industries.',
      color: 'from-cyan-400 to-cyan-600',
    },
    {
      icon: Shield,
      title: 'Safe & Secure',
      description: 'Secure payments, protected deals, and verified freelancers on every project.',
      color: 'from-purple-400 to-purple-600',
    },
    {
      icon: TrendingUp,
      title: 'Scale Your Work',
      description: 'Grow your team without hiring full-time employees. Perfect flexibility.',
      color: 'from-violet-400 to-violet-600',
    },
    {
      icon: Clock,
      title: 'Save Time',
      description: 'Automated matching and instant notifications keep projects on track.',
      color: 'from-indigo-400 to-indigo-600',
    },
    {
      icon: Award,
      title: 'Quality Assured',
      description: 'Ratings and reviews ensure you get top-quality work every time.',
      color: 'from-pink-400 to-pink-600',
    },
  ]

  return (
    <div className="py-20">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-extrabold mb-4">
          Why Choose <span className="bg-clip-text text-transparent bg-brand">GigFlow?</span>
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          The fastest way to find, hire, and work with talented freelancers worldwide.
        </p>
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
        {features.map((feature, idx) => {
          const IconComponent = feature.icon
          return (
            <div key={idx} className="card hover-lift hover:shadow-lg">
              <div className={`inline-flex p-3 rounded-lg bg-gradient-to-br ${feature.color} mb-4`}>
                <IconComponent className="w-6 h-6 text-white" strokeWidth={2} />
              </div>
              <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          )
        })}
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-teal-600 via-cyan-600 to-purple-600 rounded-2xl p-12 text-center text-white shadow-glow">
        <h3 className="text-3xl font-bold mb-4">Ready to Get Started?</h3>
        <p className="text-lg mb-8 opacity-95">
          Join thousands of businesses and freelancers using GigFlow today.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link
            to="/register"
            className="btn-outline px-8 py-3 rounded-xl hover-lift font-semibold"
          >
            Sign Up Free
          </Link>
          <Link
            to="/login"
            className="px-8 py-3 rounded-xl hover-lift font-semibold bg-white/20 hover:bg-white/30 transition"
          >
            Login
          </Link>
        </div>
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
        {[
          { number: '10K+', label: 'Active Users' },
          { number: '50K+', label: 'Projects Completed' },
          { number: '4.9/5', label: 'Average Rating' },
        ].map((stat, idx) => (
          <div key={idx} className="text-center">
            <div className="text-4xl font-extrabold bg-clip-text text-transparent bg-brand">
              {stat.number}
            </div>
            <p className="text-gray-600 mt-2">{stat.label}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default FeaturesSection
