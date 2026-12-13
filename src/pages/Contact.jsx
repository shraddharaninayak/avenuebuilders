import usePage from '../hooks/usePage';
import PageHero from '../components/PageHero.jsx';
import EnquiryForm from '../components/EnquiryForm.jsx';
import { company } from '../data/company.js';

export default function Contact() {
  usePage({ title: 'Contact Us | The Avenue Builders & Developers', description: 'Contact The Avenue Builders & Developers in Govind Nagar, Nashik. Send an enquiry or visit our office.' });
  return (
    <>
      <PageHero eyebrow="Connect directly" title="Get in touch with The Avenue." lead="Whether you are searching for your dream home, commercial premises or a strategic property investment in Nashik, we are here to assist." crumbs={[{ label: 'Contact' }]} />
      <section className="section on-dark">
        <div className="container enquiry">
          <div>
            <span className="eyebrow">Corporate headquarters</span>
            <h2 style={{ fontSize: 'var(--fs-h3)' }}>Visit our office in Nashik.</h2>
            <dl className="contact-list">
              <div><dt>Office address</dt><dd>{company.address}</dd></div>
              <div><dt>Telephone</dt><dd>{company.phones.map((p) => <span key={p}><a href={`tel:${p.replace(/\s/g, '')}`}>{p}</a><br /></span>)}</dd></div>
              <div><dt>Email</dt><dd><a href={`mailto:${company.email}`}>{company.email}</a></dd></div>
              <div><dt>Office hours</dt><dd>{company.hours}</dd></div>
            </dl>
          </div>
          <div><span className="eyebrow">Send an enquiry</span><EnquiryForm /></div>
        </div>
      </section>
    </>
  );
}
