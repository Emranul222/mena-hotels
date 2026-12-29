import Link from "next/link";
import Layout from "../components/Layout";

export default function Contact() {
  return (
    <Layout
      title="Contact MENA | Hotel & Corporate Enquiries"
      description="Contact MENA Hotels & Resorts for hotel, corporate and development enquiries. Find your hotel or send a message to the relevant team."
      active="contact.html"
    >
      <main>
        <section className="hero hero--page hero--text hero--art" data-hero="">
          <div className="hero__bg" data-hero-bg="">
            <picture>
              <source media="(max-width: 640px)" srcSet="assets/img/hero-home-mobile.webp" />
              <img src="assets/img/hero-home.webp" alt="" fetchPriority="high" />
            </picture>
          </div>
          <div className="hero__content">
            <h1 className="hero__title" data-hero-title="">
              <span>
                Get in touch with MENA
              </span>
            </h1>
            <p className="hero__text" data-lines="">
              Ask about a stay, contact our corporate team or tell us about a development opportunity. Choose the enquiry that best matches what you need.
            </p>
          </div>
        </section>
        <section className="tcards-wrap tcards-wrap--tint" id="contact">
          <div className="tcards tcards--3">
            <article className="tcard">
              <p className="eyebrow">
                Reservations and hotel enquiries
              </p>
              <h2 className="title title--sm">
                Speak to your hotel
              </h2>
              <p className="body">
                For availability, an existing reservation or a question about your stay, please contact your chosen hotel directly. You will find its contact details and booking options on the hotel website.
              </p>
              <div className="actions">
                <Link className="btn btn--outline" href="/hotels">
                  <span className="btn__label">
                    Find Your Hotel
                  </span>
                  <span className="btn__icon">
                    <svg viewBox="0 0 34 24" aria-hidden="true">
                      <path d="M9 20.25L25.25 4M25.25 16.5V4H12.75" />
                    </svg>
                  </span>
                </Link>
                <Link className="btn btn--primary" href="/hotels">
                  <span className="btn__label">
                    Book Now
                  </span>
                  <span className="btn__icon">
                    <svg viewBox="0 0 34 24" aria-hidden="true">
                      <path d="M9 20.25L25.25 4M25.25 16.5V4H12.75" />
                    </svg>
                  </span>
                </Link>
              </div>
            </article>
            <article className="tcard">
              <p className="eyebrow">
                Corporate enquiries
              </p>
              <h2 className="title title--sm">
                Contact our corporate team
              </h2>
              <p className="body">
                For general enquiries, business opportunities or information about MENA Hotels &amp; Resorts, use the form below or contact us by email.
              </p>
              <a className="fcontact fcontact--dark" href="mailto:info@baanholding.com">
                <img src="assets/icons/mail.svg" alt="" />
                info@baanholding.com
              </a>
              <a className="fcontact fcontact--dark" href="tel:+966114134444">
                <img className="sm" src="assets/icons/phone.svg" alt="" />
                +966 11 413 4444
              </a>
              <span className="fcontact fcontact--dark">
                <img src="assets/icons/pin.svg" alt="" />
                2757 Northern Ring Road, Al Murooj, Riyadh Exit 5, Riyadh, 12283, SA
              </span>
            </article>
            <article className="tcard">
              <p className="eyebrow">
                Franchise and development enquiries
              </p>
              <h2 className="title title--sm">
                Talk to us about your project
              </h2>
              <p className="body">
                Planning a hotel or considering a new direction for an existing property? Share your project details through our Franchise &amp; Development enquiry form.
              </p>
              <div className="actions">
                <Link className="btn btn--primary" href="/franchise#enquiry">
                  <span className="btn__label">
                    Submit a Project Enquiry
                  </span>
                  <span className="btn__icon">
                    <svg viewBox="0 0 34 24" aria-hidden="true">
                      <path d="M9 20.25L25.25 4M25.25 16.5V4H12.75" />
                    </svg>
                  </span>
                </Link>
              </div>
            </article>
          </div>
        </section>
        <section className="form-section" id="form">
          <div className="section-head section-head--center">
            <h2 className="title" data-split="">
              How can we help
            </h2>
            <p className="lead" data-lines="">
              Tell us a little about your enquiry so we can direct it to the appropriate team.
            </p>
          </div>
          <div className="form-card">
            <form className="form" data-form="contact" data-success="Thank you for contacting MENA Hotels &amp; Resorts. Your enquiry has been received." data-error="Your enquiry could not be sent. Please try again or email us directly." noValidate>
              <input className="hp" type="text" name="website" tabIndex="-1" autoComplete="off" aria-hidden="true" />
              <div className="form__grid">
                <label className="field">
                  <span>
                    Full name
                  </span>
                  <input type="text" name="name" placeholder="Enter your full name" required />
                  <em className="field__error" aria-live="polite">
                  </em>
                </label>
                <label className="field">
                  <span>
                    Email address
                  </span>
                  <input type="email" name="email" placeholder="Enter your email address" required />
                  <em className="field__error" aria-live="polite">
                  </em>
                </label>
                <label className="field">
                  <span>
                    Telephone
                  </span>
                  <input type="tel" name="phone" placeholder="Enter your telephone number" />
                  <em className="field__error" aria-live="polite">
                  </em>
                </label>
                <label className="field">
                  <span>
                    Enquiry type
                  </span>
                  <select name="type" required>
                    <option defaultValue="">
                      Select an enquiry type
                    </option>
                    <option>
                      General enquiry
                    </option>
                    <option>
                      Reservation or existing stay
                    </option>
                    <option>
                      Dining
                    </option>
                    <option>
                      Meetings and events
                    </option>
                    <option>
                      Corporate or business enquiry
                    </option>
                    <option>
                      Franchise and development
                    </option>
                  </select>
                  <em className="field__error" aria-live="polite">
                  </em>
                </label>
                <label className="field">
                  <span>
                    Hotel
                  </span>
                  <select name="hotel">
                    <option defaultValue="">
                      Select a hotel, or choose Group enquiry
                    </option>
                    <option>
                      Group enquiry
                    </option>
                    <option>
                      MENA Plaza Albarsha Dubai
                    </option>
                    <option>
                      MENA Aparthotel Dubai
                    </option>
                    <option>
                      MENA Halfmoon Bay
                    </option>
                    <option>
                      MENA Andalusia
                    </option>
                    <option>
                      MENA Hotel Nasiriah
                    </option>
                    <option>
                      MENA East Suites
                    </option>
                  </select>
                  <em className="field__error" aria-live="polite">
                  </em>
                </label>
                <label className="field">
                  <span>
                    Booking reference
                  </span>
                  <input type="text" name="reference" placeholder="Enter your booking reference, if applicable" />
                  <em className="field__error" aria-live="polite">
                  </em>
                </label>
                <label className="field field--wide">
                  <span>
                    Message
                  </span>
                  <textarea name="message" placeholder="Tell us how we can help" rows="4" required>
                  </textarea>
                  <em className="field__error" aria-live="polite">
                  </em>
                </label>
              </div>
              <button className="btn btn--primary btn--block" type="submit">
                <span className="btn__label">
                  Send Enquiry
                </span>
                <span className="btn__icon">
                  <svg viewBox="0 0 34 24" aria-hidden="true">
                    <path d="M9 20.25L25.25 4M25.25 16.5V4H12.75" />
                  </svg>
                </span>
              </button>
              <p className="form__status" role="status" aria-live="polite" data-form-status="">
              </p>
            </form>
          </div>
        </section>
        <section className="place place--map" id="map">
          <svg className="leaf" data-leaf="" aria-hidden="true">
            <use href="#leaf" />
          </svg>
          <div className="map map--wide" data-map="">
            <img className="map__img" src="assets/img/map.jpg" alt="Map of Dubai showing MENA ApartHotel in Al Barsha" loading="lazy" />
            <div className="map__card" data-map-card="">
              <div className="section-head">
                <h3 className="title title--sm">
                  Interactive City Map
                </h3>
                <p className="lead">
                  Located in the vibrant heart of downtown, our hotel is just minutes from major attractions, business districts, and cultural landmarks, offering unparalleled access to the city's best.
                </p>
              </div>
              <a className="btn btn--dark" href="https://www.google.com/maps/search/?api=1&amp;query=MENA+ApartHotel+Al+Barsha+Dubai">
                <span className="btn__label">
                  Get Directions
                </span>
                <span className="btn__icon">
                  <svg viewBox="0 0 34 24" aria-hidden="true">
                    <path d="M9 20.25L25.25 4M25.25 16.5V4H12.75" />
                  </svg>
                </span>
              </a>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
