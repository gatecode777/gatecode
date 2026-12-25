import Link from 'next/link';
import Image from 'next/image';
import { FaFacebookF, FaInstagram } from 'react-icons/fa';
import { BsTwitterX } from 'react-icons/bs';
import { FiMail, FiPhone, FiMapPin } from 'react-icons/fi';

const serviceLinks = [
  { name: 'Web Development', slug: 'web-development' },
  { name: 'Software Development', slug: 'software-development' },
  { name: 'Mobile App Development', slug: 'mobile-app-development' },
  { name: 'Graphic Design', slug: 'graphic-design' },
  { name: 'Digital Marketing', slug: 'digital-marketing' },
  { name: 'Data Management', slug: 'data-management' },
  { name: 'UI/UX Design', slug: 'ui-ux-design' },
  { name: 'BPO Services', slug: 'bpo-services' },
  { name: 'Accounting', slug: 'accounting' },
];

const MAP_SRC =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d222.5025393089399!2d75.76394306045302!3d26.838660024305852!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396db51bd1cf3183%3A0xa513eaa0701b81ec!2sGATECODE%20TECHNOLOGIES%20PVT.%20LTD.!5e0!3m2!1sen!2sin!4v1791019481229!5m2!1sen!2sin';

const DIRECTIONS_URL =
  'https://www.google.com/maps/search/?api=1&query=GATECODE%20TECHNOLOGIES%20PVT.%20LTD.%20Mansarovar%20Jaipur';

const WORDMARK = 'GATECODE'.split('');

const expertiseLinks = [
  { name: 'Web Developers', slug: 'web-developers' },
  { name: 'App Developers', slug: 'app-developers' },
  { name: 'E-Commerce & CMS', slug: 'e-commerce-cms' },
  { name: 'JavaScript Developers', slug: 'javascript-developers' },
  { name: 'UI/UX Designers', slug: 'ui-ux-designers' },
  { name: 'Graphic Designers', slug: 'graphic-designers' },
  { name: 'Digital Marketers', slug: 'digital-marketer' },
];

