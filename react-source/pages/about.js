import Link from "next/link";
import Layout from "../components/Layout";

export default function About() {
  return (
    <Layout
      title="About MENA | Arabian Hospitality Since 2008"
      description="Learn about MENA Hotels & Resorts, founded in 2008, and our approach to welcoming stays rooted in Arabian hospitality across Saudi Arabia and the UAE."
      active="about.html"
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
                Hospitality with a sense of belonging
              </span>
            </h1>
            <p className="hero__text" data-lines="">
              MENA Hotels &amp; Resorts brings the warmth of Arabian hospitality to city hotels, apartment stays and coastal breaks in Saudi Arabia and the UAE.
            </p>
          </div>
        </section>
        <section className="split" id="who">
          <div className="split__media">
            <img src="assets/img/about-who-we-are.webp" alt="Guests at the reception desk and lounge at MENA Plaza Al Barsha Dubai." loading="lazy" />
          </div>
          <div className="split__text">
            <div className="section-head">
              <p className="eyebrow">
                Who we are
              </p>
              <h2 className="title title--lg2" data-split="">
                A regional hospitality brand with a personal welcome
              </h2>
              <p className="pop" data-lines="">
                MENA Hotels &amp; Resorts was founded in 2008 by BAAN Holding, formerly known as Al Hokair Group. Our collection brings together different types of accommodation for business travellers, families and guests visiting for leisure.
              </p>
              <p className="pop" data-lines="">
                Each property has its own setting and character. What connects them is our approach to looking after guests: comfortable surroundings, attentive service and respect for the people and traditions of our region. Our alcohol-free hotels and resort offer a welcoming environment for families and travellers from different backgrounds.
              </p>
            </div>
          </div>
        </section>
        <section className="split split--reverse split--tint" id="story">
          <div className="split__media">
            <img src="assets/img/about-our-story.webp" alt="The view across Dubai Creek from the bow of a wooden abra." loading="lazy" />
          </div>
          <div className="split__text">
            <div className="section-head">
              <p className="eyebrow">
                Our story
              </p>
              <h2 className="title title--lg2" data-split="">
                Inspired by a place of arrival
              </h2>
              <p className="pop" data-lines="">
                MENA stands for Middle East and North Africa. Our name also draws inspiration from the idea of a harbour, a place to arrive and feel at ease at the end of a journey.
              </p>
              <p className="pop" data-lines="">
                That sense of welcome has shaped MENA since its foundation. As the brand has developed in Saudi Arabia and the UAE, our focus has remained on the needs of our guests, whether they are arriving for a business visit, a family holiday or a longer stay.
              </p>
            </div>
          </div>
        </section>
        <section className="history">
          <div className="section-head section-head--center">
            <h2 className="title" data-split="">
              Our history
            </h2>
          </div>
          <ol className="timeline">
            <li className="timeline__item">
              <span className="timeline__year">
                2008
              </span>
              <p className="body">
                MENA Hotels &amp; Resorts is founded by BAAN Holding, formerly known as Al Hokair Group.
              </p>
            </li>
            <li className="timeline__item">
              <span className="timeline__year">
                2017
              </span>
              <p className="body">
                MENA Plaza Albarsha Dubai opens, marking the brand’s entry into the UAE.
              </p>
            </li>
          </ol>
        </section>
        <section className="vm-wrap">
          <article className="vm">
            <h2 className="title title--md" data-split="">
              Our vision
            </h2>
            <p className="lead">
              To be a trusted first choice for business and leisure travellers in the destinations we serve.
            </p>
          </article>
          <article className="vm">
            <h2 className="title title--md" data-split="">
              Our mission
            </h2>
            <p className="lead">
              To provide comfortable stays and attentive service, shaped by Arabian hospitality and respect for the needs and traditions of our guests.
            </p>
          </article>
        </section>
        <section className="apart">
          <div className="section-head section-head--center section-head--narrow">
            <h2 className="title" data-split="">
              Our values
            </h2>
          </div>
          <div className="apart__row apart__row--wrap">
            <article className="feature">
              <span className="feature__icon feature__icon--line">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
                </svg>
              </span>
              <div className="feature__text">
                <h3 className="title title--sm">
                  Warmth
                </h3>
                <p className="body">
                  We welcome guests with personal attention and a willingness to help, so they can settle in and feel at ease.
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
                  Respect
                </h3>
                <p className="body">
                  We value the traditions of our region and respect the different backgrounds, needs and preferences of our guests.
                </p>
              </div>
            </article>
            <article className="feature">
              <span className="feature__icon feature__icon--line">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                </svg>
              </span>
              <div className="feature__text">
                <h3 className="title title--sm">
                  Care
                </h3>
                <p className="body">
                  We pay attention to the details that matter, from a comfortable room to clear communication and responsive service.
                </p>
              </div>
            </article>
            <article className="feature">
              <span className="feature__icon feature__icon--line">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  <path d="M9 12l2 2 4-4" />
                </svg>
              </span>
              <div className="feature__text">
                <h3 className="title title--sm">
                  Integrity
                </h3>
                <p className="body">
                  We act with honesty and professionalism in our relationships with guests, colleagues and partners.
                </p>
              </div>
            </article>
            <article className="feature">
              <span className="feature__icon feature__icon--line">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="12" cy="8" r="6" />
                  <path d="M8.21 13.89L7 23l5-3 5 3-1.21-9.12" />
                </svg>
              </span>
              <div className="feature__text">
                <h3 className="title title--sm">
                  Quality
                </h3>
                <p className="body">
                  We work to maintain consistent standards of service while recognising the individual character of each property.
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
        <section className="facilities">
          <div className="section-head section-head--center section-head--narrow">
            <p className="eyebrow">
              Our collection
            </p>
            <h2 className="title" data-split="">
              Different ways to feel at home
            </h2>
          </div>
          <div className="facilities__grid facilities__grid--3">
            <article className="facility" tabIndex="0">
              <img className="facility__img" src="assets/img/about-city-hotels.webp" alt="Kingdom Centre and the Riyadh skyline at sunset." loading="lazy" />
              <div className="facility__box">
                <h3 className="facility__title">
                  City hotels
                </h3>
                <p className="facility__text">
                  Welcoming places to stay in Dubai, Riyadh and Dammam, with options for business visits, short breaks and family travel.
                </p>
              </div>
            </article>
            <article className="facility" tabIndex="0">
              <img className="facility__img" src="assets/img/about-apartment-stays.webp" alt="A dining table set for four beside the living area at MENA ApartHotel Dubai." loading="lazy" />
              <div className="facility__box">
                <h3 className="facility__title">
                  Apartment stays
                </h3>
                <p className="facility__text">
                  More room for everyday living at MENA Aparthotel Dubai, with accommodation suited to short visits and longer stays.
                </p>
              </div>
            </article>
            <article className="facility" tabIndex="0">
              <img className="facility__img" src="assets/img/about-coastal-breaks.webp" alt="Palm trees reflected in the waterfront pool at MENA Half Moon Bay." loading="lazy" />
              <div className="facility__box">
                <h3 className="facility__title">
                  Coastal breaks
                </h3>
                <p className="facility__text">
                  A slower pace at MENA Halfmoon Bay, where a resort setting makes space for relaxation and time together.
                </p>
              </div>
            </article>
          </div>
          <div className="actions actions--center">
            <Link className="btn btn--primary" href="/hotels">
              <span className="btn__label">
                Explore Our Hotels
              </span>
              <span className="btn__icon">
                <svg viewBox="0 0 34 24" aria-hidden="true">
                  <path d="M9 20.25L25.25 4M25.25 16.5V4H12.75" />
                </svg>
              </span>
            </Link>
          </div>
          <svg className="leaf" data-leaf="" aria-hidden="true">
            <use href="#leaf" />
          </svg>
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
      </main>
    </Layout>
  );
}
