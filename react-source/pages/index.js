import Link from "next/link";
import Layout from "../components/Layout";

export default function Home() {
  return (
    <Layout
      title="MENA Hotels & Resorts | Saudi Arabia & Dubai"
      description="Discover MENA hotels, apartments and resort stays in Saudi Arabia and Dubai. Explore our destinations and find the right hotel for your next visit."
      search="Home page of the MENA Hotels & Resorts corporate website. A hero, a hotel selector, an introduction, featured hotels, dining, news and offers, a partnership invitation and a footer, with scroll and text animations. Hotel group website with pages for about, hotels, dining, franchise, gallery, contact and booking."
      active="index.html"
    >
      <main>
        <section className="hero hero--art" data-hero="">
          <div className="hero__bg" data-hero-bg="">
            <picture>
              <source media="(max-width: 640px)" srcSet="assets/img/hero-home-mobile.webp" />
              <img src="assets/img/hero-home.webp" alt="" fetchPriority="high" />
            </picture>
          </div>
          <div className="hero__content">
            <p className="hero__eyebrow" data-hero-eyebrow="">
              WELCOME TO MENA HOTELS &amp; RESORTS
            </p>
            <h1 className="hero__title" data-hero-title="">
              <span>
                Arabian hospitality
              </span>
              <strong>
                for the way you travel
              </strong>
            </h1>
            <p className="hero__text" data-lines="">
              Discover city hotels, spacious apartments and a coastal resort in Saudi Arabia and Dubai, brought together by a warm welcome and a thoughtful approach to every stay.
            </p>
            <div className="hero__actions" data-hero-cta="">
              <Link className="btn" href="/hotels">
                <span className="btn__label">
                  Our Hotels
                </span>
                <span className="btn__icon">
                  <svg viewBox="0 0 34 24" aria-hidden="true">
                    <path d="M9 20.25L25.25 4M25.25 16.5V4H12.75" />
                  </svg>
                </span>
              </Link>
              <Link className="btn btn--dark" href="/about">
                <span className="btn__label">
                  About MENA
                </span>
                <span className="btn__icon">
                  <svg viewBox="0 0 34 24" aria-hidden="true">
                    <path d="M9 20.25L25.25 4M25.25 16.5V4H12.75" />
                  </svg>
                </span>
              </Link>
            </div>
          </div>
        </section>
        <section className="intro" id="experience">
          <div className="section-head">
            <h2 className="title" data-split="">
              A welcome rooted in{" "}
              <strong>
                Arabian hospitality
              </strong>
            </h2>
          </div>
          <div className="intro__row">
            <div className="intro__media">
              <img src="assets/img/welcome-coffee.webp" alt="Arabic coffee poured from a dallah into a small cup, with dates on the table" loading="lazy" />
              <button className="about__play intro__play" type="button" aria-label="Play video">
                <img src="assets/icons/play.svg" alt="" />
              </button>
            </div>
            <div className="intro__card">
              <p>
                Founded in 2008 by BAAN Holding, formerly known as Al Hokair Group, MENA Hotels &amp; Resorts brings regional understanding to the way we welcome our guests. Our hotels, apartments and resort offer different ways to stay, with comfort and attentive service at the centre of the experience.
              </p>
              <p>
                Whether you are visiting for work, travelling with family or taking a few days for yourself, our alcohol-free properties provide welcoming surroundings that respect the traditions of the region.
              </p>
              <Link className="btn btn--primary" href="/about">
                <span className="btn__label">
                  Discover MENA
                </span>
                <span className="btn__icon">
                  <svg viewBox="0 0 34 24" aria-hidden="true">
                    <path d="M9 20.25L25.25 4M25.25 16.5V4H12.75" />
                  </svg>
                </span>
              </Link>
            </div>
          </div>
        </section>
        <section className="highlights">
          <svg className="leaf" data-leaf="" aria-hidden="true">
            <use href="#leaf" />
          </svg>
          <div className="highlights__row">
            <div className="highlight">
              <span className="highlight__text">
                Established in 2008
              </span>
            </div>
            <div className="highlight">
              <span className="highlight__text">
                Saudi Arabia and the UAE
              </span>
            </div>
            <div className="highlight">
              <span className="highlight__text">
                Hotels, apartments and resort stays
              </span>
            </div>
          </div>
        </section>
        <section className="featured" id="hotels">
          <div className="section-head section-head--center">
            <h2 className="title" data-split="">
              Find the right stay for your plans
            </h2>
            <p className="lead" data-lines="">
              Choose your destination and get to know the MENA hotel that suits your visit.
            </p>
          </div>
          <div data-slider="">
            <div className="slider__viewport">
              <div className="slider__track">
                <article className="hotel-card hotel-card--info">
                  <div className="hotel-card__text">
                    <h3 className="hotel-card__name">
                      MENA Plaza Albarsha Dubai
                    </h3>
                    <p className="addr pop">
                      <img src="assets/icons/pin.svg" alt="" />
                      <span>
                        Al Barsha, Dubai, United Arab Emirates
                      </span>
                    </p>
                    <p className="hotel-card__desc">
                      A contemporary hotel close to Mall of the Emirates, for business visits and relaxed Dubai breaks.
                    </p>
                  </div>
                  <div className="hotel-card__media">
                    <img src="assets/img/hotel-plaza.webp" alt="MENA Plaza Albarsha Dubai" loading="lazy" />
                  </div>
                  <a className="btn btn--primary" href="http://148.66.156.206:3001/" target="_blank" rel="noopener">
                    <span className="btn__label">
                      Explore Hotel
                    </span>
                    <span className="btn__icon">
                      <svg viewBox="0 0 34 24" aria-hidden="true">
                        <path d="M9 20.25L25.25 4M25.25 16.5V4H12.75" />
                      </svg>
                    </span>
                  </a>
                </article>
                <article className="hotel-card hotel-card--info">
                  <div className="hotel-card__text">
                    <h3 className="hotel-card__name">
                      MENA Aparthotel Dubai
                    </h3>
                    <p className="addr pop">
                      <img src="assets/icons/pin.svg" alt="" />
                      <span>
                        Al Barsha, Dubai, United Arab Emirates
                      </span>
                    </p>
                    <p className="hotel-card__desc">
                      Apartment accommodation with room to settle in, whether you are staying for a few nights or a little longer.
                    </p>
                  </div>
                  <div className="hotel-card__media">
                    <img src="assets/img/hotel-aparthotel.webp" alt="MENA Aparthotel Dubai" loading="lazy" />
                  </div>
                  <a className="btn btn--primary" href="http://148.66.156.206:3002/" target="_blank" rel="noopener">
                    <span className="btn__label">
                      Explore Hotel
                    </span>
                    <span className="btn__icon">
                      <svg viewBox="0 0 34 24" aria-hidden="true">
                        <path d="M9 20.25L25.25 4M25.25 16.5V4H12.75" />
                      </svg>
                    </span>
                  </a>
                </article>
                <article className="hotel-card hotel-card--info">
                  <div className="hotel-card__text">
                    <h3 className="hotel-card__name">
                      MENA Halfmoon Bay
                    </h3>
                    <p className="addr pop">
                      <img src="assets/icons/pin.svg" alt="" />
                      <span>
                        Half Moon Bay, Al Khobar, Saudi Arabia
                      </span>
                    </p>
                    <p className="hotel-card__desc">
                      A coastal resort for relaxed breaks and time together by Half Moon Bay.
                    </p>
                  </div>
                  <div className="hotel-card__media">
                    <img src="assets/img/hotel-halfmoon.webp" alt="MENA Halfmoon Bay" loading="lazy" />
                  </div>
                  <a className="btn btn--primary" href="http://148.66.156.206:3003/" target="_blank" rel="noopener">
                    <span className="btn__label">
                      Explore Hotel
                    </span>
                    <span className="btn__icon">
                      <svg viewBox="0 0 34 24" aria-hidden="true">
                        <path d="M9 20.25L25.25 4M25.25 16.5V4H12.75" />
                      </svg>
                    </span>
                  </a>
                </article>
                <article className="hotel-card hotel-card--info">
                  <div className="hotel-card__text">
                    <h3 className="hotel-card__name">
                      MENA Andalusia
                    </h3>
                    <p className="addr pop">
                      <img src="assets/icons/pin.svg" alt="" />
                      <span>
                        Riyadh, Saudi Arabia
                      </span>
                    </p>
                    <p className="hotel-card__desc">
                      Comfortable rooms and suites, on-site dining and a welcoming base for your visit to Riyadh.
                    </p>
                  </div>
                  <div className="hotel-card__media">
                    <img src="assets/img/hotel-andalusia.webp" alt="MENA Andalusia" loading="lazy" />
                  </div>
                  <a className="btn btn--primary" href="http://148.66.156.206:3006/" target="_blank" rel="noopener">
                    <span className="btn__label">
                      Explore Hotel
                    </span>
                    <span className="btn__icon">
                      <svg viewBox="0 0 34 24" aria-hidden="true">
                        <path d="M9 20.25L25.25 4M25.25 16.5V4H12.75" />
                      </svg>
                    </span>
                  </a>
                </article>
                <article className="hotel-card hotel-card--info">
                  <div className="hotel-card__text">
                    <h3 className="hotel-card__name">
                      MENA Hotel Nasiriah
                    </h3>
                    <p className="addr pop">
                      <img src="assets/icons/pin.svg" alt="" />
                      <span>
                        Riyadh, Saudi Arabia
                      </span>
                    </p>
                    <p className="hotel-card__desc">
                      A comfortable city stay in Al Nasiriah, with dining and spaces for meetings and gatherings.
                    </p>
                  </div>
                  <div className="hotel-card__media">
                    <img src="assets/img/hotel-nasiriah.webp" alt="MENA Hotel Nasiriah" loading="lazy" />
                  </div>
                  <a className="btn btn--primary" href="http://148.66.156.206:3004/" target="_blank" rel="noopener">
                    <span className="btn__label">
                      Explore Hotel
                    </span>
                    <span className="btn__icon">
                      <svg viewBox="0 0 34 24" aria-hidden="true">
                        <path d="M9 20.25L25.25 4M25.25 16.5V4H12.75" />
                      </svg>
                    </span>
                  </a>
                </article>
                <article className="hotel-card hotel-card--info">
                  <div className="hotel-card__text">
                    <h3 className="hotel-card__name">
                      MENA East Suites
                    </h3>
                    <p className="addr pop">
                      <img src="assets/icons/pin.svg" alt="" />
                      <span>
                        Dammam, Saudi Arabia
                      </span>
                    </p>
                    <p className="hotel-card__desc">
                      A welcoming base in Dammam for business trips and time away on Saudi Arabia’s eastern coast.
                    </p>
                  </div>
                  <div className="hotel-card__media">
                    <img src="assets/img/hotel-east-suites.webp" alt="MENA East Suites" loading="lazy" />
                  </div>
                  <a className="btn btn--primary" href="http://148.66.156.206:3007/" target="_blank" rel="noopener">
                    <span className="btn__label">
                      Explore Hotel
                    </span>
                    <span className="btn__icon">
                      <svg viewBox="0 0 34 24" aria-hidden="true">
                        <path d="M9 20.25L25.25 4M25.25 16.5V4H12.75" />
                      </svg>
                    </span>
                  </a>
                </article>
              </div>
            </div>
          </div>
          <div className="dots" role="tablist" aria-label="Featured hotels">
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
        <section className="split split--tint" id="dining">
          <div className="split__media">
            <img src="assets/img/dining-2.jpg" alt="Hotel dining room" loading="lazy" />
          </div>
          <div className="split__text">
            <div className="section-head">
              <h2 className="title title--lg2" data-split="">
                Make more of your time with us
              </h2>
              <p className="pop" data-lines="">
                Enjoy a meal, pause over coffee or make room in the day to relax. From city dining to time by the coast, discover the places and experiences that give each MENA stay its own character.
              </p>
            </div>
            <div className="actions">
              <Link className="btn btn--primary" href="/dining">
                <span className="btn__label">
                  Dining &amp; Experiences
                </span>
                <span className="btn__icon">
                  <svg viewBox="0 0 34 24" aria-hidden="true">
                    <path d="M9 20.25L25.25 4M25.25 16.5V4H12.75" />
                  </svg>
                </span>
              </Link>
            </div>
          </div>
        </section>
        <section className="news" id="offers">
          <div className="section-head section-head--center">
            <h2 className="title" data-split="">
              The latest from MENA
            </h2>
            <p className="lead" data-lines="">
              Explore hotel offers, seasonal updates and news from across MENA Hotels &amp; Resorts.
            </p>
          </div>
          <div className="news__grid" data-news-home="">
          </div>
          <div className="actions actions--center">
            <Link className="btn btn--primary" href="/blog">
              <span className="btn__label">
                View all news
              </span>
              <span className="btn__icon">
                <svg viewBox="0 0 34 24" aria-hidden="true">
                  <path d="M9 20.25L25.25 4M25.25 16.5V4H12.75" />
                </svg>
              </span>
            </Link>
          </div>
        </section>
        <section className="split split--reverse split--dark" id="partnership">
          <div className="split__media">
            <img src="assets/img/partner-model.webp" alt="Architectural model of a hotel beside floor plans" loading="lazy" />
          </div>
          <div className="split__text">
            <div className="section-head">
              <h2 className="title title--lg2" data-split="">
                Bring your next hotel project to MENA
              </h2>
              <p className="pop" data-lines="">
                Explore a hospitality brand shaped by regional understanding, a clear guest focus and experience across different types of accommodation. Share your plans with us to start a conversation about your property.
              </p>
            </div>
            <div className="actions">
              <Link className="btn btn--primary" href="/franchise">
                <span className="btn__label">
                  Franchise &amp; Development
                </span>
                <span className="btn__icon">
                  <svg viewBox="0 0 34 24" aria-hidden="true">
                    <path d="M9 20.25L25.25 4M25.25 16.5V4H12.75" />
                  </svg>
                </span>
              </Link>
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
        <section className="cta cta--dark">
          <div className="cta__inner">
            <div className="section-head section-head--center">
              <h2 className="title title--md" data-split="">
                Your next stay starts here
              </h2>
              <p className="lead" data-lines="">
                Choose your MENA hotel and start planning your visit.
              </p>
            </div>
            <div className="actions actions--center">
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
          </div>
        </section>
      </main>
    </Layout>
  );
}
