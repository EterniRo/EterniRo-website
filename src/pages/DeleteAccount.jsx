import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { LegalPage, Section, List, Item } from '../components/LegalPage';
import { COMPANY, PRODUCT, legalNameNoDot } from '../config/company';
import usePageMeta from '../hooks/usePageMeta';

const SUBJECT = `Delete my ${PRODUCT.name} account`;
const BODY = [
  `Please delete my ${PRODUCT.name} account and its personal data.`,
  '',
  'Full name: ',
  'Company name: ',
  'Registered mobile number: ',
].join('\n');

const DeleteAccount = () => {
  usePageMeta(
    `Delete your ${PRODUCT.name} account`,
    `How to ask ${COMPANY.legalName} to delete your ${PRODUCT.name} account and personal data, what is deleted and what is kept.`,
  );

  const [copied, setCopied] = useState(false);

  const to = COMPANY.privacyEmail;
  const subject = encodeURIComponent(SUBJECT);
  const body = encodeURIComponent(BODY);
  const mailto = `mailto:${to}?subject=${subject}&body=${body}`;
  // Web-mail fallbacks: a mailto link does nothing on a computer with no mail app set up.
  const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(to)}&su=${subject}&body=${body}`;
  const outlook = `https://outlook.live.com/mail/0/deeplink/compose?to=${encodeURIComponent(to)}&subject=${subject}&body=${body}`;

  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText(to);
    } catch {
      // Older browsers / non-secure contexts: select-and-copy fallback.
      const ta = document.createElement('textarea');
      ta.value = to;
      ta.setAttribute('readonly', '');
      ta.style.position = 'absolute';
      ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch { /* ignore */ }
      document.body.removeChild(ta);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const secondaryBtn =
    'inline-block px-5 py-3 border border-brand-primary text-brand-primary font-semibold rounded-lg hover:bg-brand-primary hover:text-white transition-colors';

  return (
    <LegalPage
      title={`Delete your ${PRODUCT.name} account`}
      updated="13 October 2026"
      intro={
        <p>
          This page explains how to have your <strong>{PRODUCT.name}</strong> account and its personal data
          deleted. {PRODUCT.name} is published by <strong>{legalNameNoDot()}</strong>. Uninstalling the app
          from your phone does <strong>not</strong> delete your account.
        </p>
      }
    >
      <Section id="how" title="How to request deletion">
        <p>
          Your {PRODUCT.name} account was created by your employer, so you can use either of these ways:
        </p>
        <ol className="list-decimal pl-6 space-y-3">
          <li>
            <strong>Ask your company's administrator.</strong> They can deactivate your account straight away
            and ask us to delete your data.
          </li>
          <li>
            <strong>Email us</strong> at{' '}
            <a href={mailto} className="text-brand-primary font-semibold hover:underline">{COMPANY.privacyEmail}</a>{' '}
            with the subject "{SUBJECT}", from the email address registered on your account. Include your
            full name, your company's name and your registered mobile number.
          </li>
        </ol>
        <p>
          We will confirm the request with you, let your employer know, and confirm to you by email when
          the deletion is complete — within 30 days of confirming your request.
        </p>
        <div className="flex flex-wrap gap-3 mt-2">
          <a
            href={mailto}
            className="inline-block px-6 py-3 bg-brand-primary text-white font-semibold rounded-lg hover:bg-brand-hover transition-colors"
          >
            Email a deletion request
          </a>
          <a href={gmail} target="_blank" rel="noopener noreferrer" className={secondaryBtn}>
            Open in Gmail
          </a>
          <a href={outlook} target="_blank" rel="noopener noreferrer" className={secondaryBtn}>
            Open in Outlook
          </a>
          <button type="button" onClick={copyAddress} className={secondaryBtn}>
            {copied ? 'Copied!' : 'Copy email address'}
          </button>
        </div>
        <p className="text-sm text-gray-500" aria-live="polite">
          If the button doesn't open your email app, use Gmail or Outlook above, or send an email yourself
          to <strong>{to}</strong> with the subject "{SUBJECT}".
        </p>
      </Section>

      <Section id="deleted" title="What is deleted">
        <List>
          <Item>Your account and profile: name, email address, mobile number and employee code.</Item>
          <Item>Your sign-in data and the device details linked to your account.</Item>
          <Item>Your location history: on-duty tracking points and punch-in / punch-out locations.</Item>
          <Item>Visit photos and expense receipts you uploaded.</Item>
        </List>
      </Section>

      <Section id="kept" title="What may be kept, and for how long">
        <List>
          <Item>
            Business records your employer is required by law to keep — for example approved expense claims
            and orders — may be kept for as long as that law requires, and are then deleted.
          </Item>
          <Item>
            Details of doctors, chemists and stockists you added belong to your employer's records and stay
            with them.
          </Item>
          <Item>
            Copies in our backups are deleted automatically when the backups expire, within 12 months.
          </Item>
        </List>
        <p>
          For more about the data we hold, see our <Link to="/privacy" className="text-brand-primary font-semibold hover:underline">Privacy Policy</Link>.
        </p>
      </Section>
    </LegalPage>
  );
};

export default DeleteAccount;
