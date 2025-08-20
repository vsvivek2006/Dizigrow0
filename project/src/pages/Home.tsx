import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, TrendingUp, Users, Award, Zap, Target, Globe } from 'lucide-react';

const Home = () => {
  const whatsappUrl = "https://wa.me/919521281509?text=Hi%20DiziGrow%20Team,%20I%20want%20to%20know%20more%20about%20your%20services.";

  const services = [
    {
      title: "Branding & Design",
      description: "Professional logos, graphics, and wedding designs that make you stand out",
      icon: <Award className="h-8 w-8" />,
      whatsapp: "https://wa.me/919521281509?text=Hi%20DiziGrow%20Team,%20I%20am%20interested%20in%20your%20Branding%20%26%20Design%20service.%20Please%20share%20more%20details."
    },
    {
      title: "Digital Marketing",
      description: "Instagram, Facebook, Google Ads, SEO, and content that drives results",
      icon: <TrendingUp className="h-8 w-8" />,
      whatsapp: "https://wa.me/919521281509?text=Hi%20DiziGrow%20Team,%20I%20am%20interested%20in%20your%20Digital%20Marketing%20service.%20Please%20share%20more%20details."
    },
    {
      title: "Web Development",
      description: "Modern websites, WordPress, Shopify stores, and mobile apps",
      icon: <Globe className="h-8 w-8" />,
      whatsapp: "https://wa.me/919521281509?text=Hi%20DiziGrow%20Team,%20I%20am%20interested%20in%20your%20Web%20Development%20service.%20Please%20share%20more%20details."
    },
    {
      title: "Custom Solutions",
      description: "Video editing, consulting, and tailored packages for your business",
      icon: <Zap className="h-8 w-8" />,
      whatsapp: "https://wa.me/919521281509?text=Hi%20DiziGrow%20Team,%20I%20am%20interested%20in%20your%20Custom%20Solutions%20service.%20Please%20share%20more%20details."
    }
  ];

  const packages = [
    {
      name: "Starter Package",
      price: "₹15,000",
      period: "/month",
      description: "Perfect for small businesses and startups",
      features: ["Logo Design", "Basic Website", "Social Media Setup", "Monthly Reports"]
    },
    {
      name: "Growth Package",
      price: "₹35,000",
      period: "/month",
      description: "Ideal for growing businesses",
      features: ["Complete Branding", "Advanced Website", "Social Media Management", "Google Ads", "SEO Optimization"],
      popular: true
    },
    {
      name: "Enterprise Package",
      price: "₹75,000",
      period: "/month",
      description: "For large businesses and enterprises",
      features: ["Full Digital Transformation", "Custom Development", "Multi-channel Marketing", "Dedicated Support", "Custom Analytics"]
    }
  ];

  const testimonials = [
    {
      name: "Rajesh Sharma",
      business: "Sharma Restaurant Chain",
      content: "DiziGrow helped us grow from 1 restaurant to 5 locations in just 2 years. Their digital marketing strategies are incredible!",
      rating: 5
    },
    {
      name: "Priya Gupta",
      business: "FitLife Gym",
      content: "Our membership increased by 300% after DiziGrow revamped our online presence. Highly recommended!",
      rating: 5
    },
    {
      name: "Amit Patel",
      business: "TechStart Solutions",
      content: "Professional service, affordable pricing, and amazing results. DiziGrow is our go-to digital partner.",
      rating: 5
    }
  ];

  return (
    <>
      <Helmet>
        <title>DiziGrow - Premium Digital Marketing & Web Development Services in India</title>
        <meta name="description" content="DiziGrow helps Indian businesses grow online with affordable premium digital services. From branding to web development, we serve restaurants, gyms, schools, and enterprises across India." />
        <meta name="keywords" content="digital marketing india, web development, branding design, SEO services, social media marketing, indian businesses" />
        <meta property="og:title" content="DiziGrow - Premium Digital Marketing & Web Development Services in India" />
        <meta property="og:description" content="DiziGrow helps Indian businesses grow online with affordable premium digital services. From branding to web development, we serve restaurants, gyms, schools, and enterprises across India." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://dizigrow.com" />
        <link rel="canonical" href="https://dizigrow.com" />
      </Helmet>

      {/* Hero Section */}
      <section className="gradient-purple min-h-[90vh] flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center animate-fade-in">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Grow Your Business
              <span className="block text-yellow-400">Digitally in India</span>
            </h1>
            <p className="text-xl md:text-2xl text-purple-100 mb-8 max-w-3xl mx-auto">
              From Restaurants to Enterprises, we help Indian businesses thrive online with 
              premium digital services at affordable prices.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-xl inline-flex items-center"
              >
                WhatsApp Now
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
              <Link
                to="/services"
                className="bg-white text-purple-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-50 transition-all duration-300 inline-flex items-center"
              >
                Explore Services
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Highlights */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-slide-up">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Complete digital solutions for Indian businesses of all sizes
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 animate-fade-in">
                <div className="p-8">
                  <div className="w-16 h-16 bg-purple-100 rounded-lg flex items-center justify-center mb-6 text-purple-600">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">{service.title}</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
                  <div className="flex flex-col gap-3">
                    <Link
                      to="/services"
                      className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-lg font-medium text-center transition-colors duration-300"
                    >
                      Get Quote
                    </Link>
                    <a
                      href={service.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg font-medium text-center transition-colors duration-300"
                    >
                      WhatsApp Now
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Packages Preview */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Choose Your Growth Plan</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Flexible packages designed for Indian businesses at every stage
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {packages.map((pkg, index) => (
              <div key={index} className={`bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 ${pkg.popular ? 'ring-4 ring-purple-600 transform scale-105' : ''}`}>
                {pkg.popular && (
                  <div className="bg-purple-600 text-white text-center py-2 rounded-t-xl">
                    <span className="font-semibold">Most Popular</span>
                  </div>
                )}
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{pkg.name}</h3>
                  <div className="flex items-baseline mb-4">
                    <span className="text-4xl font-bold text-purple-600">{pkg.price}</span>
                    <span className="text-gray-600 ml-1">{pkg.period}</span>
                  </div>
                  <p className="text-gray-600 mb-6">{pkg.description}</p>
                  <ul className="space-y-3 mb-8">
                    {pkg.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center">
                        <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center mr-3">
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        </div>
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href={`https://wa.me/919521281509?text=Hi%20DiziGrow%20Team,%20I%20want%20to%20start%20with%20your%20${pkg.name}.%20Please%20guide%20me.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg font-medium text-center transition-colors duration-300 inline-block"
                  >
                    Get Started
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose DiziGrow?</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We understand Indian businesses and deliver results that matter
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="h-10 w-10 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">500+ Happy Clients</h3>
              <p className="text-gray-600">From startups to enterprises across India</p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Target className="h-10 w-10 text-yellow-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Results Driven</h3>
              <p className="text-gray-600">Average 300% growth in client businesses</p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Zap className="h-10 w-10 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Quick Delivery</h3>
              <p className="text-gray-600">Fast turnaround without compromising quality</p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Globe className="h-10 w-10 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Pan India Support</h3>
              <p className="text-gray-600">24/7 support from Jaipur to every corner of India</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Success Stories</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              See how we've helped businesses across India grow digitally
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 p-8">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 italic leading-relaxed">"{testimonial.content}"</p>
                <div>
                  <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                  <p className="text-purple-600">{testimonial.business}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 gradient-purple">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-white mb-6">Ready to Grow Your Business?</h2>
          <p className="text-xl text-purple-100 mb-8">
            Join 500+ Indian businesses that trust DiziGrow for their digital growth
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 inline-flex items-center justify-center"
            >
              Start WhatsApp Chat
              <ArrowRight className="ml-2 h-5 w-5" />
            </a>
            <Link
              to="/contact"
              className="bg-white text-purple-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-50 transition-colors duration-300 inline-flex items-center justify-center"
            >
              Contact Form
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;