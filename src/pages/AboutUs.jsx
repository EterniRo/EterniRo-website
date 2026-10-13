import React from 'react';
import { Users, Code, TrendingUp, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { COMPANY, PRODUCT } from '../config/company';
import usePageMeta from '../hooks/usePageMeta';

const AboutUs = () => {
  usePageMeta(
    'About us',
    `${COMPANY.legalName} is a software company in Pune, India, and the maker of ${PRODUCT.name}.`,
  );

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative bg-brand-dark text-white py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Building Digital Excellence, <span className="text-brand-accent">Together.</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            We are more than just developers; we are your strategic technical partners. 
            At EterniRo, we combine deep industry experience with cutting-edge technology 
            to deliver solutions that drive real business growth.
          </p>
        </div>
      </section>

      {/* Our Story / Mission */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Who We Are</h2>
            <p className="text-gray-600 mb-4 leading-relaxed">
              EterniRo ({COMPANY.legalName}) was founded on a simple premise: <strong>Expertise shouldn't come with a prohibitive price tag</strong>. </p>
            <p className="text-gray-600 mb-4 leading-relaxed">
              We are a team of seasoned software engineers, architects, and designers with a proven track record of transforming complex challenges into intuitive digital products. We don't just write code; we understand your business goals and align our technology to meet them.
            </p>
            <p className="text-gray-600 mb-4 leading-relaxed">
              We also build our own products. <Link to="/field-force" className="text-brand-primary font-semibold hover:underline">{PRODUCT.name}</Link> helps
              pharma companies run their field sales teams: attendance, doctor visits, tour plans, daily call reports, orders and expenses.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="flex items-start gap-3">
                <CheckCircle className="text-brand-primary mt-1" size={20} />
                <span className="text-gray-700 font-medium">100% Client Satisfaction</span>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="text-brand-primary mt-1" size={20} />
                <span className="text-gray-700 font-medium">Agile Methodology</span>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="text-brand-primary mt-1" size={20} />
                <span className="text-gray-700 font-medium">Transparent Pricing</span>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="text-brand-primary mt-1" size={20} />
                <span className="text-gray-700 font-medium">Post-Delivery Support</span>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 bg-brand-primary/20 rounded-xl transform rotate-3"></div>
            <img 
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80" 
              alt="Team collaboration" 
              className="relative rounded-xl shadow-lg w-full object-cover h-96"
            />
          </div>
        </div>
      </section>

      {/* Why Choose Us - The "Trust" Factor */}
      <section className="bg-gray-50 py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900">Why Global Businesses Trust Us</h2>
            <p className="text-gray-600 mt-4">We deliver enterprise-grade quality with the agility of a startup.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card 
              icon={<Users size={40} />}
              title="Veteran Experts"
              desc="Our team consists of senior developers who have seen it all. We anticipate pitfalls before they happen, saving you time and money."
            />
            <Card 
              icon={<Code size={40} />}
              title="Full-Spectrum Tech"
              desc="From complex Web Apps and Desktop Software to PowerApps and PowerBI analytics, we cover your entire digital ecosystem."
            />
            <Card 
              icon={<TrendingUp size={40} />}
              title="Cost-Effective Innovation"
              desc="High quality doesn't have to be expensive. We use efficient architectures to deliver premium results within your budget."
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 text-center px-4">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">Ready to Start Your Project?</h2>
        <p className="text-gray-600 max-w-2xl mx-auto mb-8">
          Whether you need a new application from scratch or need to modernize legacy systems, our team is ready to deliver.
        </p>
        <Link 
          to="/contact" 
          className="inline-block bg-brand-primary text-white px-8 py-3 rounded-lg font-semibold hover:bg-brand-hover transition-colors shadow-lg hover:shadow-xl"
        >
          Let's Talk
        </Link>
      </section>
    </div>
  );
};

// Helper component for the cards to keep code clean
const Card = ({ icon, title, desc }) => (
  <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
    <div className="text-brand-primary mb-4">{icon}</div>
    <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
    <p className="text-gray-600 leading-relaxed">{desc}</p>
  </div>
);

export default AboutUs;