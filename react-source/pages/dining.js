import Link from "next/link";
import Layout from "../components/Layout";

export default function Dining() {
  return (
    <Layout
      title="Dining & Experiences | MENA Hotels & Resorts"
      description="Discover dining, café visits, coastal breaks and more across selected MENA hotels. Find the places and experiences that suit your stay."
      active="dining.html"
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
                Good food and time well spent
              </span>
            </h1>
            <p className="hero__text" data-lines="">
              A meal with family, coffee between meetings or a few hours by the coast. Explore the dining and experiences that form part of a MENA stay.
            </p>
          </div>
        </section>
        <section className="split" id="approach">
          <div className="split__media">
            <img src="assets/img/dining-2.jpg" alt="Hotel dining room" loading="lazy" />
          </div>
          <div className="split__text">
            <div className="section-head">
              <p className="eyebrow">
                Our dining approach
              </p>
              <h2 className="title title--lg2" data-split="">
                A welcome that extends to the table
              </h2>
              <p className="pop" data-lines="">
                Food brings people together, whether the occasion is an everyday lunch, a business conversation or a family gathering. Across selected MENA hotels, our restaurants and cafés offer a choice of regional dishes, international favourites and places to pause over coffee.
              </p>
              <p className="pop" data-lines="">
                Each venue reflects its hotel and setting. Explore the locations below, then contact the relevant hotel for current menus and dining enquiries.
              </p>
            </div>
          </div>
        </section>
        <section className="hotels-page hotels-page--tint" id="dining">
          <div className="section-head section-head--center">
            <h2 className="title" data-split="">
              Featured dining
            </h2>
          </div>
          <div className="hotel-group">
            <article className="hcard">
              <div className="hcard__media">
                <img src="assets/img/dining-la-mode.webp" alt="Two cappuccinos and a croissant on a sunlit café table." loading="lazy" />
              </div>
              <div className="hcard__text">
                <h3 className="hcard__name">
                  La Mode Coffee &amp; More
                </h3>
                <p className="addr pop">
                  <img src="assets/icons/pin.svg" alt="" />
                  <span>
                    MENA Plaza Albarsha Dubai and MENA Hotel Nasiriah
                  </span>
                </p>
                <p className="body">
                  Take a break over coffee or settle in for a relaxed conversation. La Mode Coffee &amp; More offers a welcoming setting to meet, catch up and enjoy a pause in your day.
                </p>
                <div className="actions">
                  <a className="btn btn--primary" href="http://148.66.156.206:3001/" target="_blank" rel="noopener">
                    <span className="btn__label">
                      View MENA Plaza Albarsha Dubai
                    </span>
                    <span className="btn__icon">
                      <svg viewBox="0 0 34 24" aria-hidden="true">
                        <path d="M9 20.25L25.25 4M25.25 16.5V4H12.75" />
                      </svg>
                    </span>
                  </a>
                  <a className="btn btn--outline" href="http://148.66.156.206:3004/" target="_blank" rel="noopener">
                    <span className="btn__label">
                      View MENA Hotel Nasiriah
                    </span>
                    <span className="btn__icon">
                      <svg viewBox="0 0 34 24" aria-hidden="true">
                        <path d="M9 20.25L25.25 4M25.25 16.5V4H12.75" />
                      </svg>
                    </span>
                  </a>
                </div>
              </div>
            </article>
            <article className="hcard hcard--reverse">
              <div className="hcard__media">
                <img src="assets/img/dining-diamond-restaurant.webp" alt="Tables set for guests beside a stone feature wall at MENA Hotel Nasiriah, Riyadh." loading="lazy" />
              </div>
              <div className="hcard__text">
                <h3 className="hcard__name">
                  Diamond Restaurant
                </h3>
                <p className="addr pop">
                  <img src="assets/icons/pin.svg" alt="" />
                  <span>
                    MENA Hotel Nasiriah, Riyadh
                  </span>
                </p>
                <p className="body">
                  Enjoy international dishes alongside Middle Eastern favourites in a welcoming hotel restaurant, suited to an everyday meal or time around the table with family and colleagues.
                </p>
                <div className="actions">
                  <a className="btn btn--primary" href="http://148.66.156.206:3004/" target="_blank" rel="noopener">
                    <span className="btn__label">
                      View MENA Hotel Nasiriah
                    </span>
                    <span className="btn__icon">
                      <svg viewBox="0 0 34 24" aria-hidden="true">
                        <path d="M9 20.25L25.25 4M25.25 16.5V4H12.75" />
                      </svg>
                    </span>
                  </a>
                </div>
              </div>
            </article>
            <article className="hcard">
              <div className="hcard__media">
                <img src="assets/img/dining-blue-beach.webp" alt="Flatbreads, salads and fruit juices on a table overlooking the pool at MENA Half Moon Bay." loading="lazy" />
              </div>
              <div className="hcard__text">
                <h3 className="hcard__name">
                  Blue Beach Restaurant
                </h3>
                <p className="addr pop">
                  <img src="assets/icons/pin.svg" alt="" />
                  <span>
                    MENA Halfmoon Bay, Al Khobar
                  </span>
                </p>
                <p className="body">
                  Make time for a relaxed meal during your coastal break. Blue Beach Restaurant brings international dining to the resort, with a setting that suits an unhurried meal together.
                </p>
                <div className="actions">
                  <a className="btn btn--primary" href="http://148.66.156.206:3003/" target="_blank" rel="noopener">
                    <span className="btn__label">
                      View MENA Halfmoon Bay
                    </span>
                    <span className="btn__icon">
                      <svg viewBox="0 0 34 24" aria-hidden="true">
                        <path d="M9 20.25L25.25 4M25.25 16.5V4H12.75" />
                      </svg>
                    </span>
                  </a>
                </div>
              </div>
            </article>
          </div>
        </section>
        <section className="tcards-wrap" id="experiences">
          <div className="section-head section-head--center">
            <p className="eyebrow">
              Experiences
            </p>
            <h2 className="title" data-split="">
              Choose how you spend your stay
            </h2>
          </div>
          <div className="tcards tcards--2">
            <article className="tcard">
              <h3 className="title title--sm">
                City stays
              </h3>
              <p className="body">
                Make a MENA hotel your base for business appointments, shopping plans or a change of scene. Explore our hotels in Dubai, Riyadh and Dammam to choose the location that works for you.
              </p>
              <Link className="btn btn--outline" href="/hotels">
                <span className="btn__label">
                  Explore Our Hotels
                </span>
                <span className="btn__icon">
                  <svg viewBox="0 0 34 24" aria-hidden="true">
                    <path d="M9 20.25L25.25 4M25.25 16.5V4H12.75" />
                  </svg>
                </span>
              </Link>
            </article>
            <article className="tcard">
              <h3 className="title title--sm">
                Room for a longer stay
              </h3>
              <p className="body">
                Give yourself space to keep your own routine at MENA Aparthotel Dubai. Apartment accommodation offers a practical setting for family visits and extended work trips.
              </p>
              <a className="btn btn--outline" href="http://148.66.156.206:3002/" target="_blank" rel="noopener">
                <span className="btn__label">
                  View MENA Aparthotel Dubai
                </span>
                <span className="btn__icon">
                  <svg viewBox="0 0 34 24" aria-hidden="true">
                    <path d="M9 20.25L25.25 4M25.25 16.5V4H12.75" />
                  </svg>
                </span>
              </a>
            </article>
            <article className="tcard">
              <h3 className="title title--sm">
                Time by the coast
              </h3>
              <p className="body">
                Set aside a few days for a family break or a quieter weekend at MENA Halfmoon Bay. Enjoy the resort’s coastal setting and take the day at your own pace.
              </p>
              <a className="btn btn--outline" href="http://148.66.156.206:3003/" target="_blank" rel="noopener">
                <span className="btn__label">
                  View MENA Halfmoon Bay
                </span>
                <span className="btn__icon">
                  <svg viewBox="0 0 34 24" aria-hidden="true">
                    <path d="M9 20.25L25.25 4M25.25 16.5V4H12.75" />
                  </svg>
                </span>
              </a>
            </article>
            <article className="tcard">
              <h3 className="title title--sm">
                Meetings and gatherings
              </h3>
              <p className="body">
                Bring people together for a business meeting, training session or celebration at selected MENA hotels. Speak to the relevant hotel about its event spaces, catering options and arrangements for your occasion.
              </p>
              <Link className="btn btn--outline" href="/contact#form">
                <span className="btn__label">
                  Enquire About an Event
                </span>
                <span className="btn__icon">
                  <svg viewBox="0 0 34 24" aria-hidden="true">
                    <path d="M9 20.25L25.25 4M25.25 16.5V4H12.75" />
                  </svg>
                </span>
              </Link>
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
        <section className="split split--reverse split--tint" id="leisure">
          <div className="split__media">
            <img src="assets/img/dining-leisure-wellness.webp" alt="Two lounge chairs facing the indoor pool at MENA Hotel Nasiriah, Riyadh." loading="lazy" />
          </div>
          <div className="split__text">
            <div className="section-head">
              <p className="eyebrow">
                Leisure and wellness
              </p>
              <h2 className="title title--lg2" data-split="">
                Make room to unwind
              </h2>
              <p className="pop" data-lines="">
                Swimming, a workout or time to relax can be part of your stay at selected properties. Visit your chosen hotel to explore its leisure and wellness facilities and find the options that suit your visit.
              </p>
            </div>
            <div className="actions">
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
      </main>
    </Layout>
  );
}
