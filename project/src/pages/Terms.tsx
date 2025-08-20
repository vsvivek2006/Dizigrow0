import React from 'react';
import { Helmet } from 'react-helmet-async';

const Terms = () => {
  return (
    <>
      <Helmet>
        <title>Terms of Service - DiziGrow</title>
        <meta name="description" content="Terms of Service for DiziGrow digital marketing and web development services. Read our terms and conditions for using our services." />
        <link rel="canonical" href="https://dizigrow.com/terms" />
      </Helmet>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Terms of Service</h1>
        <p className="text-gray-600 mb-8">Last updated: January 1, 2025</p>

        <div className="prose prose-lg max-w-none">
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Acceptance of Terms</h2>
            <p className="text-gray-700 mb-4">
              By accessing and using DiziGrow's services, you accept and agree to be bound by the terms 
              and provision of this agreement. If you do not agree to abide by the above, please do not 
              use this service.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Services Provided</h2>
            <p className="text-gray-700 mb-4">
              DiziGrow provides digital marketing, web development, branding, and related services to 
              Indian businesses. Our services include but are not limited to:
            </p>
            <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2">
              <li>Website design and development</li>
              <li>Search engine optimization (SEO)</li>
              <li>Social media marketing and management</li>
              <li>Google Ads and Meta Ads management</li>
              <li>Branding and graphic design</li>
              <li>Content creation and marketing</li>
              <li>Custom digital solutions</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Payment Terms</h2>
            <p className="text-gray-700 mb-4">
              Payment terms are as follows:
            </p>
            <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2">
              <li>Monthly packages are billed in advance</li>
              <li>One-time projects require 50% advance payment</li>
              <li>Invoices are due within 7 days of receipt</li>
              <li>Late payments may incur additional charges</li>
              <li>All prices are in Indian Rupees (INR)</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Client Responsibilities</h2>
            <p className="text-gray-700 mb-4">
              Clients are responsible for:
            </p>
            <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2">
              <li>Providing accurate and complete information</li>
              <li>Timely communication and feedback</li>
              <li>Providing necessary access to accounts and platforms</li>
              <li>Compliance with all applicable laws and regulations</li>
              <li>Respecting intellectual property rights</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Intellectual Property</h2>
            <p className="text-gray-700 mb-4">
              Upon full payment, clients own the final deliverables created specifically for their 
              project. DiziGrow retains rights to methodologies, processes, and general knowledge 
              used in service delivery. We reserve the right to showcase completed work in our 
              portfolio unless otherwise agreed.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Confidentiality</h2>
            <p className="text-gray-700 mb-4">
              DiziGrow agrees to maintain confidentiality of all proprietary information shared by 
              clients during the course of service delivery. This includes business strategies, 
              customer data, and other sensitive information.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">7. Limitation of Liability</h2>
            <p className="text-gray-700 mb-4">
              DiziGrow's liability is limited to the amount paid for services. We are not responsible 
              for indirect damages, lost profits, or consequential damages arising from our services 
              or inability to provide services.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">8. Termination</h2>
            <p className="text-gray-700 mb-4">
              Either party may terminate services with 30 days written notice. Upon termination, 
              clients are responsible for payment of all services rendered up to the termination date. 
              All work products and intellectual property will be delivered upon full payment.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">9. Dispute Resolution</h2>
            <p className="text-gray-700 mb-4">
              Any disputes arising from these terms will be resolved through negotiation. If 
              negotiation fails, disputes will be resolved through arbitration in Jaipur, Rajasthan, 
              India, under Indian law.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">10. Changes to Terms</h2>
            <p className="text-gray-700 mb-4">
              DiziGrow reserves the right to modify these terms at any time. Changes will be 
              communicated to active clients with reasonable notice. Continued use of services 
              constitutes acceptance of modified terms.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Contact Information</h2>
            <p className="text-gray-700 mb-2">
              For questions about these Terms of Service, please contact us:
            </p>
            <div className="text-gray-700">
              <p>Email: hello@dizigrow.com</p>
              <p>Phone: +91-95212-81509</p>
              <p>Address: Jaipur, Rajasthan, India</p>
            </div>
          </section>
        </div>
      </div>
    </>
  );
};

export default Terms;