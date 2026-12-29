import Link from "next/link";

// Site header and mobile menu. `active` is the file name of the current page ("about.html"), or "" for none.
const cx = (cls, on) => [cls, on && "is-active"].filter(Boolean).join(" ") || undefined;

export default function Header({ active = "" }) {
  return (
    <>
      <header className="header" data-header="">
        <Link className="header__logo" href="/" aria-label="MENA Hotels &amp; Resorts — home">
          <img src="assets/img/logo.png" alt="MENA Hotels &amp; Resorts" width="445" height="205" />
        </Link>
        <div className="header__right">
          <nav className="nav" aria-label="Primary">
            <div className="nav__item">
              <Link className={cx("nav__link", active === "index.html")} aria-current={active === "index.html" ? "page" : undefined} href="/">
                Home
              </Link>
            </div>
            <div className="nav__item">
              <Link className={cx("nav__link", active === "about.html")} aria-current={active === "about.html" ? "page" : undefined} href="/about">
                About MENA
              </Link>
            </div>
            <div className="nav__item nav__item--mega">
              <Link className={cx("nav__link", active === "hotels.html")} aria-current={active === "hotels.html" ? "page" : undefined} href="/hotels" aria-haspopup="true">
                Our Hotels
                <svg viewBox="0 0 13 8" aria-hidden="true">
                  <path d="M1 1L6.5 6L12 1" />
                </svg>
              </Link>
              <div className="mega" aria-label="Our hotels">
                <div className="mega__row">
                  <a className="mega__card" href="http://148.66.156.206:3001/" target="_blank" rel="noopener">
                    <span className="mega__name">
                      MENA Plaza Albarsha Dubai
                    </span>
                    <span className="mega__img">
                      <img src="assets/img/menu-8.jpg" alt="" loading="lazy" />
                    </span>
                  </a>
                  <a className="mega__card" href="http://148.66.156.206:3002/" target="_blank" rel="noopener">
                    <span className="mega__name">
                      MENA Aparthotel Dubai
                    </span>
                    <span className="mega__img">
                      <img src="assets/img/menu-7.jpg" alt="" loading="lazy" />
                    </span>
                  </a>
                  <a className="mega__card" href="http://148.66.156.206:3003/" target="_blank" rel="noopener">
                    <span className="mega__name">
                      MENA Halfmoon Bay
                    </span>
                    <span className="mega__img">
                      <img src="assets/img/menu-6.jpg" alt="" loading="lazy" />
                    </span>
                  </a>
                </div>
                <div className="mega__row">
                  <a className="mega__card" href="http://148.66.156.206:3006/" target="_blank" rel="noopener">
                    <span className="mega__name">
                      MENA Andalusia
                    </span>
                    <span className="mega__img">
                      <img src="assets/img/menu-1.jpg" alt="" loading="lazy" />
                    </span>
                  </a>
                  <a className="mega__card" href="http://148.66.156.206:3004/" target="_blank" rel="noopener">
                    <span className="mega__name">
                      MENA Hotel Nasiriah
                    </span>
                    <span className="mega__img">
                      <img src="assets/img/menu-2.jpg" alt="" loading="lazy" />
                    </span>
                  </a>
                  <a className="mega__card" href="http://148.66.156.206:3007/" target="_blank" rel="noopener">
                    <span className="mega__name">
                      MENA East Suites
                    </span>
                    <span className="mega__img">
                      <img src="assets/img/menu-3.jpg" alt="" loading="lazy" />
                    </span>
                  </a>
                </div>
              </div>
            </div>
            <div className="nav__item">
              <Link className={cx("nav__link", active === "dining.html")} aria-current={active === "dining.html" ? "page" : undefined} href="/dining">
                Dining &amp; Experiences
              </Link>
            </div>
            <div className="nav__item">
              <Link className={cx("nav__link", active === "franchise.html")} aria-current={active === "franchise.html" ? "page" : undefined} href="/franchise">
                Franchise
              </Link>
            </div>
            <div className="nav__item">
              <Link className={cx("nav__link", active === "gallery.html")} aria-current={active === "gallery.html" ? "page" : undefined} href="/gallery">
                Gallery
              </Link>
            </div>
            <div className="nav__item">
              <Link className={cx("nav__link", active === "contact.html")} aria-current={active === "contact.html" ? "page" : undefined} href="/contact">
                Contact
              </Link>
            </div>
          </nav>
          <Link className="btn" href="/hotels">
            <span className="btn__label">
              See Hotels
            </span>
            <span className="btn__icon">
              <svg viewBox="0 0 34 24" aria-hidden="true">
                <path d="M9 20.25L25.25 4M25.25 16.5V4H12.75" />
              </svg>
            </span>
          </Link>
          <button className="burger" type="button" aria-label="Open menu" aria-expanded="false" data-burger="">
            <span>
            </span>
            <span>
            </span>
            <span>
            </span>
          </button>
        </div>
      </header>
      <div className="mobile-menu" data-mobile-menu="">
        <Link className={cx("", active === "index.html")} aria-current={active === "index.html" ? "page" : undefined} href="/">
          Home
        </Link>
        <Link className={cx("", active === "about.html")} aria-current={active === "about.html" ? "page" : undefined} href="/about">
          About MENA
        </Link>
        <button className="mobile-menu__toggle" type="button" aria-expanded="false" data-sub-toggle="">
          Our Hotels
          <svg viewBox="0 0 13 8" aria-hidden="true">
            <path d="M1 1L6.5 6L12 1" />
          </svg>
        </button>
        <div className="mobile-menu__sub" data-sub="">
          <div className="mobile-menu__sub-inner">
            <Link href="/hotels">
              All Hotels
            </Link>
            <a href="http://148.66.156.206:3001/" target="_blank" rel="noopener">
              MENA Plaza Albarsha Dubai
            </a>
            <a href="http://148.66.156.206:3002/" target="_blank" rel="noopener">
              MENA Aparthotel Dubai
            </a>
            <a href="http://148.66.156.206:3003/" target="_blank" rel="noopener">
              MENA Halfmoon Bay
            </a>
            <a href="http://148.66.156.206:3006/" target="_blank" rel="noopener">
              MENA Andalusia
            </a>
            <a href="http://148.66.156.206:3004/" target="_blank" rel="noopener">
              MENA Hotel Nasiriah
            </a>
            <a href="http://148.66.156.206:3007/" target="_blank" rel="noopener">
              MENA East Suites
            </a>
          </div>
        </div>
        <Link className={cx("", active === "dining.html")} aria-current={active === "dining.html" ? "page" : undefined} href="/dining">
          Dining &amp; Experiences
        </Link>
        <Link className={cx("", active === "franchise.html")} aria-current={active === "franchise.html" ? "page" : undefined} href="/franchise">
          Franchise
        </Link>
        <Link className={cx("", active === "gallery.html")} aria-current={active === "gallery.html" ? "page" : undefined} href="/gallery">
          Gallery
        </Link>
        <Link className={cx("", active === "contact.html")} aria-current={active === "contact.html" ? "page" : undefined} href="/contact">
          Contact
        </Link>
        <Link className="btn" href="/hotels">
          <span className="btn__label">
            See Hotels
          </span>
          <span className="btn__icon">
            <svg viewBox="0 0 34 24" aria-hidden="true">
              <path d="M9 20.25L25.25 4M25.25 16.5V4H12.75" />
            </svg>
          </span>
        </Link>
      </div>
    </>
  );
}
