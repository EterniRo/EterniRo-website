import React from 'react';
import { ArrowRight, Code, Zap, Database, Globe, CheckCircle, Smartphone } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="overflow-hidden">
      
      {/* --- HERO SECTION --- */}
      <section className="relative bg-gradient-to-br from-brand-light via-blue-50 to-white pt-20 pb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-7xl font-extrabold text-brand-dark mb-6 tracking-tight leading-relaxed md:leading-[1.3]">
  Innovating Your Business Through 
  <span className="gradient-text block mt-4 md:mt-2 pb-2">
    Digital Excellence
  </span>
</h1>
          <p className="mt-4 max-w-3xl mx-auto text-xl text-gray-600 leading-relaxed">
            We turn complex business problems into elegant, cost-effective software. 
            Your partner in Custom Web Apps and Enterprise Automation.
          </p>
          <div className="mt-10 flex justify-center gap-4">
            <Link to="/contact" className="px-8 py-4 bg-brand-primary text-white font-bold rounded-full shadow-lg hover:bg-blue-700 transition transform hover:-translate-y-1 flex items-center gap-2">
              Start a Project <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* --- WHAT WE OFFER (Brochure Section) --- */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-brand-dark">What We Offer</h2>
            <p className="mt-4 text-gray-500 max-w-2xl mx-auto">
              We provide comprehensive IT solutions tailored to diverse business needs
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <ServiceCard 
              icon={<Globe className="text-blue-500" />} 
              title="Web App Development" 
              desc="High-performance, responsive websites built with React and .NET." 
            />
            <ServiceCard 
              icon={<Zap className="text-yellow-500" />} 
              title="Power Apps & Automation" 
              desc="Streamline operations with Microsoft Power Platform workflows." 
            />
            <ServiceCard 
              icon={<Database className="text-purple-500" />} 
              title="IT Consultancy" 
              desc="Expert guidance on selecting the right cost-effective tech stack." 
            />
            <ServiceCard 
              icon={<Smartphone className="text-green-500" />} 
              title="Future-Ready Arch" 
              desc="Scalable backends prepared for mobile and seamless integration." 
            />
          </div>
        </div>
      </section>

      {/* --- WHY CHOOSE US (Brochure Section) --- */}
      <section className="py-24 bg-brand-dark text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-bold mb-6">Why Choose Us?</h2>
            <p className="text-gray-300 mb-8 text-lg">
              We combine technical expertise with cost-effective strategies. Our solutions are designed to solve your specific business challenges while ensuring high performance.
            </p>
            <div className="space-y-6">
              <FeatureRow title="Full-Stack Expertise" desc="Deep experience in frontend and backend engineering." />
              <FeatureRow title="Cost-Effective Deployment" desc="Modern strategies to minimize server costs." />
              <FeatureRow title="Client-Centric Approach" desc="We understand your business logic first." />
            </div>
          </div>
          <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700 relative">
            <Code size={64} className="text-brand-primary mb-6" />
            <h3 className="text-2xl font-bold mb-4">Our Advantage</h3>
            <p className="text-gray-400">
              We are committed to excellence. Our development process is designed to be transparent, efficient, and tailored to your specific goals.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-4">
               {['Rapid Delivery', 'Modern Tech Stack', 'Scalability', 'Seamless Support'].map((item, i) => (
                 <div key={i} className="flex items-center gap-2 text-sm font-semibold text-white">
                   <CheckCircle size={16} className="text-brand-accent" /> {item}
                 </div>
               ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

// Sub-components for Home to keep it clean
const ServiceCard = ({ icon, title, desc }) => (
  <div className="p-6 bg-gray-50 rounded-xl border border-gray-100 hover:shadow-xl transition-shadow group">
    <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center shadow-sm mb-4 group-hover:scale-110 transition-transform">
      {React.cloneElement(icon, { size: 28 })}
    </div>
    <h3 className="text-xl font-bold text-brand-dark mb-2">{title}</h3>
    <p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
  </div>
);

const FeatureRow = ({ title, desc }) => (
  <div className="flex gap-4">
    <div className="mt-1 bg-brand-primary/20 p-1 rounded h-fit">
      <CheckCircle size={20} className="text-brand-primary" />
    </div>
    <div>
      <h4 className="font-bold text-white">{title}</h4>
      <p className="text-gray-400 text-sm">{desc}</p>
    </div>
  </div>
);

export default Home;