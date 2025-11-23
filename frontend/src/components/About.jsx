import React from 'react';
import { Link } from 'react-router-dom';
import { Cpu, Leaf, Users, TrendingUp, ArrowRight, Target, Heart, Award, Globe } from 'lucide-react';

const About = () => {
  const features = [
    {
      icon: Cpu,
      title: 'Advanced AI Technology',
      description: 'Our system uses state-of-the-art computer vision models, specifically YOLOv8, to accurately identify and classify waste materials with industry-leading precision.',
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Leaf,
      title: 'Environmental Impact',
      description: 'Help reduce landfill waste and promote recycling by providing accurate waste sorting information that can divert up to 80% of waste from landfills.',
      gradient: 'from-green-500 to-emerald-500'
    },
    {
      icon: Users,
      title: 'Community Driven',
      description: 'Join a growing community of environmentally conscious individuals, businesses, and organizations making a tangible difference in waste management.',
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      icon: TrendingUp,
      title: 'Continuous Improvement',
      description: 'Our AI models are constantly updated with new data to improve accuracy and expand waste detection capabilities across more material types.',
      gradient: 'from-orange-500 to-red-500'
    }
  ];

  const team = [
    {
      name: 'AI Research Team',
      role: 'Computer Vision Experts',
      description: 'Developing cutting-edge models for waste detection',
      avatar: 'AI',
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      name: 'Environmental Scientists',
      role: 'Sustainability Advisors',
      description: 'Ensuring our technology aligns with environmental goals',
      avatar: 'ES',
      gradient: 'from-green-500 to-emerald-500'
    },
    {
      name: 'UI/UX Designers',
      role: 'User Experience Specialists',
      description: 'Creating intuitive interfaces for better user engagement',
      avatar: 'UX',
      gradient: 'from-purple-500 to-pink-500'
    }
  ];

  const stats = [
    { number: '99%', label: 'Detection Accuracy', icon: Target },
    { number: '50+', label: 'Waste Categories', icon: Globe },
    { number: '10K+', label: 'Images Processed', icon: Award },
    { number: '24/7', label: 'AI Availability', icon: Heart }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        {/* Background Elements */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-secondary-50 to-accent-50">
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-bounce-subtle"></div>
          <div className="absolute top-40 right-10 w-72 h-72 bg-secondary-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-bounce-subtle" style={{animationDelay: '1s'}}></div>
          <div className="absolute -bottom-8 left-20 w-72 h-72 bg-accent-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-bounce-subtle" style={{animationDelay: '2s'}}></div>
        </div>

        <div className="relative max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-primary-100 to-secondary-100 px-6 py-3 rounded-full mb-6">
            <Award className="w-5 h-5 text-primary-600" />
            <span className="text-primary-800 font-semibold">About EcoDetect</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-neutral-900 mb-6">
            Revolutionizing Waste Management with{' '}
            <span className="bg-gradient-to-r from-primary-600 via-secondary-600 to-accent-600 bg-clip-text text-transparent">
              AI
            </span>
          </h1>
          <p className="text-lg sm:text-xl text-neutral-600 mb-8 max-w-3xl mx-auto">
            We're revolutionizing waste management through artificial intelligence, making recycling easier and more effective for everyone.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white/80 backdrop-blur-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="text-center group">
                  <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full flex items-center justify-center shadow-medium group-hover:shadow-large transition-all duration-300 group-hover:scale-110">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="text-3xl sm:text-4xl font-bold text-primary-600 mb-2 group-hover:text-primary-700 transition-colors">
                    {stat.number}
                  </div>
                  <div className="text-neutral-600 font-medium">
                    {stat.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="card p-8 sm:p-12 text-center bg-gradient-to-br from-white to-primary-50/50">
            <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full flex items-center justify-center shadow-medium">
              <Target className="w-10 h-10 text-white" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-neutral-900 mb-6">
              Our Mission
            </h2>
            <p className="text-lg text-neutral-600 leading-relaxed max-w-3xl mx-auto">
              To empower individuals and organizations with AI-powered tools that make waste sorting and recycling more accurate,
              efficient, and accessible. By combining advanced computer vision with user-friendly interfaces, we're working
              towards a future where proper waste management is the norm, not the exception.
            </p>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900 mb-6">
              What Makes Us Different
            </h2>
            <p className="text-lg text-neutral-600 max-w-3xl mx-auto">
              Discover the features that set EcoDetect apart in the world of AI-powered waste management
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="card p-8 hover:shadow-large transition-all duration-300 group">
                  <div className={`w-16 h-16 mb-6 bg-gradient-to-r ${feature.gradient} rounded-xl flex items-center justify-center shadow-medium group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-neutral-900 mb-4">
                    {feature.title}
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-white/50 backdrop-blur-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900 mb-6">
              Our Team
            </h2>
            <p className="text-lg text-neutral-600 max-w-3xl mx-auto">
              Meet the passionate professionals behind EcoDetect
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div key={index} className="card p-8 text-center hover:shadow-large transition-all duration-300 group">
                <div className={`w-20 h-20 mx-auto mb-6 bg-gradient-to-r ${member.gradient} rounded-full flex items-center justify-center text-white font-bold text-xl shadow-medium group-hover:scale-110 transition-transform duration-300`}>
                  {member.avatar}
                </div>
                <h3 className="text-lg font-bold text-neutral-900 mb-2">
                  {member.name}
                </h3>
                <p className="text-primary-600 font-medium mb-4">
                  {member.role}
                </p>
                <p className="text-neutral-600 text-sm">
                  {member.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="card p-8 sm:p-12 text-center bg-gradient-to-r from-primary-600 via-secondary-600 to-accent-600 text-white shadow-large">
            <h2 className="text-2xl sm:text-3xl font-bold mb-6">
              Ready to Join the Movement?
            </h2>
            <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
              Start using EcoDetect today and contribute to a sustainable future.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/detect"
                className="group btn bg-white text-primary-600 hover:bg-neutral-50 px-8 py-3 rounded-full font-semibold shadow-medium hover:shadow-large transform hover:-translate-y-1 transition-all duration-200"
              >
                Start Detecting
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/contact"
                className="btn border-2 border-white text-white hover:bg-white hover:text-primary-600 px-8 py-3 rounded-full font-semibold transition-all duration-200"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
