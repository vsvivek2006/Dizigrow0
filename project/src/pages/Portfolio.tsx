import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { ExternalLink, ArrowRight } from 'lucide-react';

const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const filters = [
    { id: 'all', name: 'All Work' },
    { id: 'branding', name: 'Branding' },
    { id: 'marketing', name: 'Marketing' },
    { id: 'web', name: 'Web Development' }
  ];

  const portfolioItems = [
    {
      id: 1,
      title: 'Sharma Restaurant Chain',
      category: 'branding',
      type: 'Complete Brand Identity',
      description: 'Complete branding and digital marketing for a growing restaurant chain across Rajasthan.',
      image: 'https://images.pexels.com/photos/1581554/pexels-photo-1581554.jpeg?auto=compress&cs=tinysrgb&w=600',
      results: '300% increase in foot traffic, 5 new locations opened',
      tags: ['Logo Design', 'Menu Design', 'Social Media', 'Local SEO']
    },
    {
      id: 2,
      title: 'FitLife Gym Network',
      category: 'marketing',
      type: 'Digital Marketing Campaign',
      description: 'Social media marketing and Google Ads campaign for gym membership growth.',
      image: 'https://images.pexels.com/photos/1552252/pexels-photo-1552252.jpeg?auto=compress&cs=tinysrgb&w=600',
      results: '400% increase in memberships, ₹2L monthly revenue growth',
      tags: ['Instagram Marketing', 'Google Ads', 'Content Creation', 'Lead Generation']
    },
    {
      id: 3,
      title: 'TechStart Solutions',
      category: 'web',
      type: 'Website Development',
      description: 'Modern, responsive website with integrated CRM and booking system.',
      image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=600',
      results: '250% increase in online inquiries, improved conversion rate',
      tags: ['React Development', 'CRM Integration', 'Mobile Responsive', 'SEO Optimized']
    },
    {
      id: 4,
      title: 'Rajasthani Handicrafts',
      category: 'branding',
      type: 'E-commerce Branding',
      description: 'Traditional handicrafts brand modernization with e-commerce integration.',
      image: 'https://images.pexels.com/photos/1191710/pexels-photo-1191710.jpeg?auto=compress&cs=tinysrgb&w=600',
      results: '500% online sales growth, international market expansion',
      tags: ['Brand Identity', 'E-commerce', 'Product Photography', 'Packaging Design']
    },
    {
      id: 5,
      title: 'Green Valley Resort',
      category: 'marketing',
      type: 'Tourism Marketing',
      description: 'Complete digital marketing strategy for luxury resort in Udaipur.',
      image: 'https://images.pexels.com/photos/261102/pexels-photo-261102.jpeg?auto=compress&cs=tinysrgb&w=600',
      results: '350% increase in bookings, premium positioning achieved',
      tags: ['Travel Marketing', 'Instagram Growth', 'Influencer Campaigns', 'Booking Optimization']
    },
    {
      id: 6,
      title: 'Modern Dental Clinic',
      category: 'web',
      type: 'Healthcare Website',
      description: 'Professional website with appointment booking and patient management system.',
      image: 'https://images.pexels.com/photos/305568/pexels-photo-305568.jpeg?auto=compress&cs=tinysrgb&w=600',
      results: '200% increase in appointments, streamlined patient management',
      tags: ['Healthcare Website', 'Appointment System', 'Patient Portal', 'HIPAA Compliant']
    },
    {
      id: 7,
      title: 'Spice Trading Co.',
      category: 'branding',
      type: 'Traditional Business Modernization',
      description: 'Modernizing a 50-year-old spice trading business with digital presence.',
      image: 'https://images.pexels.com/photos/1340116/pexels-photo-1340116.jpeg?auto=compress&cs=tinysrgb&w=600',
      results: '180% increase in wholesale orders, B2B platform success',
      tags: ['Brand Modernization', 'B2B Platform', 'Traditional Values', 'Modern Design']
    },
    {
      id: 8,
      title: 'StartupHub Incubator',
      category: 'marketing',
      type: 'Startup Ecosystem Marketing',
      description: 'Digital marketing for startup incubator to attract entrepreneurs and investors.',
      image: 'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=600',
      results: '150 startups onboarded, ₹5Cr investments facilitated',
      tags: ['Startup Marketing', 'LinkedIn Strategy', 'Event Marketing', 'Community Building']
    },
    {
      id: 9,
      title: 'Fashion Boutique Chain',
      category: 'web',
      type: 'Fashion E-commerce',
      description: 'Multi-store e-commerce platform with inventory management and analytics.',
      image: 'https://images.pexels.com/photos/1884584/pexels-photo-1884584.jpeg?auto=compress&cs=tinysrgb&w=600',
      results: '600% online sales growth, 10 store locations integrated',
      tags: ['E-commerce Platform', 'Inventory Management', 'Fashion Website', 'Multi-store Integration']
    }
  ];

  const filteredItems = activeFilter === 'all' 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === activeFilter);

  const whatsappUrl = "https://wa.me/919521281509?text=Hi%20DiziGrow%20Team,%20I%20saw%20your%20portfolio%20and%20want%20similar%20results%20for%20my%20business.%20Please%20help%20me.";

  return (
    <>
      <Helmet>
        <title>Portfolio - DiziGrow Success Stories & Case Studies</title>
        <meta name="description" content="See how DiziGrow helped 500+ Indian businesses grow online. View our portfolio of successful branding, marketing, and web development projects." />
        <meta name="keywords" content="portfolio, case studies, success stories, indian business growth, digital marketing results" />
        <link rel="canonical" href="https://dizigrow.com/portfolio" />
      </Helmet>

      {/* Hero Section */}
      <section className="gradient-purple py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Our Portfolio</h1>
          <p className="text-xl text-purple-100 max-w-3xl mx-auto">
            Real results from real businesses. See how we've helped 500+ Indian companies 
            achieve remarkable growth through digital transformation.
          </p>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-12 bg-white sticky top-16 z-40 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                  activeFilter === filter.id
                    ? 'bg-purple-600 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-600 hover:bg-purple-100 hover:text-purple-600'
                }`}
              >
                {filter.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.map((item) => (
              <div key={item.id} className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden animate-fade-in">
                <div className="relative overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.title}
                    className="w-full h-64 object-cover transition-transform duration-300 hover:scale-105"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-white bg-opacity-90 text-purple-600 px-3 py-1 rounded-full text-sm font-medium">
                      {item.type}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">{item.description}</p>

                  {/* Results */}
                  <div className="bg-green-50 border-l-4 border-green-400 p-4 mb-4">
                    <p className="text-green-700 font-medium">📈 Results Achieved</p>
                    <p className="text-green-600 text-sm mt-1">{item.results}</p>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {item.tags.map((tag, index) => (
                      <span 
                        key={index}
                        className="bg-purple-100 text-purple-600 px-2 py-1 rounded text-xs font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <button className="w-full bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg font-medium transition-colors duration-300 inline-flex items-center justify-center">
                    View Details
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Success by Numbers</h2>
            <p className="text-xl text-gray-600">
              Real metrics from our clients across different industries
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl font-bold text-purple-600">500+</span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Happy Clients</h3>
              <p className="text-gray-600">Businesses across India trust us</p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl font-bold text-green-600">300%</span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Average Growth</h3>
              <p className="text-gray-600">Business growth achieved</p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl font-bold text-yellow-600">1000+</span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Projects Completed</h3>
              <p className="text-gray-600">Successful digital transformations</p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl font-bold text-blue-600">98%</span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Client Satisfaction</h3>
              <p className="text-gray-600">Clients would recommend us</p>
            </div>
          </div>
        </div>
      </section>

      {/* Industries Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Industries We Serve</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              From traditional businesses to modern startups, we understand every industry's unique challenges
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            <div className="text-center p-6 bg-white rounded-xl shadow-sm hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-3">🍽️</div>
              <p className="font-medium text-gray-700">Restaurants</p>
            </div>
            <div className="text-center p-6 bg-white rounded-xl shadow-sm hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-3">💪</div>
              <p className="font-medium text-gray-700">Gyms & Fitness</p>
            </div>
            <div className="text-center p-6 bg-white rounded-xl shadow-sm hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-3">🏫</div>
              <p className="font-medium text-gray-700">Schools</p>
            </div>
            <div className="text-center p-6 bg-white rounded-xl shadow-sm hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-3">🚀</div>
              <p className="font-medium text-gray-700">Startups</p>
            </div>
            <div className="text-center p-6 bg-white rounded-xl shadow-sm hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-3">🏢</div>
              <p className="font-medium text-gray-700">Enterprises</p>
            </div>
            <div className="text-center p-6 bg-white rounded-xl shadow-sm hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-3">🛒</div>
              <p className="font-medium text-gray-700">E-commerce</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 gradient-purple">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-6">Want Similar Results?</h2>
          <p className="text-xl text-purple-100 mb-8">
            Join 500+ successful businesses that have transformed their digital presence with DiziGrow. 
            Let's create your success story next!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 inline-flex items-center justify-center"
            >
              WhatsApp Us
              <ArrowRight className="ml-2 h-5 w-5" />
            </a>
            <a
              href="https://wa.me/919521281509?text=Hi%20DiziGrow%20Team,%20I%20want%20to%20schedule%20a%20consultation%20to%20discuss%20my%20project%20requirements."
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-purple-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-50 transition-colors duration-300 inline-flex items-center justify-center"
            >
              Schedule Consultation
              <ArrowRight className="ml-2 h-5 w-5" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
};

export default Portfolio;