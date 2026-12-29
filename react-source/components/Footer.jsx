import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__main">
        <div className="footer__brand">
          <img src="assets/img/logo.png" alt="MENA Hotels &amp; Resorts" width="445" height="205" loading="lazy" />
          <p>
            Warm Arabian hospitality across hotels, apartments and resort stays in Saudi Arabia and the UAE.
          </p>
        </div>
        <div className="footer__cols">
          <nav className="footer__col--links" aria-label="Explore">
            <span className="flink flink--head">
              Explore
            </span>
            <Link className="flink" href="/about">
              About MENA
            </Link>
            <Link className="flink" href="/hotels">
              Our Hotels
            </Link>
            <Link className="flink" href="/dining">
              Dining &amp; Experiences
            </Link>
            <Link className="flink" href="/gallery">
              Gallery
            </Link>
            <Link className="flink" href="/blog">
              News
            </Link>
            <Link className="flink" href="/contact">
              Contact
            </Link>
          </nav>
          <div className="footer__col--contact">
            <span className="flink flink--head">
              Business
            </span>
            <Link className="fcontact" href="/franchise">
              Franchise &amp; Development
            </Link>
            <span className="flink flink--head footer__gap">
              Get in touch
            </span>
            <span className="fcontact">
              <img src="assets/icons/pin.svg" alt="" />
              2757 Northern Ring Road, Al Murooj, Riyadh Exit 5, Riyadh, 12283, SA
            </span>
            <a className="fcontact" href="mailto:info@baanholding.com">
              <img src="assets/icons/mail.svg" alt="" />
              info@baanholding.com
            </a>
            <a className="fcontact" href="tel:+966114134444">
              <img className="sm" src="assets/icons/phone.svg" alt="" />
              +966 11 413 4444
            </a>
            <div className="social">
              <a href="#" aria-label="Facebook">
                <img src="assets/icons/facebook.svg" alt="" />
              </a>
              <a href="#" aria-label="Instagram">
                <img src="assets/icons/instagram.svg" alt="" />
              </a>
              <a href="#" aria-label="X">
                <img src="assets/icons/twitter.svg" alt="" />
              </a>
              <a href="#" aria-label="LinkedIn">
                <img src="assets/icons/linkedin.svg" alt="" />
              </a>
              <a href="#" aria-label="YouTube">
                <img src="assets/icons/youtube.svg" alt="" />
              </a>
            </div>
          </div>
          <div className="footer__col--hotels">
            <span className="flink flink--head">
              Our Hotels
            </span>
            <a className="fhotel" href="http://148.66.156.206:3001/" target="_blank" rel="noopener">
              MENA Plaza Albarsha Dubai
              <span>
                <svg viewBox="0 0 34 24" aria-hidden="true">
                  <path d="M9 20.25L25.25 4M25.25 16.5V4H12.75" />
                </svg>
              </span>
            </a>
            <a className="fhotel" href="http://148.66.156.206:3002/" target="_blank" rel="noopener">
              MENA Aparthotel Dubai
              <span>
                <svg viewBox="0 0 34 24" aria-hidden="true">
                  <path d="M9 20.25L25.25 4M25.25 16.5V4H12.75" />
                </svg>
              </span>
            </a>
            <a className="fhotel" href="http://148.66.156.206:3003/" target="_blank" rel="noopener">
              MENA Halfmoon Bay
              <span>
                <svg viewBox="0 0 34 24" aria-hidden="true">
                  <path d="M9 20.25L25.25 4M25.25 16.5V4H12.75" />
                </svg>
              </span>
            </a>
            <a className="fhotel" href="http://148.66.156.206:3006/" target="_blank" rel="noopener">
              MENA Andalusia
              <span>
                <svg viewBox="0 0 34 24" aria-hidden="true">
                  <path d="M9 20.25L25.25 4M25.25 16.5V4H12.75" />
                </svg>
              </span>
            </a>
            <a className="fhotel" href="http://148.66.156.206:3004/" target="_blank" rel="noopener">
              MENA Hotel Nasiriah
              <span>
                <svg viewBox="0 0 34 24" aria-hidden="true">
                  <path d="M9 20.25L25.25 4M25.25 16.5V4H12.75" />
                </svg>
              </span>
            </a>
            <a className="fhotel" href="http://148.66.156.206:3007/" target="_blank" rel="noopener">
              MENA East Suites
              <span>
                <svg viewBox="0 0 34 24" aria-hidden="true">
                  <path d="M9 20.25L25.25 4M25.25 16.5V4H12.75" />
                </svg>
              </span>
            </a>
          </div>
        </div>
      </div>
      <p className="footer__legal">
        <a href="#">
          Privacy Policy
        </a>
        {" "}
        <span aria-hidden="true">
          |
        </span>
        {" "}
        <a href="#">
          Terms &amp; Conditions
        </a>
      </p>
      <p className="footer__copy">
        © 2026 MENA Hotels &amp; Resorts. All rights reserved.
      </p>
      <img className="footer__m" src="assets/img/footer-m.png" alt="" />
    </footer>
  );
}
