import Layout from "../components/Layout";

export default function Franchise() {
  return (
    <Layout
      title="Franchise & Development | MENA Hotels & Resorts"
      description="Explore hotel franchise and development opportunities with MENA Hotels & Resorts. Share your property details and start a conversation with our team."
      active="franchise.html"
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
                Grow with MENA
              </span>
            </h1>
            <p className="hero__text" data-lines="">
              Explore franchise and development opportunities with a hospitality brand rooted in Arabian hospitality. Tell us about your hotel or project and start a conversation about its place within MENA Hotels &amp; Resorts.
            </p>
            <div className="hero__actions" data-hero-cta="">
              <a className="btn" href="#enquiry">
                <span className="btn__label">
                  Discuss Your Project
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
        <section className="split" id="proposition">
          <div className="split__media">
            <img src="assets/img/franchise-proposition.webp" alt="Two hands exchange a MENA Hotels &amp; Resorts key card over a reception desk." loading="lazy" />
          </div>
          <div className="split__text">
            <div className="section-head">
              <p className="eyebrow">
                The MENA proposition
              </p>
              <h2 className="title title--lg2" data-split="">
                A regional brand with a clear guest focus
              </h2>
              <p className="pop" data-lines="">
                Founded in 2008 by BAAN Holding, formerly known as Al Hokair Group, MENA Hotels &amp; Resorts brings together city hotels, apartment accommodation and resort stays. Our featured portfolio in Saudi Arabia and the UAE serves guests travelling for business, leisure and longer visits.
              </p>
              <p className="pop" data-lines="">
                Our identity is grounded in the way we welcome people: with regional understanding, respect for tradition and attention to the experience of each stay. For owners and developers, MENA offers a hospitality concept with a defined audience and a range of accommodation formats.
              </p>
            </div>
          </div>
        </section>
        <section className="apart">
          <div className="section-head section-head--center section-head--narrow">
            <h2 className="title" data-split="">
              Why consider MENA
            </h2>
          </div>
          <div className="apart__row apart__row--4">
            <article className="feature">
              <span className="feature__icon feature__icon--line">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M16.24 7.76l-2.12 6.36-6.36 2.12 2.12-6.36z" />
                </svg>
              </span>
              <div className="feature__text">
                <h3 className="title title--sm">
                  A distinctive regional identity
                </h3>
                <p className="body">
                  Connect your property with a brand inspired by Arabian hospitality and informed by the expectations of guests travelling within the region.
                </p>
              </div>
            </article>
            <article className="feature">
              <span className="feature__icon feature__icon--line">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                  <path d="M9 22V12h6v10" />
                </svg>
              </span>
              <div className="feature__text">
                <h3 className="title title--sm">
                  Accommodation for different guest needs
                </h3>
                <p className="body">
                  Explore a brand fit for a city hotel, an apartment property or a resort, with a guest proposition suited to the location and purpose of the stay.
                </p>
              </div>
            </article>
            <article className="feature">
              <span className="feature__icon feature__icon--line">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="9" cy="7" r="4" />
                  <path d="M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2M16 3.13a4 4 0 0 1 0 7.75M22 21v-2a4 4 0 0 0-3-3.87" />
                </svg>
              </span>
              <div className="feature__text">
                <h3 className="title title--sm">
                  A family focused approach
                </h3>
                <p className="body">
                  Be part of a hospitality concept that values tradition and provides welcoming, alcohol-free environments for families and business and leisure guests.
                </p>
              </div>
            </article>
            <article className="feature">
              <span className="feature__icon feature__icon--line">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </span>
              <div className="feature__text">
                <h3 className="title title--sm">
                  A presence in Saudi Arabia and the UAE
                </h3>
                <p className="body">
                  Consider a brand with hotels in both markets and a portfolio that demonstrates different ways to serve city, extended stay and resort guests.
                </p>
              </div>
            </article>
          </div>
        </section>
        <section className="stats" id="gallery">
          <svg className="leaf" data-leaf="" aria-hidden="true">
            <use href="#leaf" />
          </svg>
          <div className="stats__row" data-stagger="">
            <div className="stat">
              <span className="stat__num" data-count="10" data-suffix="+">
                10+
              </span>
              <span className="stat__label">
                Branches
              </span>
            </div>
            <div className="stat">
              <span className="stat__num" data-count="20" data-suffix="+">
                20+
              </span>
              <span className="stat__label">
                Experiences
              </span>
            </div>
            <div className="stat">
              <span className="stat__num" data-count="2" data-suffix="K+">
                2K+
              </span>
              <span className="stat__label">
                Happy Clients
              </span>
            </div>
            <div className="stat">
              <span className="stat__num" data-count="98" data-suffix="%">
                98%
              </span>
              <span className="stat__label">
                Guest Satisfaction
              </span>
            </div>
          </div>
          <div className="gallery" data-slider="" data-autoplay="3000">
            <div className="slider__viewport">
              <div className="slider__track" data-stagger="">
                <figure className="gallery__item" style={{ margin: "0" }}>
                  <img src="assets/img/living-p.jpg" alt="Apartment living room" loading="lazy" />
                </figure>
                <figure className="gallery__item" style={{ margin: "0" }}>
                  <img src="assets/img/bath-p.jpg" alt="Bathroom" loading="lazy" />
                </figure>
                <figure className="gallery__item" style={{ margin: "0" }}>
                  <img src="assets/img/lounge-p.jpg" alt="Lounge" loading="lazy" />
                </figure>
                <figure className="gallery__item" style={{ margin: "0" }}>
                  <img src="assets/img/night-pool-p.jpg" alt="Pool at night" loading="lazy" />
                </figure>
                <figure className="gallery__item" style={{ margin: "0" }}>
                  <img src="assets/img/lobby-p.jpg" alt="Lobby atrium" loading="lazy" />
                </figure>
                <figure className="gallery__item" style={{ margin: "0" }}>
                  <img src="assets/img/bedroom-p.jpg" alt="Bedroom" loading="lazy" />
                </figure>
                <figure className="gallery__item" style={{ margin: "0" }}>
                  <img src="assets/img/living-p.jpg" alt="Apartment living room" loading="lazy" />
                </figure>
                <figure className="gallery__item" style={{ margin: "0" }}>
                  <img src="assets/img/bath-p.jpg" alt="Bathroom" loading="lazy" />
                </figure>
                <figure className="gallery__item" style={{ margin: "0" }}>
                  <img src="assets/img/lounge-p.jpg" alt="Lounge" loading="lazy" />
                </figure>
                <figure className="gallery__item" style={{ margin: "0" }}>
                  <img src="assets/img/night-pool-p.jpg" alt="Pool at night" loading="lazy" />
                </figure>
              </div>
            </div>
            <button className="gallery__nav gallery__nav--prev" type="button" aria-label="Previous photos" data-prev="">
              <img src="assets/icons/arrow.svg" alt="" />
            </button>
            <button className="gallery__nav gallery__nav--next" type="button" aria-label="Next photos" data-next="">
              <img src="assets/icons/arrow.svg" alt="" />
            </button>
            <div className="dots dots--thin" data-dots="" role="tablist" aria-label="Gallery slides">
            </div>
          </div>
        </section>
        <section className="cta">
          <div className="cta__inner">
            <div className="section-head section-head--center">
              <p className="eyebrow">
                Explore the right approach
              </p>
              <h2 className="title title--md" data-split="">
                Start with your property and your plans
              </h2>
              <p className="lead" data-lines="">
                Every project has a different location, market and ambition. Whether you are planning a new hotel or considering a new direction for an existing property, share the details with us so we can explore a potential fit.
              </p>
            </div>
          </div>
        </section>
        <section className="place place--map" id="location">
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
        <section className="form-section" id="enquiry">
          <div className="section-head section-head--center">
            <p className="eyebrow">
              Project enquiry
            </p>
            <h2 className="title" data-split="">
              Tell us about your project
            </h2>
            <p className="lead" data-lines="">
              Share your contact details and an outline of your property. Include its location, current stage and the type of partnership you would like to explore.
            </p>
          </div>
          <div className="form-card">
            <form className="form" data-form="project" data-success="Thank you for your interest in MENA Hotels &amp; Resorts. Your project enquiry has been received." data-error="Your enquiry could not be sent. Please try again or email us directly." noValidate>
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
                    Company
                  </span>
                  <input type="text" name="company" placeholder="Enter your company name" />
                  <em className="field__error" aria-live="polite">
                  </em>
                </label>
                <label className="field">
                  <span>
                    Job title
                  </span>
                  <input type="text" name="job" placeholder="Enter your job title" />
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
                    Project location
                  </span>
                  <input type="text" name="location" placeholder="Enter the city and country" />
                  <em className="field__error" aria-live="polite">
                  </em>
                </label>
                <label className="field">
                  <span>
                    Property type
                  </span>
                  <select name="type">
                    <option defaultValue="">
                      Select a property type
                    </option>
                    <option>
                      Hotel
                    </option>
                    <option>
                      Apartment property
                    </option>
                    <option>
                      Resort
                    </option>
                  </select>
                  <em className="field__error" aria-live="polite">
                  </em>
                </label>
                <label className="field">
                  <span>
                    Project stage
                  </span>
                  <select name="stage">
                    <option defaultValue="">
                      Select a project stage
                    </option>
                    <option>
                      Planning
                    </option>
                    <option>
                      Under development
                    </option>
                    <option>
                      Operating
                    </option>
                  </select>
                  <em className="field__error" aria-live="polite">
                  </em>
                </label>
                <label className="field">
                  <span>
                    Number of rooms or units
                  </span>
                  <input type="text" name="rooms" placeholder="Enter an approximate number, if known" />
                  <em className="field__error" aria-live="polite">
                  </em>
                </label>
                <label className="field field--wide">
                  <span>
                    Project overview
                  </span>
                  <textarea name="overview" placeholder="Tell us about your project" rows="4" required>
                  </textarea>
                  <em className="field__error" aria-live="polite">
                  </em>
                </label>
              </div>
              <p className="form__note">
                We will use your details to respond to your enquiry. Please read our{" "}
                <a href="#">
                  Privacy Policy
                </a>
                {" "}for more information.
              </p>
              <button className="btn btn--primary btn--block" type="submit">
                <span className="btn__label">
                  Submit Project Enquiry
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
      </main>
    </Layout>
  );
}
