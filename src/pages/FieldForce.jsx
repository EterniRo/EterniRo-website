import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight, MapPin, CalendarDays, Stethoscope, ClipboardList, ShoppingCart, Receipt, ListChecks, Target,
  CheckCircle2, Navigation, BarChart3, Users, Settings2, FileSpreadsheet, Smartphone, ShieldCheck, Globe2, LogIn,
} from 'lucide-react';
import { StackedLogo } from '../components/Logo';
import { GOOGLE_PLAY_BADGE, PRODUCT } from '../config/company';
import usePageMeta from '../hooks/usePageMeta';

const REP_FEATURES = [
  { icon: <MapPin />, title: 'Attendance', desc: 'Punch in and out with location, so the working day is recorded where it happens.' },
  { icon: <CalendarDays />, title: 'Monthly tour plan', desc: 'Plan each day by headquarters and route, and send the month for approval.' },
  { icon: <Stethoscope />, title: 'Doctor & chemist visits', desc: 'Check in and out at each call, log samples given and attach visit photos.' },
  { icon: <ClipboardList />, title: 'Daily call report', desc: "The day's visits, samples and orders come together in one report." },
  { icon: <ShoppingCart />, title: 'Orders', desc: 'Book orders from the product catalogue with pharmacy, wholesale and retail prices.' },
  { icon: <Receipt />, title: 'Expenses', desc: 'Claim travel, food and other expenses with a photo of the receipt.' },
  { icon: <ListChecks />, title: 'Tasks', desc: 'See what the manager has assigned and mark it done.' },
  { icon: <Target />, title: 'Targets', desc: 'Track monthly sales and visit targets against achievement.' },
];

const MANAGER_FEATURES = [
  { icon: <CheckCircle2 />, title: 'Approvals in one place', desc: 'Tour plans, daily call reports, expenses, and new doctors or chemists added by the team.' },
  { icon: <Navigation />, title: 'Live team location', desc: "See where reps are while they are on duty, and review each day's visits." },
  { icon: <BarChart3 />, title: 'Reports & targets', desc: 'Attendance, visit coverage, orders and achievement against monthly targets.' },
];

const ADMIN_FEATURES = [
  { icon: <Settings2 />, title: 'Your company, your rules', desc: 'Currency, time zone, working week, holidays, tax name and expense limits — set once in a guided setup.' },
  { icon: <FileSpreadsheet />, title: 'Quick start from Excel', desc: 'Import doctors, chemists and products from spreadsheets instead of typing them in.' },
  { icon: <Users />, title: 'Teams & territories', desc: "Headquarters, routes, managers and reps, with each rep's account locked to their own phone." },
];

