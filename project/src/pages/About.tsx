import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Heart, Target, Users, Globe, ArrowRight } from 'lucide-react';

const About = () => {
  const whatsappUrl = "https://wa.me/919521281509?text=Hi%20DiziGrow%20Team,%20I%20want%20to%20know%20more%20about%20your%20services.";

  return (
    <>
      <Helmet>
        <title>About DiziGrow - Digital Growth Partner for Indian Businesses</title>
        <meta name="description" content="Learn about DiziGrow's mission to help Indian businesses grow online. From our Jaipur roots to pan-India reach, we provide affordable premium digital services." />
        <meta name="keywords" content="about dizigrow, digital agency india, jaipur web development, indian business growth" />
        <link rel="canonical" href="https://dizigrow.com/about" />
      </Helmet>

      {/* Hero Section */}
      <section className="gradient-purple py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">About DiziGrow</h1>
          <p className="text-xl text-purple-100 max-w-3xl mx-auto">
            Your trusted digital growth partner, helping Indian businesses thrive online 
            with affordable premium services from Jaipur to Pan India.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
              <div className="space-y-4 text-gray-700 leading-relaxed">
                <p>
                  DiziGrow was born from a simple observation: Indian businesses, especially 
                  small and medium enterprises, needed high-quality digital services that 
                  didn't break the bank.
                </p>
                <p>
                  Starting from the vibrant city of Jaipur, we recognized that businesses 
                  across India - from local restaurants to growing startups - were struggling 
                  to establish their digital presence effectively.
                </p>
                <p>
                  What began as a mission to serve local Jaipur businesses has now expanded 
                  to serve clients across India, maintaining our core values of affordability, 
                  quality, and genuine care for our clients' success.
                </p>
                <p>
                  Today, DiziGrow stands as a testament to the power of combining local 
                  understanding with global standards, helping over 500+ businesses 
                  achieve their digital growth goals.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-purple-100 to-yellow-100 rounded-2xl p-8 h-96 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-32 h-32 bg-white rounded-full shadow-lg flex items-center justify-center mx-auto mb-6">
                    <Heart className="h-16 w-16 text-purple-600" />
                  </div>
                  <p className="text-lg font-semibold text-purple-800">
                    Made with ❤️ in Jaipur<br />for India
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Mission */}
            <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow duration-300">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-6">
                <Target className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
              <p className="text-gray-700 leading-relaxed mb-6">
                To democratize digital growth for Indian businesses by providing premium 
                quality services at affordable prices. We believe every business, 
                regardless of size, deserves access to world-class digital solutions.
              </p>
              <ul className="space-y-2 text-gray-600">
                <li>• Affordable premium digital services</li>
                <li>• Supporting local Indian businesses</li>
                <li>• Building long-term partnerships</li>
                <li>• Delivering measurable results</li>
              </ul>
            </div>

            {/* Vision */}
            <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow duration-300">
              <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mb-6">
                <Globe className="h-8 w-8 text-yellow-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
              <p className="text-gray-700 leading-relaxed mb-6">
                To be India's most trusted digital growth partner, enabling thousands 
                of businesses to achieve online success while maintaining our roots in 
                traditional Indian values and modern global standards.
              </p>
              <ul className="space-y-2 text-gray-600">
                <li>• Pan-India digital transformation</li>
                <li>• Global quality, local understanding</li>
                <li>• Sustainable business growth</li>
                <li>• Innovation with tradition</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Jaipur Roots + Pan India Reach */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Jaipur Roots, Pan India Reach
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Proud to be based in the Pink City while serving businesses across the length and breadth of India
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-24 h-24 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <div className="text-pink-600 text-3xl">🏰</div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Heritage & Innovation</h3>
              <p className="text-gray-600">
                From the historic city of Jaipur, we blend traditional Indian business 
                values with cutting-edge digital innovation.
              </p>
            </div>

            <div className="text-center">
              <div className="w-24 h-24 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="h-12 w-12 text-orange-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Local Understanding</h3>
              <p className="text-gray-600">
                We understand the unique challenges and opportunities that Indian 
                businesses face in their digital journey.
              </p>
            </div>

            <div className="text-center">
              <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Globe className="h-12 w-12 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">National Presence</h3>
              <p className="text-gray-600">
                Serving clients from metro cities to tier-2 towns, bringing the same 
                level of excellence everywhere in India.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why We're Different */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">What Makes Us Different</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              It's not just about services - it's about understanding and caring for your business success
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">💰</span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Transparent Pricing</h3>
              <p className="text-gray-600">No hidden costs, no surprise charges. What you see is what you pay.</p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">⚡</span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Quick Turnaround</h3>
              <p className="text-gray-600">We understand business urgency and deliver fast without compromising quality.</p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
              <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">🎯</span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Results-Focused</h3>
              <p className="text-gray-600">Every strategy is designed to deliver measurable business growth.</p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">🤝</span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Personal Touch</h3>
              <p className="text-gray-600">We treat your business like our own and build lasting partnerships.</p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">📞</span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">24/7 Support</h3>
              <p className="text-gray-600">Always available when you need us, across all time zones in India.</p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
              <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">🌟</span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Quality Assurance</h3>
              <p className="text-gray-600">Every project goes through rigorous quality checks before delivery.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 gradient-purple">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-6">Ready to Grow Together?</h2>
          <p className="text-xl text-purple-100 mb-8">
            Let's start your digital growth journey today. We're here to help your business succeed online.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/services"
              className="bg-white text-purple-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-50 transition-colors duration-300 inline-flex items-center justify-center"
            >
              Explore Services
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 inline-flex items-center justify-center"
            >
              WhatsApp Now
              <ArrowRight className="ml-2 h-5 w-5" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;