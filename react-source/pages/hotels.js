import Layout from "../components/Layout";

export default function Hotels() {
  return (
    <Layout
      title="Our Hotels | MENA Hotels & Resorts"
      description="Explore MENA hotels in Dubai, Riyadh and Dammam, plus MENA Halfmoon Bay near Al Khobar. Find a stay for business, leisure or a longer visit."
      active="hotels.html"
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
                Find your MENA hotel
              </span>
            </h1>
            <p className="hero__text" data-lines="">
              Discover our featured hotels and resort in Saudi Arabia and Dubai. Compare locations and styles of stay, then visit your chosen hotel to explore its rooms, dining and facilities.
            </p>
          </div>
        </section>
        <section className="hotels-page" id="hotels">
          <div className="chips chips--center" role="toolbar" aria-label="Country filters" data-country-filters="">
            <button className="chip is-active" type="button" data-country-filter="all">
              All Hotels
            </button>
            <button className="chip" type="button" data-country-filter="uae">
              United Arab Emirates
            </button>
            <button className="chip" type="button" data-country-filter="ksa">
              Saudi Arabia
            </button>
          </div>
          <div className="hotel-group" data-country="uae">
            <h2 className="title title--md" data-split="">
              United Arab Emirates
            </h2>
            <article className="hcard" id="plaza">
              <div className="hcard__media">
                <img src="assets/img/hotel-plaza.webp" alt="MENA Plaza Albarsha Dubai" loading="lazy" />
              </div>
              <div className="hcard__text">
                <h3 className="hcard__name">
                  MENA Plaza Albarsha Dubai
                </h3>
                <p className="addr pop">
                  <img src="assets/icons/pin.svg" alt="" />
                  <span>
                    Al Barsha, Dubai, United Arab Emirates
                  </span>
                </p>
                <p className="body">
                  Stay close to Mall of the Emirates in a contemporary Al Barsha hotel that makes room for work and time away. Comfortable accommodation and on-site dining provide a welcoming setting for business travellers, couples and families visiting Dubai.
                </p>
                <div className="actions">
                  <a className="btn btn--primary" href="http://148.66.156.206:3001/" target="_blank" rel="noopener">
                    <span className="btn__label">
                      View Hotel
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
            <article className="hcard hcard--reverse" id="aparthotel">
              <div className="hcard__media">
                <img src="assets/img/hotel-aparthotel.webp" alt="MENA Aparthotel Dubai" loading="lazy" />
              </div>
              <div className="hcard__text">
                <h3 className="hcard__name">
                  MENA Aparthotel Dubai
                </h3>
                <p className="addr pop">
                  <img src="assets/icons/pin.svg" alt="" />
                  <span>
                    Al Barsha, Dubai, United Arab Emirates
                  </span>
                </p>
                <p className="body">
                  Enjoy the space and privacy of apartment accommodation with the convenience of a hotel stay. Located in Al Barsha, close to Mall of the Emirates, MENA Aparthotel Dubai is suited to family visits, work assignments and longer stays in the city.
                </p>
                <div className="actions">
                  <a className="btn btn--primary" href="http://148.66.156.206:3002/" target="_blank" rel="noopener">
                    <span className="btn__label">
                      View Hotel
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
          <div className="hotel-group" data-country="ksa">
            <h2 className="title title--md" data-split="">
              Saudi Arabia
            </h2>
            <article className="hcard" id="halfmoon">
              <div className="hcard__media">
                <img src="assets/img/hotel-halfmoon.webp" alt="MENA Halfmoon Bay" loading="lazy" />
              </div>
              <div className="hcard__text">
                <h3 className="hcard__name">
                  MENA Halfmoon Bay
                </h3>
                <p className="addr pop">
                  <img src="assets/icons/pin.svg" alt="" />
                  <span>
                    Half Moon Bay, Al Khobar, Saudi Arabia
                  </span>
                </p>
                <p className="body">
                  Take a break by the coast at MENA Halfmoon Bay. The resort’s beach setting and relaxed surroundings make it a welcoming choice for family holidays and weekends away, with on-site dining and room to enjoy time together.
                </p>
                <div className="actions">
                  <a className="btn btn--primary" href="http://148.66.156.206:3003/" target="_blank" rel="noopener">
                    <span className="btn__label">
                      View Hotel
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
            <article className="hcard hcard--reverse" id="andalusia">
              <div className="hcard__media">
                <img src="assets/img/hotel-andalusia.webp" alt="MENA Andalusia" loading="lazy" />
              </div>
              <div className="hcard__text">
                <h3 className="hcard__name">
                  MENA Andalusia
                </h3>
                <p className="addr pop">
                  <img src="assets/icons/pin.svg" alt="" />
                  <span>
                    Riyadh, Saudi Arabia
                  </span>
                </p>
                <p className="body">
                  Make yourself comfortable in Riyadh with a choice of rooms and suites and the convenience of on-site dining. MENA Andalusia welcomes business and leisure travellers looking for a comfortable place to rest, meet and prepare for the day ahead.
                </p>
                <div className="actions">
                  <a className="btn btn--primary" href="http://148.66.156.206:3006/" target="_blank" rel="noopener">
                    <span className="btn__label">
                      View Hotel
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
            <article className="hcard" id="nasiriah">
              <div className="hcard__media">
                <img src="assets/img/hotel-nasiriah.webp" alt="MENA Hotel Nasiriah" loading="lazy" />
              </div>
              <div className="hcard__text">
                <h3 className="hcard__name">
                  MENA Hotel Nasiriah
                </h3>
                <p className="addr pop">
                  <img src="assets/icons/pin.svg" alt="" />
                  <span>
                    Al Nasiriah, Riyadh, Saudi Arabia
                  </span>
                </p>
                <p className="body">
                  Stay in Riyadh’s Al Nasiriah district, with access to the city’s government offices and shopping areas. Guest rooms and suites, on-site dining and meeting and event spaces make MENA Hotel Nasiriah a practical choice for business visits and leisure stays.
                </p>
                <div className="actions">
                  <a className="btn btn--primary" href="http://148.66.156.206:3004/" target="_blank" rel="noopener">
                    <span className="btn__label">
                      View Hotel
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
            <article className="hcard hcard--reverse" id="east">
              <div className="hcard__media">
                <img src="assets/img/hotel-east-suites.webp" alt="MENA East Suites" loading="lazy" />
              </div>
              <div className="hcard__text">
                <h3 className="hcard__name">
                  MENA East Suites
                </h3>
                <p className="addr pop">
                  <img src="assets/icons/pin.svg" alt="" />
                  <span>
                    Dammam, Saudi Arabia
                  </span>
                </p>
                <p className="body">
                  Whether you are travelling for work or planning time away, MENA East Suites offers a welcoming place to stay on Saudi Arabia’s eastern coast. Discover the hotel and plan your visit with the warmth of MENA hospitality.
                </p>
                <div className="actions">
                  <a className="btn btn--primary" href="http://148.66.156.206:3007/" target="_blank" rel="noopener">
                    <span className="btn__label">
                      View Hotel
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
          <p className="empty" data-hotels-empty="" hidden>
            No hotels match your selection. Try another destination.{" "}
            <button className="link" type="button" data-country-filter="all">
              Show All Hotels
            </button>
          </p>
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
        <section className="cta cta--dark">
          <div className="cta__inner">
            <div className="section-head section-head--center">
              <h2 className="title title--md" data-split="">
                Choose your hotel and plan your stay
              </h2>
              <p className="lead" data-lines="">
                Visit your preferred hotel for accommodation details, available facilities and direct booking.
              </p>
            </div>
            <div className="actions actions--center">
              <a className="btn btn--primary" href="#hotels">
                <span className="btn__label">
                  Book Now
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
