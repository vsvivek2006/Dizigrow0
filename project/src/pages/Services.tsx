import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { 
  Palette, 
  TrendingUp, 
  Globe, 
  Video, 
  Instagram, 
  Search, 
  Mail, 
  PenTool,
  Smartphone,
  ShoppingCart,
  MessageSquare,
  Target,
  FileText,
  Camera,
  ArrowRight
} from 'lucide-react';

const Services = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const serviceCategories = [
    { id: 'all', name: 'All Services' },
    { id: 'branding', name: 'Branding & Design' },
    { id: 'marketing', name: 'Digital Marketing' },
    { id: 'development', name: 'Web Development' },
    { id: 'custom', name: 'Custom Solutions' }
  ];

  const services = [
    // Branding & Design
    {
      id: 'logo-design',
      name: 'Logo Design',
      category: 'branding',
      description: 'Professional logos that represent your brand identity and values',
      icon: <Palette className="h-8 w-8" />,
      features: ['Multiple concepts', 'Vector files', 'Brand guidelines', 'Unlimited revisions'],
      whatsapp: "https://wa.me/919521281509?text=Hi%20DiziGrow%20Team,%20I%20am%20interested%20in%20your%20Logo%20Design%20service.%20Please%20share%20more%20details."
    },
    {
      id: 'graphic-design',
      name: 'Graphic Design',
      category: 'branding',
      description: 'Creative graphics for all your business needs and marketing materials',
      icon: <PenTool className="h-8 w-8" />,
      features: ['Business cards', 'Brochures', 'Social media graphics', 'Marketing materials'],
      whatsapp: "https://wa.me/919521281509?text=Hi%20DiziGrow%20Team,%20I%20am%20interested%20in%20your%20Graphic%20Design%20service.%20Please%20share%20more%20details."
    },
    {
      id: 'wedding-invitation',
      name: 'Wedding Invitation Design',
      category: 'branding',
      description: 'Beautiful, custom wedding invitations that capture your special moment',
      icon: <FileText className="h-8 w-8" />,
      features: ['Custom designs', 'Print-ready files', 'Multiple formats', 'Traditional & modern styles'],
      whatsapp: "https://wa.me/919521281509?text=Hi%20DiziGrow%20Team,%20I%20am%20interested%20in%20your%20Wedding%20Invitation%20Design%20service.%20Please%20share%20more%20details."
    },
    {
      id: 'wedding-illustration',
      name: 'Wedding Illustration',
      category: 'branding',
      description: 'Custom illustrations for your wedding cards and ceremonies',
      icon: <Camera className="h-8 w-8" />,
      features: ['Portrait illustrations', 'Venue drawings', 'Custom characters', 'Traditional themes'],
      whatsapp: "https://wa.me/919521281509?text=Hi%20DiziGrow%20Team,%20I%20am%20interested%20in%20your%20Wedding%20Illustration%20service.%20Please%20share%20more%20details."
    },
    {
      id: 'wedding-card',
      name: 'Wedding Card Design',
      category: 'branding',
      description: 'Complete wedding card design with traditional Indian aesthetics',
      icon: <FileText className="h-8 w-8" />,
      features: ['Traditional designs', 'Modern layouts', 'Multi-language support', 'Print coordination'],
      whatsapp: "https://wa.me/919521281509?text=Hi%20DiziGrow%20Team,%20I%20am%20interested%20in%20your%20Wedding%20Card%20Design%20service.%20Please%20share%20more%20details."
    },

    // Digital Marketing
    {
      id: 'social-media',
      name: 'Instagram & Facebook Management',
      category: 'marketing',
      description: 'Complete social media management to grow your online presence',
      icon: <Instagram className="h-8 w-8" />,
      features: ['Content creation', 'Daily posting', 'Community management', 'Growth strategies'],
      whatsapp: "https://wa.me/919521281509?text=Hi%20DiziGrow%20Team,%20I%20am%20interested%20in%20your%20Instagram%20%26%20Facebook%20Management%20service.%20Please%20share%20more%20details."
    },
    {
      id: 'meta-ads',
      name: 'Meta Ads',
      category: 'marketing',
      description: 'Facebook and Instagram advertising campaigns that convert',
      icon: <Target className="h-8 w-8" />,
      features: ['Campaign setup', 'Ad creative design', 'Audience targeting', 'Performance optimization'],
      whatsapp: "https://wa.me/919521281509?text=Hi%20DiziGrow%20Team,%20I%20am%20interested%20in%20your%20Meta%20Ads%20service.%20Please%20share%20more%20details."
    },
    {
      id: 'google-ads',
      name: 'Google Ads',
      category: 'marketing',
      description: 'Google advertising campaigns to reach customers at the right moment',
      icon: <Search className="h-8 w-8" />,
      features: ['Keyword research', 'Ad copy creation', 'Landing page optimization', 'ROI tracking'],
      whatsapp: "https://wa.me/919521281509?text=Hi%20DiziGrow%20Team,%20I%20am%20interested%20in%20your%20Google%20Ads%20service.%20Please%20share%20more%20details."
    },
    {
      id: 'seo',
      name: 'SEO',
      category: 'marketing',
      description: 'Search engine optimization to improve your website visibility',
      icon: <TrendingUp className="h-8 w-8" />,
      features: ['Keyword optimization', 'Technical SEO', 'Content optimization', 'Local SEO'],
      whatsapp: "https://wa.me/919521281509?text=Hi%20DiziGrow%20Team,%20I%20am%20interested%20in%20your%20SEO%20service.%20Please%20share%20more%20details."
    },
    {
      id: 'email-marketing',
      name: 'Email Marketing',
      category: 'marketing',
      description: 'Email campaigns that engage customers and drive sales',
      icon: <Mail className="h-8 w-8" />,
      features: ['Email design', 'Automation setup', 'List management', 'Analytics tracking'],
      whatsapp: "https://wa.me/919521281509?text=Hi%20DiziGrow%20Team,%20I%20am%20interested%20in%20your%20Email%20Marketing%20service.%20Please%20share%20more%20details."
    },
    {
      id: 'content-writing',
      name: 'Content Writing',
      category: 'marketing',
      description: 'Engaging content that connects with your audience and drives action',
      icon: <PenTool className="h-8 w-8" />,
      features: ['Website copy', 'Blog posts', 'Social media content', 'Product descriptions'],
      whatsapp: "https://wa.me/919521281509?text=Hi%20DiziGrow%20Team,%20I%20am%20interested%20in%20your%20Content%20Writing%20service.%20Please%20share%20more%20details."
    },
    {
      id: 'blog-management',
      name: 'Blog Management',
      category: 'marketing',
      description: 'Complete blog management to establish thought leadership',
      icon: <FileText className="h-8 w-8" />,
      features: ['Content strategy', 'Regular posting', 'SEO optimization', 'Performance tracking'],
      whatsapp: "https://wa.me/919521281509?text=Hi%20DiziGrow%20Team,%20I%20am%20interested%20in%20your%20Blog%20Management%20service.%20Please%20share%20more%20details."
    },

    // Web Development
    {
      id: 'website-design',
      name: 'Website Design',
      category: 'development',
      description: 'Modern, responsive websites that convert visitors to customers',
      icon: <Globe className="h-8 w-8" />,
      features: ['Responsive design', 'Fast loading', 'SEO optimized', 'Mobile-first approach'],
      whatsapp: "https://wa.me/919521281509?text=Hi%20DiziGrow%20Team,%20I%20am%20interested%20in%20your%20Website%20Design%20service.%20Please%20share%20more%20details."
    },
    {
      id: 'wordpress',
      name: 'WordPress Development',
      category: 'development',
      description: 'Custom WordPress websites with easy content management',
      icon: <Globe className="h-8 w-8" />,
      features: ['Custom themes', 'Plugin integration', 'Easy management', 'Security optimization'],
      whatsapp: "https://wa.me/919521281509?text=Hi%20DiziGrow%20Team,%20I%20am%20interested%20in%20your%20WordPress%20Development%20service.%20Please%20share%20more%20details."
    },
    {
      id: 'shopify',
      name: 'Shopify Store Setup',
      category: 'development',
      description: 'Complete e-commerce stores on Shopify platform',
      icon: <ShoppingCart className="h-8 w-8" />,
      features: ['Store setup', 'Product upload', 'Payment integration', 'Theme customization'],
      whatsapp: "https://wa.me/919521281509?text=Hi%20DiziGrow%20Team,%20I%20am%20interested%20in%20your%20Shopify%20Store%20Setup%20service.%20Please%20share%20more%20details."
    },
    {
      id: 'mobile-app',
      name: 'Mobile App UI & Development',
      category: 'development',
      description: 'Mobile app design and development for iOS and Android',
      icon: <Smartphone className="h-8 w-8" />,
      features: ['UI/UX design', 'Cross-platform development', 'App store optimization', 'Backend integration'],
      whatsapp: "https://wa.me/919521281509?text=Hi%20DiziGrow%20Team,%20I%20am%20interested%20in%20your%20Mobile%20App%20UI%20%26%20Development%20service.%20Please%20share%20more%20details."
    },

    // Custom Solutions
    {
      id: 'video-editing',
      name: 'Video Editing',
      category: 'custom',
      description: 'Professional video editing for marketing and business needs',
      icon: <Video className="h-8 w-8" />,
      features: ['Promotional videos', 'Social media videos', 'Event coverage', 'Animation integration'],
      whatsapp: "https://wa.me/919521281509?text=Hi%20DiziGrow%20Team,%20I%20am%20interested%20in%20your%20Video%20Editing%20service.%20Please%20share%20more%20details."
    },
    {
      id: 'consulting',
      name: 'Branding & Marketing Consulting',
      category: 'custom',
      description: 'Strategic consulting to align your brand with business goals',
      icon: <MessageSquare className="h-8 w-8" />,
      features: ['Brand strategy', 'Marketing planning', 'Growth consulting', 'Digital transformation'],
      whatsapp: "https://wa.me/919521281509?text=Hi%20DiziGrow%20Team,%20I%20am%20interested%20in%20your%20Branding%20%26%20Marketing%20Consulting%20service.%20Please%20share%20more%20details."
    },
    {
      id: 'custom-packages',
      name: 'Custom Packages',
      category: 'custom',
      description: 'Tailored service packages designed specifically for your business needs',
      icon: <Target className="h-8 w-8" />,
      features: ['Needs assessment', 'Custom pricing', 'Flexible timeline', 'Dedicated support'],
      whatsapp: "https://wa.me/919521281509?text=Hi%20DiziGrow%20Team,%20I%20am%20interested%20in%20your%20Custom%20Packages%20service.%20Please%20share%20more%20details."
    }
  ];

  const filteredServices = selectedCategory === 'all' 
    ? services 
    : services.filter(service => service.category === selectedCategory);

  return (
    <>
      <Helmet>
        <title>Digital Marketing & Web Development Services - DiziGrow</title>
        <meta name="description" content="Complete digital services for Indian businesses: branding, web development, SEO, social media marketing, Google ads, and more. Get a quote today!" />
        <meta name="keywords" content="digital marketing services, web development india, branding design, SEO services, social media marketing, google ads" />
        <link rel="canonical" href="https://dizigrow.com/services" />
      </Helmet>

      {/* Hero Section */}
      <section className="gradient-purple py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Our Services</h1>
          <p className="text-xl text-purple-100 max-w-3xl mx-auto">
            Comprehensive digital solutions to help your business grow online. 
            From branding to development, we've got you covered.
          </p>
        </div>
      </section>

      {/* Service Categories Filter */}
      <section className="py-12 bg-white sticky top-16 z-40 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {serviceCategories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                  selectedCategory === category.id
                    ? 'bg-purple-600 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-600 hover:bg-purple-100 hover:text-purple-600'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredServices.map((service) => (
              <div key={service.id} className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 animate-fade-in">
                <div className="p-8">
                  <div className="w-16 h-16 bg-purple-100 rounded-lg flex items-center justify-center mb-6 text-purple-600">
                    {service.icon}
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-4">{service.name}</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
                  
                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-900 mb-3">What's Included:</h4>
                    <ul className="space-y-2">
                      {service.features.map((feature, index) => (
                        <li key={index} className="flex items-center text-sm text-gray-600">
                          <div className="w-4 h-4 bg-green-100 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          </div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="flex flex-col gap-3">
                    <button className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-300 inline-flex items-center justify-center">
                      Get Quote
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </button>
                    <a
                      href={service.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-300 text-center inline-flex items-center justify-center"
                    >
                      WhatsApp Now
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">How We Work</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Our proven process ensures quality delivery and your complete satisfaction
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-purple-600">1</span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Consultation</h3>
              <p className="text-gray-600">Understanding your business needs and goals</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-yellow-600">2</span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Strategy</h3>
              <p className="text-gray-600">Creating a customized plan for your success</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-green-600">3</span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Execution</h3>
              <p className="text-gray-600">Implementing the strategy with precision</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-blue-600">4</span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Results</h3>
              <p className="text-gray-600">Delivering measurable growth and success</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 gradient-purple">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-6">Ready to Get Started?</h2>
          <p className="text-xl text-purple-100 mb-8">
            Choose any service above or let's discuss a custom package for your business needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://wa.me/919521281509?text=Hi%20DiziGrow%20Team,%20I%20want%20to%20discuss%20my%20business%20requirements.%20Please%20help%20me%20choose%20the%20right%20services."
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 inline-flex items-center justify-center"
            >
              Discuss Requirements
              <ArrowRight className="ml-2 h-5 w-5" />
            </a>
            <a
              href="https://wa.me/919521281509?text=Hi%20DiziGrow%20Team,%20I%20want%20to%20get%20a%20quote%20for%20multiple%20services.%20Please%20share%20package%20details."
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-purple-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-50 transition-colors duration-300 inline-flex items-center justify-center"
            >
              Get Package Quote
              <ArrowRight className="ml-2 h-5 w-5" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
};

export default Services;