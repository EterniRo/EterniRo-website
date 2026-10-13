import React, { useState } from 'react';
import { Briefcase } from 'lucide-react';
import HiringModal from '../components/HiringModal';
import { COMPANY } from '../config/company';
import usePageMeta from '../hooks/usePageMeta';

const Career = () => {
  usePageMeta('Careers', 'Careers at EterniRo. See our openings or send your resume for future opportunities.');

  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleViewDetails = () => {
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-brand-dark mb-4">Join Our Team</h1>
          <p className="text-gray-600">
            At EterniRo, we are always looking for passionate developers to help us build the future.
          </p>
        </div>

        <div className="space-y-6">
          <JobCard
            title="Frontend Developer (React)"
            type="Full-Time / Remote"
            desc="We are looking for a React specialist with a keen eye for UI/UX and experience in Tailwind CSS."
            closed
            onOpenModal={handleViewDetails}
          />

          <JobCard
            title=".NET Backend Engineer"
            type="Contract / Hybrid"
            desc="Seeking an expert in ASP.NET Core and SQL Server to handle robust enterprise architectures."
            closed
            onOpenModal={handleViewDetails}
          />

          <div className="p-8 bg-white rounded-xl shadow-sm text-center border border-gray-200 mt-8">
            <h3 className="text-lg font-semibold text-gray-800">Don't see a fit?</h3>
            <p className="text-gray-500 mt-2 mb-6">We are growing fast. Send your resume for future opportunities.</p>
            <a href={`mailto:${COMPANY.careersEmail}`} className="px-6 py-2 bg-brand-dark text-white rounded-lg hover:bg-black transition">
              Email Resume
            </a>
          </div>
        </div>
      </div>

      <HiringModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />

    </div>
  );
};

const JobCard = ({ title, type, desc, closed, onOpenModal }) => (
  <div className={`bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 transition-colors ${closed ? 'opacity-80' : 'hover:border-brand-primary'}`}>
    <div>
      <div className="flex items-center gap-3 mb-2">
        <Briefcase size={18} className={closed ? 'text-gray-400' : 'text-brand-primary'} />
        <h3 className="text-xl font-bold text-brand-dark">{title}</h3>
      </div>
      <p className="text-gray-600 max-w-xl">{desc}</p>
    </div>
    <div className="flex flex-col items-start md:items-end gap-2 min-w-max">
      <div className="flex items-center gap-2">
        {closed && (
          <span className="text-xs font-semibold bg-gray-200 text-gray-700 px-3 py-1 rounded-full">Closed</span>
        )}
        <span className="text-xs font-semibold bg-brand-50 text-brand-hover px-3 py-1 rounded-full">{type}</span>
      </div>
      <button
        onClick={onOpenModal}
        className="text-brand-primary font-semibold text-sm hover:underline"
      >View Details</button>
    </div>
  </div>
);

export default Career;
