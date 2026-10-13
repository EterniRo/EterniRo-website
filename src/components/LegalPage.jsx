import React from 'react';

// Layout for long-form legal pages (privacy policy, account deletion).
export const LegalPage = ({ title, updated, intro, children }) => (
  <div className="bg-white py-16">
    <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-bold text-brand-dark">{title}</h1>
      {updated ? <p className="mt-2 text-sm text-gray-500">Last updated: {updated}</p> : null}
      {intro ? <div className="mt-6 text-lg text-gray-700 leading-relaxed space-y-4">{intro}</div> : null}
      <div className="mt-10 space-y-10">{children}</div>
    </article>
  </div>
);

export const Section = ({ id, title, children }) => (
  <section id={id} className="scroll-mt-24">
    <h2 className="text-2xl font-bold text-brand-dark">{title}</h2>
    <div className="mt-4 text-gray-700 leading-relaxed space-y-4">{children}</div>
  </section>
);

export const List = ({ children }) => (
  <ul className="list-disc pl-6 space-y-2">{children}</ul>
);

export const Item = ({ label, children }) => (
  <li>{label ? <strong className="text-gray-900">{label}: </strong> : null}{children}</li>
);
