import React from 'react';
import { Link } from 'react-router-dom';
import { LegalPage, Section, List, Item } from '../components/LegalPage';
import { COMPANY, PRODUCT } from '../config/company';
import usePageMeta from '../hooks/usePageMeta';

const Mail = ({ to = COMPANY.privacyEmail }) => (
  <a href={`mailto:${to}`} className="text-brand-primary font-semibold hover:underline">{to}</a>
);

const Privacy = () => {
  usePageMeta(
    'Privacy Policy',
    `How ${COMPANY.legalName} collects, uses and protects personal data on eterniro.com and in the ${PRODUCT.name} mobile app and web portal.`,
  );

  return (
    <LegalPage
      title="Privacy Policy"
      updated="22 November 2026"
      intro={
        <>
          <p>
            This policy explains what personal data {COMPANY.legalName} ("EterniRo", "we", "us") collects, why,
            who can see it and the choices you have. It covers our website <strong>eterniro.com</strong> and
            our product <strong>{PRODUCT.name}</strong> — the Android and iOS app and the web portal at{' '}
            <strong>{PRODUCT.portalUrl.replace('https://', '')}</strong>.
          </p>
        </>
      }
    >
      <Section id="who-we-are" title="1. Who we are">
        <p>
          {COMPANY.legalName}, {COMPANY.registeredAddress.join(', ')}. Email <Mail />, phone {COMPANY.phone}.
        </p>
      </Section>

      <Section id="roles" title={`2. Our role in ${PRODUCT.name}`}>
        <p>
          {PRODUCT.name} is used by companies (our customers) for their own staff, mainly medical representatives
          and their managers. Your employer creates your account, decides which features are used and sets
          the rules for your work. For data in {PRODUCT.name}, <strong>your employer is responsible for your
          personal data</strong> (the "data fiduciary" or "controller"), and we process it on their behalf and
          on their instructions. If you have a question about how your employer uses your data, please ask
          them first; we will help them answer.
        </p>
        <p>For the website (section 3), we are responsible for the data ourselves.</p>
      </Section>

      <Section id="website" title="3. The website (eterniro.com)">
        <List>
          <Item label="Contact form">
            When you send a message we receive your name, email address, optional company name, the topic and
            your message. The form is delivered to our inbox by Web3Forms. We use it only to reply to you.
          </Item>
          <Item label="No tracking">
            The website sets no cookies and uses no analytics or advertising tools.
          </Item>
          <Item label="Technical data">
            Like any website, our hosting provider (Vercel) and the font and image services we use (Google
            Fonts, Unsplash) receive your IP address and browser details when you load a page, to deliver it.
          </Item>
        </List>
      </Section>

      <Section id="app-data" title={`4. What ${PRODUCT.name} collects`}>
        <List>
          <Item label="Account details">
            Your name, email address, mobile number, employee code, role, headquarters and reporting manager,
            entered by your employer. Your password is stored only in a protected (hashed) form that cannot be
            read back.
          </Item>
          <Item label="Device details">
            Your phone's app-specific device identifier, model and operating system version. Your employer can
            use these to lock your account to your own phone, so no one else can sign in as you.
          </Item>
          <Item label="Location">
            <List>
              <li>When you punch in and punch out for the day, and when you check in and out of a visit.</li>
              <li>When you add or update the location of a doctor, chemist or stockist.</li>
              <li>
                <strong>While you are punched in (on duty)</strong>, the app records your location — about every
                100 metres while you are travelling, and about every five minutes while you stay in one place —
                including when the app is in the background or the screen is off, together with location
                accuracy, speed, altitude and your phone's battery level. On Android a notification is shown while
                this is running. <strong>Tracking stops when you punch out</strong>; the app does not track you
                when you are off duty. If you forget to punch out, your work day is closed automatically at the
                end of the day and tracking stops then.
              </li>
              <li>
                If there is no network, locations, visits and photos are kept on your phone and sent when the
                connection returns. They are removed from the phone once sent.
              </li>
            </List>
          </Item>
          <Item label="Photos">
            Visit photos and expense receipts, only when you choose to take or attach them. The app uses the
            camera and your photo gallery only for this.
          </Item>
          <Item label="Work records">
            Attendance, tour plans, visits, samples given, daily call reports, orders, expenses, tasks and targets.
          </Item>
          <Item label="Business contacts you add">
            Details of doctors, chemists and stockists that you or your colleagues enter, such as names,
            qualifications, phone numbers, email addresses, clinic or shop addresses and locations.
          </Item>
          <Item label="Technical logs">
            Our servers record requests (including IP address and time) to keep the service secure and to fix
            problems.
          </Item>
        </List>
        <p>
          We do <strong>not</strong> collect your contacts, call logs, messages, microphone or advertising
          identifier. The app contains no advertising and no third-party analytics or tracking tools, and we
          never sell personal data.
        </p>
      </Section>

      <Section id="use" title="5. How the data is used">
        <List>
          <Item>To run {PRODUCT.name} for your employer: attendance, visit records, reports, approvals, order booking and expense reimbursement.</Item>
          <Item>To let your managers see your field activity, including your location while you are on duty, and to check visits against the places visited.</Item>
          <Item>To work out the distance you travel on duty, for your employer's travel allowance, and to tell you when your phone's settings stop location from being recorded.</Item>
          <Item>To keep accounts secure: sign-in, the one-device lock, and blocking repeated wrong passwords.</Item>
          <Item>To send service emails, such as password resets and approval notices.</Item>
          <Item>To provide support, fix problems and keep backups so data is not lost.</Item>
        </List>
      </Section>

      <Section id="sharing" title="6. Who can see it">
        <List>
          <Item label="Your employer">
            Your managers and your company's administrators, according to their role. Each company's data is
            kept separate; other customers cannot see it.
          </Item>
          <Item label="EterniRo">
            A small number of our staff, only when needed to support your company or run the service.
          </Item>
          <Item label="Service providers">
            Contabo (servers, in Germany), Amazon Web Services (storage of photos, receipts and backups, in
            Mumbai, India), Microsoft (sending emails), Vercel (website hosting) and Web3Forms (website contact
            form). They process data only to provide their service to us.
          </Item>
          <Item label="When the law requires">
            We may disclose data if a law, court order or government authority requires it.
          </Item>
        </List>
      </Section>

      <Section id="security" title="7. How data is protected">
        <p>
          All connections to the app, portal and website are encrypted (HTTPS). Passwords are hashed, access
          is limited by role, stored files and backups are encrypted at rest, and our servers accept sign-in
          only with security keys. No system is perfectly secure, but we work to protect your data and will
          inform your employer without delay if a breach affects it.
        </p>
      </Section>

      <Section id="retention" title="8. How long data is kept">
        <p>
          Data in {PRODUCT.name} is kept while your employer uses the service, or until your employer or you
          ask for it to be deleted (see <Link to="/delete-account" className="text-brand-primary font-semibold hover:underline">Delete your account</Link>).
          Records your employer must keep by law, such as approved expense claims and orders, may be kept for
          as long as the law requires. Detailed on-duty location points are deleted after 3 months (kept longer
          only until that month's travel claim is approved); the distance travelled each day is kept with your
          expense records. Backups are kept for up to 12 months and then deleted automatically.
          Website messages are kept as long as needed to deal with your enquiry.
        </p>
      </Section>

      <Section id="rights" title="9. Your rights and choices">
        <p>
          Depending on the law that applies to you — including India's Digital Personal Data Protection Act,
          2023 and, where relevant, the EU GDPR — you can ask to access, correct or delete your personal data,
          withdraw consent, and raise a complaint. For {PRODUCT.name}, contact your employer, or email
          us at <Mail /> and we will work with your employer to respond. You can stop location access at any
          time in your phone's settings, but attendance and visits need location to be recorded.
        </p>
      </Section>

      <Section id="children" title="10. Children">
        <p>
          {PRODUCT.name} is a workplace tool for adults. It is not meant for anyone under 18, and we do not
          knowingly collect data from children.
        </p>
      </Section>

      <Section id="changes" title="11. Changes to this policy">
        <p>
          We may update this policy as our services change. We will change the "Last updated" date above, and
          for significant changes we will tell customers before they take effect.
        </p>
      </Section>

      <Section id="contact" title="12. Contact and grievances">
        <p>
          For any privacy question, request or complaint, write to our Grievance Officer at <Mail />, or by
          post to {COMPANY.legalName}, {COMPANY.registeredAddress.join(', ')}. We reply within 30 days.
        </p>
      </Section>
    </LegalPage>
  );
};

export default Privacy;