const FieldForce = () => {
  usePageMeta(
    PRODUCT.name,
    `${PRODUCT.name} is the field-sales app for pharma companies: attendance, doctor visits, tour plans, daily call reports, orders and expenses for medical representatives, with approvals and live tracking for managers.`,
  );

  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="bg-gradient-to-br from-brand-light via-brand-50 to-white pt-16 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-[1fr_auto] gap-12 items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-brand-primary">For pharma field sales teams</p>
            <h1 className="mt-3 text-4xl md:text-6xl font-extrabold text-brand-dark tracking-tight">
              {PRODUCT.name}
            </h1>
            <p className="mt-6 max-w-2xl text-lg md:text-xl text-gray-600 leading-relaxed">
              Everything a medical representative does in a day — attendance, doctor visits, daily call reports,
              orders and expenses — on their phone. Managers approve and follow their team's work from the web.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                to="/contact?topic=field-force-demo"
                className="px-7 py-3.5 bg-brand-primary text-white font-bold rounded-full shadow-lg hover:bg-brand-hover transition flex items-center gap-2"
              >
                Request a demo <ArrowRight size={20} />
              </Link>
              <a
                href={PRODUCT.portalUrl}
                className="px-7 py-3.5 bg-white text-brand-primary font-bold rounded-full border border-brand-100 hover:border-brand-primary transition flex items-center gap-2"
              >
                <LogIn size={18} /> Customer sign in
              </a>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2">
              <a href={PRODUCT.androidUrl} target="_blank" rel="noopener noreferrer" className="-ml-3 shrink-0">
                <img src={GOOGLE_PLAY_BADGE} alt="Get it on Google Play" className="h-16 w-auto" />
              </a>
              <p className="text-sm text-gray-600 max-w-xs">
                The Android app for your reps. They sign in with the account your company creates for them.
              </p>
            </div>
            <p className="mt-2 text-xs text-gray-400">
              Google Play and the Google Play logo are trademarks of Google LLC.
            </p>
          </div>
          <div className="hidden lg:flex justify-center">
            <StackedLogo className="h-64 w-auto" />
          </div>
        </div>
      </section>

      {/* How it fits together */}
      <section className="py-16 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-3 gap-6">
          <Pillar icon={<Smartphone />} title="Mobile app for reps" desc="Android app for medical representatives on Google Play, built for a day on the road." />
          <Pillar icon={<Globe2 />} title="Web portal for managers" desc="Approvals, live tracking and reports for managers and admins in the browser." />
          <Pillar icon={<ShieldCheck />} title="Each company kept separate" desc="Every customer's data is kept apart from every other customer's." />
        </div>
      </section>

      <FeatureSection
        eyebrow="In the rep's pocket"
        title="For medical representatives"
        features={REP_FEATURES}
        columns="lg:grid-cols-4"
      />
      <FeatureSection
        eyebrow="On the web"
        title="For managers"
        features={MANAGER_FEATURES}
        tinted
      />
      <FeatureSection
        eyebrow="Set up in a day"
        title="For admins"
        features={ADMIN_FEATURES}
      />

      {/* Privacy */}
      <section className="py-16 bg-brand-dark text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ShieldCheck size={40} className="mx-auto text-brand-accent" />
          <h2 className="mt-4 text-2xl md:text-3xl font-bold">Location tracking only on duty</h2>
          <p className="mt-4 text-gray-300 leading-relaxed">
            The app records a rep's location only while they are punched in, and stops when they punch out.
            Reps see a notification whenever tracking is on. Read our{' '}
            <Link to="/privacy" className="text-brand-accent font-semibold hover:underline">privacy policy</Link>{' '}
            for what is collected and who can see it.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 text-center px-4">
        <h2 className="text-3xl font-bold text-brand-dark">See it with your own team's workflow</h2>
        <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
          Tell us how many reps you have and how your team works today. We'll show you {PRODUCT.name} set up for it.
        </p>
        <Link
          to="/contact?topic=field-force-demo"
          className="mt-8 inline-flex items-center gap-2 bg-brand-primary text-white px-8 py-3 rounded-lg font-semibold hover:bg-brand-hover transition-colors shadow-lg"
        >
          Request a demo <ArrowRight size={18} />
        </Link>
      </section>
    </div>
  );
};

const Pillar = ({ icon, title, desc }) => (
  <div className="flex items-start gap-4">
    <div className="w-12 h-12 shrink-0 rounded-xl bg-brand-50 text-brand-primary flex items-center justify-center">
      {React.cloneElement(icon, { size: 24 })}
    </div>
    <div>
      <h3 className="font-bold text-brand-dark">{title}</h3>
      <p className="mt-1 text-sm text-gray-600 leading-relaxed">{desc}</p>
    </div>
  </div>
);

const FeatureSection = ({ eyebrow, title, features, columns = 'lg:grid-cols-3', tinted = false }) => (
  <section className={`py-20 ${tinted ? 'bg-gray-50' : 'bg-white'}`}>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <p className="text-sm font-semibold uppercase tracking-wider text-brand-primary">{eyebrow}</p>
      <h2 className="mt-2 text-3xl font-bold text-brand-dark">{title}</h2>
      <div className={`mt-10 grid sm:grid-cols-2 ${columns} gap-6`}>
        {features.map((f) => (
          <div key={f.title} className="p-6 bg-white rounded-xl border border-gray-100 shadow-sm">
            <div className="text-brand-accent mb-3">{React.cloneElement(f.icon, { size: 26 })}</div>
            <h3 className="font-bold text-brand-dark">{f.title}</h3>
            <p className="mt-2 text-sm text-gray-600 leading-relaxed">{f.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default FieldForce;