export default function Footer() {
  return (
    <footer className="ft">
      <div className="ft-main">
        <div className="ft-main-inner">
          <div className="ft-col ft-col--brand">
            <Link href="/" className="ft-logo"><Image src="/images/gatecode.webp" alt="GATECODE Logo" title="GATECODE Logo" className="logo-img" width={160} height={80} /></Link>
            <p className="ft-address">Empowering businesses with technology driven solutions, operational excellence, and strategic expertise.</p>
            <div className="ft-socials">
              <a href="https://in.linkedin.com/company/gatecode-technologies" target="_blank" rel="noopener noreferrer" className="ft-social" aria-label="Gatecode on LinkedIn"><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg></a>
              <a href="https://x.com/gatecodein" target="_blank" rel="noopener noreferrer" className="ft-social" aria-label="Gatecode on X"><BsTwitterX /></a>
              <a href="https://www.instagram.com/gatecode_technologies_pvt/" target="_blank" rel="noopener noreferrer" className="ft-social" aria-label="Gatecode on Instagram"><FaInstagram /></a>
              <a href="https://www.facebook.com/people/Gatecode-Technologies-Private-Limited/61583453039836/" target="_blank" rel="noopener noreferrer" className="ft-social" aria-label="Gatecode on Facebook"><FaFacebookF /></a>
            </div>
          </div>
          <div className="ft-col">
            <h2>COMPANY</h2>
            <ul>
              <li><Link href="/about">About Us</Link></li>
              <li><Link href="/portfolio">Portfolio</Link></li>
              <li><Link href="/case-study">Case Studies</Link></li>
              <li><Link href="/careers">Careers</Link></li>
              <li><Link href="/internship">Internship</Link></li>
              <li><Link href="/blog">Blog</Link></li>
              <li><Link href="/engagement-process">Engagement Process</Link></li>
              <li><Link href="/contact">Contact Us</Link></li>
              <li><Link href="/locations">Locations</Link></li>
            </ul>
          </div>
          <div className="ft-col">
            <h2>SERVICES</h2>
            <ul>
              {serviceLinks.map(item => (
                <li key={item.slug}>
                  <Link href={`/services/${item.slug}`}>{item.name}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="ft-col">
            <h2>TECHNICAL EXPERTISE</h2>
            <ul>
              {expertiseLinks.map(item => (
                <li key={item.slug}>
                  <Link href={`/expertise/${item.slug}`}>{item.name}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="ft-col ft-col--legal">
            <h2>LEGAL</h2>
            <ul>
              <li><Link href="/privacy-policy">Privacy Policy</Link></li>
              <li><Link href="/terms-and-conditions">Terms &amp; Conditions</Link></li>
              <li><Link href="/cookie-policy">Cookie Policy</Link></li>
            </ul>
            <div className="ft-contact-card">
              <div className="ft-contact-row">
                <span className="ft-contact-icon ft-contact-icon--phone"><FiPhone size={14} /></span>
                <a href="tel:+918502888838" className="ft-contact-text">+91 8502888838</a>
              </div>
              <div className="ft-contact-row ft-contact-row--email">
                <span className="ft-contact-icon ft-contact-icon--email"><FiMail size={14} /></span>
                <a href="mailto:info@gatecode.in" className="ft-contact-text">info@gatecode.in</a>
              </div>
              <div className="ft-contact-row ft-contact-row--address">
                <span className="ft-contact-icon ft-contact-icon--address"><FiMapPin size={12} /></span>
                <span className="ft-contact-text ft-contact-text--address">
                  P.NO 412, SUMER NAGAR, Kalyanpura, Mansarovar, Jaipur, Rajasthan 302020
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="ft-visit">
        <div className="ft-visit-inner">
          <div className="ft-visit-copy" data-reveal>
            <p className="ft-visit-kicker">Visit us</p>
            <p className="ft-visit-title">Gatecode Technologies Pvt. Ltd.</p>
            <p className="ft-visit-address">P.NO 412, SUMER NAGAR, Kalyanpura, Mansarovar, Jaipur, Rajasthan 302020</p>
            <div className="ft-visit-actions">
              <a href={DIRECTIONS_URL} target="_blank" rel="noopener noreferrer" className="ft-visit-link">
                Get directions <span aria-hidden="true">&#8599;</span>
              </a>
              <a href="tel:+918502888838" className="ft-visit-link">
                Call us <span aria-hidden="true">&#8599;</span>
              </a>
            </div>
          </div>
          <div className="ft-map" data-reveal="clip">
            <iframe
              src={MAP_SRC}
              title="GATECODE TECHNOLOGIES PVT. LTD. Location"
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        </div>
      </div>

      <div className="ft-info">
        <div className="ft-info-inner">
          <p>
            Gatecode Technologies Pvt. Ltd. is a reliable partner for businesses seeking
            end-to-end solutions across IT services, BPO, data entry, digital marketing,
            consultancy, and accounting. We combine technology, expertise, and innovation
            to streamline operations, improve efficiency, and drive sustainable business growth.
          </p>
        </div>
      </div>

      <div className="ft-wordmark" aria-hidden="true" data-reveal="words">
        <span className="w-row">
          {WORDMARK.map((ch, i) => (
            <span className="w" key={i}>
              <span style={{ '--i': i } as React.CSSProperties}>{ch}</span>
            </span>
          ))}
        </span>
      </div>

      <div className="ft-bottom">
        <div className="ft-bottom-inner">
          <p><a href="https://www.gatecode.in/" rel="noopener noreferrer" aria-label="Gatecode Technologies Pvt. Ltd. Homepage">Gatecode Technologies Pvt. Ltd.</a> &copy; Copyright 2026</p>
        </div>
      </div>
    </footer>
  );
}
