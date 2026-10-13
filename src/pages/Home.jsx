import React from 'react';
import { ArrowRight, Code, Zap, Database, Globe, CheckCircle, Smartphone, MapPin, ClipboardList, Receipt, CalendarDays } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PRODUCT } from '../config/company';
import usePageMeta from '../hooks/usePageMeta';

const Home = () => {
  usePageMeta(
    null,
    'Eterniro Private Limited builds business software: EterniRo Field Force for pharma field teams, custom web apps and process automation. Based in Pune, India.',
  );

  return (
    <div className="overflow-hidden">
      
      {/* --- HERO SECTION --- */}
      <section className="relative bg-gradient-to-br from-brand-light via-brand-50 to-white pt-20 pb-32">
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
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link to="/contact" className="px-8 py-4 bg-brand-primary text-white font-bold rounded-full shadow-lg hover:bg-brand-hover transition transform hover:-translate-y-1 flex items-center gap-2">
              Start a Project <ArrowRight size={20} />
            </Link>
            <Link to="/field-force" className="px-8 py-4 bg-white text-brand-primary font-bold rounded-full border border-brand-100 shadow-sm hover:border-brand-primary transition flex items-center gap-2">
              Explore {PRODUCT.name}
            </Link>
          </div>
        </div>
      </section>

      {/* --- OUR PRODUCT --- */}
      <section className="py-24 bg-brand-50/60 border-y border-brand-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-brand-primary">Our product</p>
            <h2 className="mt-2 text-3xl md:text-4xl font-bold text-brand-dark">{PRODUCT.name}</h2>
            <p className="mt-4 text-lg text-gray-600 leading-relaxed">
              The field-sales app for pharma companies. Medical representatives record attendance, doctor visits,
              daily call reports, orders and expenses on their phone; managers approve and follow their team's work
              from the web.
            </p>
            <Link to="/field-force" className="mt-8 inline-flex items-center gap-2 px-6 py-3 bg-brand-primary text-white font-semibold rounded-lg hover:bg-brand-hover transition">
              See how it works <ArrowRight size={18} />
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <ProductPoint icon={<MapPin />} title="Attendance & visits" desc="Punch in and check in at doctors and chemists, with location." />
            <ProductPoint icon={<CalendarDays />} title="Tour plans" desc="Monthly plans by headquarters and route, approved by managers." />
            <ProductPoint icon={<ClipboardList />} title="Daily call reports" desc="Visits, samples and orders roll up into the day's report." />
            <ProductPoint icon={<Receipt />} title="Expenses" desc="Claims with receipts, approved and paid within company limits." />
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
              icon={<Globe className="text-brand-accent" />} 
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
            <Code size={64} className="text-brand-accent mb-6" />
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

const ProductPoint = ({ icon, title, desc }) => (
  <div className="p-5 bg-white rounded-xl border border-brand-100 shadow-sm">
    <div className="text-brand-accent mb-3">{React.cloneElement(icon, { size: 26 })}</div>
    <h3 className="font-bold text-brand-dark">{title}</h3>
    <p className="mt-1 text-sm text-gray-600 leading-relaxed">{desc}</p>
  </div>
);

const FeatureRow = ({ title, desc }) => (
  <div className="flex gap-4">
    <div className="mt-1 bg-brand-accent/20 p-1 rounded h-fit">
      <CheckCircle size={20} className="text-brand-accent" />
    </div>
    <div>
      <h4 className="font-bold text-white">{title}</h4>
      <p className="text-gray-400 text-sm">{desc}</p>
    </div>
  </div>
);

export default Home;