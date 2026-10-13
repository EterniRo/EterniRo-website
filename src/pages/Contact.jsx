import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Mail, Phone, MapPin, Send, Loader2 } from 'lucide-react';
import { COMPANY } from '../config/company';
import usePageMeta from '../hooks/usePageMeta';

// Web3Forms access key — public by design (it only lets the form send to our inbox)
const WEB3FORMS_KEY = '020357ec-ef3d-4813-8c1f-66ee3ff77a19';

const TOPICS = [
  { value: 'field-force-demo', label: 'EterniRo Field Force — request a demo' },
  { value: 'project', label: 'A custom software project' },
  { value: 'other', label: 'Something else' },
];

const Contact = () => {
  usePageMeta(
    'Contact us',
    `Talk to EterniRo about EterniRo Field Force or a custom software project. Email ${COMPANY.email} or call ${COMPANY.phone}.`,
  );
  const [searchParams] = useSearchParams();
  const initialTopic = TOPICS.some((t) => t.value === searchParams.get('topic')) ? searchParams.get('topic') : 'project';

  const [status, setStatus] = useState({ state: 'idle', message: '' });
  const sending = status.state === 'sending';

  const onSubmit = async (event) => {
    event.preventDefault();
    const form = event.target;
    setStatus({ state: 'sending', message: '' });

    const formData = new FormData(form);
    formData.append('access_key', WEB3FORMS_KEY);
    const topic = TOPICS.find((t) => t.value === formData.get('topic'));
    formData.append('subject', `Website enquiry: ${topic ? topic.label : 'General'}`);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      });
      const data = await response.json();
      if (data.success) {
        setStatus({ state: 'sent', message: "Thank you! Your message has been sent. We'll get back to you soon." });
        form.reset();
      } else {
        setStatus({ state: 'error', message: data.message || 'Your message could not be sent. Please try again.' });
      }
    } catch {
      setStatus({
        state: 'error',
        message: `Your message could not be sent. Please check your connection and try again, or email us at ${COMPANY.email}.`,
      });
    }
  };

  return (
    <div className="min-h-screen bg-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-16">

          {/* Info Side */}
          <div>
            <h1 className="text-4xl font-bold text-brand-dark mb-6">Let's Discuss Your Project</h1>
            <p className="text-gray-600 text-lg mb-8">
              Want a demo of EterniRo Field Force, or have an idea for custom software? Whether you have a plan or just a concept, contact us today.
            </p>

            <div className="space-y-6">
              <ContactRow icon={<Mail size={24} />} title="Email Us">
                <a href={`mailto:${COMPANY.email}`} className="hover:text-brand-primary">{COMPANY.email}</a>
              </ContactRow>
              <ContactRow icon={<Phone size={24} />} title="Call Us">
                <a href={`tel:${COMPANY.phone.replace(/\s/g, '')}`} className="hover:text-brand-primary">{COMPANY.phone}</a>
              </ContactRow>
              <ContactRow icon={<MapPin size={24} />} title="Registered Office">
                {COMPANY.legalName}
                {COMPANY.registeredAddress.map((line) => <span key={line} className="block">{line}</span>)}
              </ContactRow>
            </div>
          </div>

          {/* Form Side */}
          <div className="bg-gray-50 p-8 rounded-2xl border border-gray-200">
            <form onSubmit={onSubmit} className="space-y-4">

              <div>
                <label htmlFor="topic" className="block text-sm font-medium text-gray-700 mb-1">What is it about?</label>
                <select
                  id="topic"
                  name="topic"
                  defaultValue={initialTopic}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white focus:ring-2 focus:ring-brand-primary outline-none"
                >
                  {TOPICS.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
                </select>
              </div>

              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                <input
                  id="name"
                  type="text"
                  name="name"
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-primary focus:border-transparent outline-none"
                  placeholder="Your Name"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-primary outline-none"
                  placeholder="your email address"
                />
              </div>

              <div>
                <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-1">
                  Company <span className="text-gray-400 font-normal">(optional)</span>
                </label>
                <input
                  id="company"
                  type="text"
                  name="company"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-primary outline-none"
                  placeholder="Your company"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows="4"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-primary outline-none"
                  placeholder="Tell us about your project, or how many field reps you have...">
                </textarea>
              </div>

              <button
                type="submit"
                disabled={sending}
                className="w-full py-3 bg-brand-primary text-white font-bold rounded-lg hover:bg-brand-hover transition flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {sending
                  ? <>Sending... <Loader2 size={18} className="animate-spin" /></>
                  : <>Send Message <Send size={18} /></>}
              </button>

              {status.message ? (
                <p
                  role="status"
                  className={`text-center mt-4 font-medium ${status.state === 'error' ? 'text-red-600' : 'text-green-700'}`}
                >
                  {status.message}
                </p>
              ) : null}

            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

const ContactRow = ({ icon, title, children }) => (
  <div className="flex items-start gap-4">
    <div className="w-12 h-12 shrink-0 bg-brand-50 rounded-full flex items-center justify-center text-brand-primary">
      {icon}
    </div>
    <div>
      <h3 className="font-bold text-gray-900">{title}</h3>
      <p className="text-gray-600">{children}</p>
    </div>
  </div>
);

export default Contact;
