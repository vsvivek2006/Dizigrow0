import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Check, Star, ArrowRight } from 'lucide-react';

const Pricing = () => {
  const packages = [
    {
      name: 'Starter Package',
      subtitle: 'Perfect for Small Businesses',
      price: '₹15,000',
      period: '/month',
      originalPrice: '₹20,000',
      description: 'Everything you need to start your digital journey',
      features: [
        'Professional Logo Design',
        'Basic Website (5 pages)',
        'Social Media Account Setup',
        'Basic SEO Setup',
        'Google My Business Setup',
        'Monthly Analytics Report',
        'Email Support',
        '2 Design Revisions'
      ],
      whatsapp: "https://wa.me/919521281509?text=Hi%20DiziGrow%20Team,%20I%20want%20to%20start%20with%20your%20Starter%20Package.%20Please%20guide%20me.",
      popular: false,
      color: 'purple'
    },
    {
      name: 'Growth Package',
      subtitle: 'Most Popular for Growing Businesses',
      price: '₹35,000',
      period: '/month',
      originalPrice: '₹45,000',
      description: 'Complete digital marketing solution for serious growth',
      features: [
        'Complete Brand Identity Package',
        'Professional Website (10 pages)',
        'Social Media Management (Instagram + Facebook)',
        'Google Ads Campaign Management',
        'Advanced SEO Optimization',
        'Content Creation (10 posts/month)',
        'Monthly Strategy Consultation',
        'WhatsApp Business Setup',
        'Lead Generation System',
        'Performance Dashboard',
        'Priority Support',
        'Unlimited Design Revisions'
      ],
      whatsapp: "https://wa.me/919521281509?text=Hi%20DiziGrow%20Team,%20I%20want%20to%20start%20with%20your%20Growth%20Package.%20Please%20guide%20me.",
      popular: true,
      color: 'green'
    },
    {
      name: 'Enterprise Package',
      subtitle: 'For Large Businesses & Corporations',
      price: '₹75,000',
      period: '/month',
      originalPrice: '₹95,000',
      description: 'Premium digital transformation with dedicated support',
      features: [
        'Complete Digital Transformation',
        'Custom Website + E-commerce',
        'Multi-channel Marketing Strategy',
        'Advanced Analytics & Reporting',
        'Dedicated Account Manager',
        'Custom Mobile App Development',
        'Video Marketing Content',
        'Influencer Campaign Management',
        'Advanced Automation Setup',
        'Competitor Analysis Reports',
        'Monthly Business Reviews',
        '24/7 Priority Support',
        'Custom Integrations',
        'Unlimited Everything'
      ],
      whatsapp: "https://wa.me/919521281509?text=Hi%20DiziGrow%20Team,%20I%20want%20to%20start%20with%20your%20Enterprise%20Package.%20Please%20guide%20me.",
      popular: false,
      color: 'gold'
    }
  ];

  const individualServices = [
    { name: 'Logo Design', price: '₹5,000', timeline: '3-5 days' },
    { name: 'Website Design (Basic)', price: '₹15,000', timeline: '7-10 days' },
    { name: 'Website Design (Advanced)', price: '₹35,000', timeline: '15-20 days' },
    { name: 'Social Media Management', price: '₹12,000', timeline: 'Monthly' },
    { name: 'Google Ads Setup + Management', price: '₹18,000', timeline: 'Monthly' },
    { name: 'SEO Optimization', price: '₹15,000', timeline: 'Monthly' },
    { name: 'Content Writing (10 articles)', price: '₹8,000', timeline: '1 week' },
    { name: 'Video Editing (5 videos)', price: '₹10,000', timeline: '5-7 days' },
    { name: 'E-commerce Store Setup', price: '₹25,000', timeline: '10-15 days' },
    { name: 'Mobile App UI Design', price: '₹20,000', timeline: '7-10 days' },
    { name: 'Branding Package (Complete)', price: '₹30,000', timeline: '10-12 days' },
    { name: 'Wedding Invitation Design', price: '₹3,000', timeline: '2-3 days' }
  ];

  const faqs = [
    {
      question: 'Are there any setup fees?',
      answer: 'No setup fees! The pricing you see is all-inclusive. We believe in transparent pricing with no hidden costs.'
    },
    {
      question: 'Can I change my package anytime?',
      answer: 'Yes, you can upgrade or downgrade your package anytime. We\'ll adjust the billing accordingly from the next cycle.'
    },
    {
      question: 'Do you offer custom packages?',
      answer: 'Absolutely! We can create custom packages tailored to your specific business needs and budget.'
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept bank transfers, UPI, credit/debit cards, and can set up EMI options for annual payments.'
    },
    {
      question: 'Is there a long-term contract?',
      answer: 'No long-term contracts required. You can cancel anytime with 30 days notice. We prefer to earn your business every month.'
    },
    {
      question: 'Do you provide refunds?',
      answer: 'Yes, we offer a 30-day money-back guarantee if you\'re not satisfied with our services.'
    }
  ];

  return (
    <>
      <Helmet>
        <title>Pricing Plans - Affordable Digital Marketing Packages | DiziGrow</title>
        <meta name="description" content="Transparent pricing for digital marketing services. Choose from Starter (₹15k), Growth (₹35k), or Enterprise (₹75k) packages. No hidden fees, cancel anytime." />
        <meta name="keywords" content="digital marketing pricing, web development cost, branding package prices, affordable digital services india" />
        <link rel="canonical" href="https://dizigrow.com/pricing" />
      </Helmet>

      {/* Hero Section */}
      <section className="gradient-purple py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Transparent Pricing</h1>
          <p className="text-xl text-purple-100 max-w-3xl mx-auto mb-8">
            No hidden fees, no surprises. Choose the perfect package for your business 
            or pick individual services as needed.
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-purple-100">
            <div className="flex items-center">
              <Check className="h-5 w-5 mr-2" />
              <span>30-day money back guarantee</span>
            </div>
            <div className="flex items-center">
              <Check className="h-5 w-5 mr-2" />
              <span>No long-term contracts</span>
            </div>
            <div className="flex items-center">
              <Check className="h-5 w-5 mr-2" />
              <span>Cancel anytime</span>
            </div>
          </div>
        </div>
      </section>

      {/* Packages Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Choose Your Growth Plan</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              All packages include dedicated support and are designed to grow your business effectively
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {packages.map((pkg, index) => (
              <div 
                key={index} 
                className={`bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 relative overflow-hidden ${
                  pkg.popular ? 'ring-4 ring-green-400 transform scale-105' : ''
                }`}
              >
                {pkg.popular && (
                  <div className="absolute top-0 left-0 right-0 bg-green-500 text-white text-center py-3 font-bold">
                    <Star className="inline h-4 w-4 mr-1" />
                    MOST POPULAR
                    <Star className="inline h-4 w-4 ml-1" />
                  </div>
                )}

                <div className={`p-8 ${pkg.popular ? 'pt-16' : ''}`}>
                  {/* Header */}
                  <div className="text-center mb-8">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{pkg.name}</h3>
                    <p className="text-gray-600 mb-4">{pkg.subtitle}</p>
                    <div className="flex items-center justify-center mb-2">
                      <span className="text-gray-400 line-through text-lg mr-2">{pkg.originalPrice}</span>
                      <span className="text-4xl font-bold text-gray-900">{pkg.price}</span>
                      <span className="text-gray-600 ml-1">{pkg.period}</span>
                    </div>
                    <p className="text-gray-500 text-sm">{pkg.description}</p>
                  </div>

                  {/* Features */}
                  <ul className="space-y-3 mb-8">
                    {pkg.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start">
                        <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center mt-0.5 mr-3 flex-shrink-0">
                          <Check className="w-3 h-3 text-green-600" />
                        </div>
                        <span className="text-gray-700 text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <a
                    href={pkg.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full py-4 px-6 rounded-xl font-bold text-lg transition-all duration-300 transform hover:scale-105 inline-flex items-center justify-center ${
                      pkg.popular
                        ? 'bg-green-500 hover:bg-green-600 text-white shadow-lg'
                        : 'bg-purple-600 hover:bg-purple-700 text-white'
                    }`}
                  >
                    Get Started
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Individual Services */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Individual Service Pricing</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Need specific services only? Choose individual services with flexible pricing
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {individualServices.map((service, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 p-6">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="font-bold text-gray-900 text-lg">{service.name}</h3>
                  <span className="text-2xl font-bold text-purple-600">{service.price}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 text-sm">Timeline: {service.timeline}</span>
                  <a
                    href={`https://wa.me/919521281509?text=Hi%20DiziGrow%20Team,%20I%20am%20interested%20in%20your%20${service.name}%20service.%20Please%20share%20more%20details.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                  >
                    Order Now
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Our Pricing */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Our Pricing Works</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Transparent, flexible, and designed to give you the best value for your investment
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">💰</span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">No Hidden Costs</h3>
              <p className="text-gray-600 text-sm">What you see is what you pay. No surprise charges or hidden fees.</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🔄</span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Flexible Plans</h3>
              <p className="text-gray-600 text-sm">Change, upgrade, or cancel anytime. No long-term contracts required.</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🎯</span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Value-Based Pricing</h3>
              <p className="text-gray-600 text-sm">Pricing based on the value we deliver, not just time spent.</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🛡️</span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Money-Back Guarantee</h3>
              <p className="text-gray-600 text-sm">30-day money-back guarantee if you're not satisfied.</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
            <p className="text-xl text-gray-600">
              Got questions about our pricing? We've got answers.
            </p>
          </div>

          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-shadow duration-300 p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-3">{faq.question}</h3>
                <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 gradient-purple">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-6">Ready to Get Started?</h2>
          <p className="text-xl text-purple-100 mb-8">
            Choose a package above or let's discuss a custom solution for your business needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://wa.me/919521281509?text=Hi%20DiziGrow%20Team,%20I%20want%20to%20discuss%20which%20package%20is%20best%20for%20my%20business.%20Please%20help%20me%20choose."
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 inline-flex items-center justify-center"
            >
              Get Package Recommendation
              <ArrowRight className="ml-2 h-5 w-5" />
            </a>
            <a
              href="https://wa.me/919521281509?text=Hi%20DiziGrow%20Team,%20I%20need%20a%20custom%20quote%20for%20my%20specific%20requirements.%20Please%20help%20me."
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-purple-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-50 transition-colors duration-300 inline-flex items-center justify-center"
            >
              Request Custom Quote
              <ArrowRight className="ml-2 h-5 w-5" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
};

export default Pricing;