import React from 'react';
import { Link } from 'react-router-dom';
import { Recycle, Cpu, Leaf, Users, TrendingUp, CheckCircle, Upload, BarChart, ArrowRight, Play, Star } from 'lucide-react';

const Home = () => {
  const stats = [
    { number: 'AI-Powered', label: 'Detection System', icon: CheckCircle },
    { number: '10', label: 'Waste Categories', icon: Recycle },
    { number: '10K+', label: 'Images Processed', icon: Upload },
    { number: '24/7', label: 'AI Availability', icon: Cpu }
  ];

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

  const howItWorks = [
    {
      step: '01',
      icon: Upload,
      title: 'Upload Your Image',
      description: 'Take a photo or select an existing image of mixed waste materials using your smartphone or computer.',
      color: 'from-blue-500 to-blue-600'
    },
    {
      step: '02',
      icon: BarChart,
      title: 'AI Analysis',
      description: 'Our advanced YOLOv8 model processes the image in seconds, identifying and counting different waste materials.',
      color: 'from-green-500 to-green-600'
    },
    {
      step: '03',
      icon: CheckCircle,
      title: 'Get Detailed Results',
      description: 'Receive comprehensive reports with material counts, recyclability ratings, and sorting recommendations.',
      color: 'from-purple-500 to-purple-600'
    }
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Environmental Coordinator',
      company: 'GreenTech Corp',
      content: 'EcoDetect has revolutionized our waste management process. The accuracy is incredible!',
      rating: 5,
      avatar: 'SJ'
    },
    {
      name: 'Mike Chen',
      role: 'Sustainability Manager',
      company: 'EcoCity Municipality',
      content: 'The AI technology is cutting-edge. We\'ve reduced our landfill waste by 75% since implementing EcoDetect.',
      rating: 5,
      avatar: 'MC'
    },
    {
      name: 'Dr. Emily Rodriguez',
      role: 'Research Scientist',
      company: 'Environmental Institute',
      content: 'As a researcher, I\'m impressed by the precision and the continuous learning capabilities of this platform.',
      rating: 5,
      avatar: 'ER'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-secondary-50 to-accent-50">
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-bounce-subtle"></div>
          <div className="absolute top-40 right-10 w-72 h-72 bg-secondary-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-bounce-subtle" style={{animationDelay: '1s'}}></div>
          <div className="absolute -bottom-8 left-20 w-72 h-72 bg-accent-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-bounce-subtle" style={{animationDelay: '2s'}}></div>
        </div>

        <div className="relative pt-24 pb-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="text-center lg:text-left">
                <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary-100 text-primary-800 text-sm font-medium mb-6">
                  <Star className="w-4 h-4 mr-2" />
                  #1 AI Waste Detection Platform
                </div>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-neutral-900 mb-6 leading-tight">
                  Revolutionize Waste Management with{' '}
                  <span className="bg-gradient-to-r from-primary-600 via-secondary-600 to-accent-600 bg-clip-text text-transparent">
                    AI
                  </span>
                </h1>
                <p className="text-lg sm:text-xl text-neutral-600 mb-8 max-w-2xl">
                  EcoDetect harnesses the power of artificial intelligence to transform how we handle waste.
                  Our advanced computer vision technology accurately identifies and classifies waste materials,
                  making recycling more efficient and effective than ever before.
                </p>
                <p className="text-base text-neutral-500 mb-8">
                  Join thousands of users who are already using EcoDetect to reduce waste,
                  improve recycling rates, and contribute to a more sustainable future.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                  <Link
                    to="/detect"
                    className="group btn btn-primary px-8 py-4 text-lg font-semibold rounded-full shadow-medium hover:shadow-large transform hover:-translate-y-1 transition-all duration-200"
                  >
                    Start Detecting Waste
                    <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Link>
                  <Link
                    to="/about"
                    className="btn btn-outline px-8 py-4 text-lg font-semibold rounded-full border-2 border-primary-600 text-primary-600 hover:bg-primary-50 flex items-center"
                  >
                    <Play className="w-5 h-5 mr-2" />
                    Learn More
                  </Link>
                </div>
              </div>
              <div className="text-center relative">
                <div className="relative">
                  <div className="w-80 h-80 mx-auto bg-gradient-to-br from-primary-400 via-secondary-500 to-accent-500 rounded-full flex items-center justify-center shadow-large animate-bounce-subtle">
                    <Recycle className="w-32 h-32 text-white" />
                  </div>
                  {/* Floating elements */}
                  <div className="absolute -top-4 -right-4 w-16 h-16 bg-white rounded-full shadow-medium flex items-center justify-center animate-bounce-subtle" style={{animationDelay: '0.5s'}}>
                    <Leaf className="w-8 h-8 text-primary-600" />
                  </div>
                  <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-white rounded-full shadow-medium flex items-center justify-center animate-bounce-subtle" style={{animationDelay: '1.5s'}}>
                    <Cpu className="w-8 h-8 text-secondary-600" />
                  </div>
                </div>
              </div>
            </div>
          </div>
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

      {/* How It Works Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900 mb-6">
              How EcoDetect Works
            </h2>
            <p className="text-lg text-neutral-600 max-w-3xl mx-auto">
              Our simple three-step process makes waste detection accessible to everyone,
              from individuals to large organizations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {howItWorks.map((item, index) => {
              const Icon = item.icon;
              return (
                <div key={index} className="relative card p-8 text-center hover:shadow-large transition-all duration-300 group">
                  <div className="absolute -top-4 left-8 w-8 h-8 bg-gradient-to-r from-primary-500 to-secondary-500 text-white rounded-full flex items-center justify-center font-bold text-sm shadow-medium">
                    {item.step}
                  </div>
                  <div className={`w-16 h-16 mx-auto mb-6 bg-gradient-to-r ${item.color} rounded-full flex items-center justify-center shadow-medium group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-neutral-900 mb-4">
                    {item.title}
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    {item.description}
                  </p>
                  {index < howItWorks.length - 1 && (
                    <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                      <ArrowRight className="w-8 h-8 text-neutral-300" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900 mb-6">
              Why Choose EcoDetect?
            </h2>
            <p className="text-lg text-neutral-600 max-w-3xl mx-auto">
              Discover the features that make EcoDetect the leading solution for AI-powered waste detection
              and sustainable waste management.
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

      {/* Testimonials Section */}
      <section className="py-16 bg-white/50 backdrop-blur-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900 mb-6">
              What Our Users Say
            </h2>
            <p className="text-lg text-neutral-600 max-w-3xl mx-auto">
              Join thousands of satisfied users who trust EcoDetect for their waste management needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="card p-6 hover:shadow-large transition-all duration-300">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-neutral-600 mb-6 italic">
                  "{testimonial.content}"
                </p>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full flex items-center justify-center text-white font-bold mr-4">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <div className="font-bold text-neutral-900">
                      {testimonial.name}
                    </div>
                    <div className="text-sm text-neutral-600">
                      {testimonial.role}
                    </div>
                    <div className="text-sm text-primary-600">
                      {testimonial.company}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="card p-12 text-center bg-gradient-to-r from-primary-600 via-secondary-600 to-accent-600 text-white shadow-large">
            <h2 className="text-3xl sm:text-4xl font-bold mb-6">
              Ready to Make a Difference?
            </h2>
            <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
              Join thousands of users who are already using EcoDetect to improve waste management,
              reduce environmental impact, and contribute to a more sustainable future.
            </p>
            <Link
              to="/detect"
              className="inline-flex items-center px-8 py-3 bg-white text-primary-600 font-semibold rounded-full shadow-medium hover:shadow-large transform hover:-translate-y-1 transition-all duration-200"
            >
              Get Started Now
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
