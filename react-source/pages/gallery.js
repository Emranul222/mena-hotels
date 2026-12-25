import Link from "next/link";
import Layout from "../components/Layout";

export default function Gallery() {
  return (
    <Layout
      title="Gallery | MENA Hotels & Resorts"
      description="Take a closer look at MENA hotels, apartments and resort stays. Browse accommodation, dining, leisure and event spaces by property."
      active="gallery.html"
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
                Take a closer look at MENA
              </span>
            </h1>
            <p className="hero__text" data-lines="">
              Explore our hotels, apartments and resort through the places where guests stay, dine, meet and unwind. Choose a property or category to see more.
            </p>
          </div>
        </section>
        <section className="story gallery-page gallery-page--flat">
          <div className="gallery-page__bar">
            <div className="chips" role="toolbar" aria-label="Gallery filters" data-filters="">
              <button className="chip chip--all is-active" type="button" data-filter="all">
                All
              </button>
              <button className="chip" type="button" data-filter="hotels">
                <span className="chip__icon">
                  <svg viewBox="266 944 40 40" aria-hidden="true">
                    <path d="M286 961C286 960 286.714 959 288.143 959C288.901 959 289.627 958.699 290.163 958.163C290.699 957.627 291 956.901 291 956.143V955.5M282 961V960.5C282 959.704 282.316 958.941 282.879 958.379C283.441 957.816 284.204 957.5 285 957.5C285.53 957.5 286.039 957.289 286.414 956.914C286.789 956.539 287 956.03 287 955.5V955M291 963.6V967C291 968.591 290.368 970.117 289.243 971.243C288.117 972.368 286.591 973 285 973H283C281.409 973 279.883 972.368 278.757 971.243C277.632 970.117 277 968.591 277 967V963.6C277 963.441 277.063 963.288 277.176 963.176C277.288 963.063 277.441 963 277.6 963H290.4C290.559 963 290.712 963.063 290.824 963.176C290.937 963.288 291 963.441 291 963.6Z" />
                  </svg>
                </span>
                Hotels &amp; Resorts
              </button>
              <button className="chip" type="button" data-filter="rooms">
                <span className="chip__icon">
                  <svg viewBox="266 944 40 40" aria-hidden="true">
                    <path d="M286 961C286 960 286.714 959 288.143 959C288.901 959 289.627 958.699 290.163 958.163C290.699 957.627 291 956.901 291 956.143V955.5M282 961V960.5C282 959.704 282.316 958.941 282.879 958.379C283.441 957.816 284.204 957.5 285 957.5C285.53 957.5 286.039 957.289 286.414 956.914C286.789 956.539 287 956.03 287 955.5V955M291 963.6V967C291 968.591 290.368 970.117 289.243 971.243C288.117 972.368 286.591 973 285 973H283C281.409 973 279.883 972.368 278.757 971.243C277.632 970.117 277 968.591 277 967V963.6C277 963.441 277.063 963.288 277.176 963.176C277.288 963.063 277.441 963 277.6 963H290.4C290.559 963 290.712 963.063 290.824 963.176C290.937 963.288 291 963.441 291 963.6Z" />
                  </svg>
                </span>
                Rooms &amp; Apartments
              </button>
              <button className="chip" type="button" data-filter="dining">
                <span className="chip__icon">
                  <svg viewBox="266 944 40 40" aria-hidden="true">
                    <path d="M286 961C286 960 286.714 959 288.143 959C288.901 959 289.627 958.699 290.163 958.163C290.699 957.627 291 956.901 291 956.143V955.5M282 961V960.5C282 959.704 282.316 958.941 282.879 958.379C283.441 957.816 284.204 957.5 285 957.5C285.53 957.5 286.039 957.289 286.414 956.914C286.789 956.539 287 956.03 287 955.5V955M291 963.6V967C291 968.591 290.368 970.117 289.243 971.243C288.117 972.368 286.591 973 285 973H283C281.409 973 279.883 972.368 278.757 971.243C277.632 970.117 277 968.591 277 967V963.6C277 963.441 277.063 963.288 277.176 963.176C277.288 963.063 277.441 963 277.6 963H290.4C290.559 963 290.712 963.063 290.824 963.176C290.937 963.288 291 963.441 291 963.6Z" />
                  </svg>
                </span>
                Dining
              </button>
              <button className="chip" type="button" data-filter="leisure">
                <span className="chip__icon">
                  <svg viewBox="266 944 40 40" aria-hidden="true">
                    <path d="M286 961C286 960 286.714 959 288.143 959C288.901 959 289.627 958.699 290.163 958.163C290.699 957.627 291 956.901 291 956.143V955.5M282 961V960.5C282 959.704 282.316 958.941 282.879 958.379C283.441 957.816 284.204 957.5 285 957.5C285.53 957.5 286.039 957.289 286.414 956.914C286.789 956.539 287 956.03 287 955.5V955M291 963.6V967C291 968.591 290.368 970.117 289.243 971.243C288.117 972.368 286.591 973 285 973H283C281.409 973 279.883 972.368 278.757 971.243C277.632 970.117 277 968.591 277 967V963.6C277 963.441 277.063 963.288 277.176 963.176C277.288 963.063 277.441 963 277.6 963H290.4C290.559 963 290.712 963.063 290.824 963.176C290.937 963.288 291 963.441 291 963.6Z" />
                  </svg>
                </span>
                Leisure &amp; Wellness
              </button>
              <button className="chip" type="button" data-filter="events">
                <span className="chip__icon">
                  <svg viewBox="266 944 40 40" aria-hidden="true">
                    <path d="M286 961C286 960 286.714 959 288.143 959C288.901 959 289.627 958.699 290.163 958.163C290.699 957.627 291 956.901 291 956.143V955.5M282 961V960.5C282 959.704 282.316 958.941 282.879 958.379C283.441 957.816 284.204 957.5 285 957.5C285.53 957.5 286.039 957.289 286.414 956.914C286.789 956.539 287 956.03 287 955.5V955M291 963.6V967C291 968.591 290.368 970.117 289.243 971.243C288.117 972.368 286.591 973 285 973H283C281.409 973 279.883 972.368 278.757 971.243C277.632 970.117 277 968.591 277 967V963.6C277 963.441 277.063 963.288 277.176 963.176C277.288 963.063 277.441 963 277.6 963H290.4C290.559 963 290.712 963.063 290.824 963.176C290.937 963.288 291 963.441 291 963.6Z" />
                  </svg>
                </span>
                Meetings &amp; Events
              </button>
            </div>
            <label className="field gallery-page__prop">
              <span className="sr-only">
                Property filter
              </span>
              <select data-prop-filter="">
                <option defaultValue="all">
                  All Properties
                </option>
                <option defaultValue="plaza">
                  MENA Plaza Albarsha Dubai
                </option>
                <option defaultValue="aparthotel">
                  MENA Aparthotel Dubai
                </option>
                <option defaultValue="halfmoon">
                  MENA Halfmoon Bay
                </option>
                <option defaultValue="andalusia">
                  MENA Andalusia
                </option>
                <option defaultValue="nasiriah">
                  MENA Hotel Nasiriah
                </option>
                <option defaultValue="east">
                  MENA East Suites
                </option>
              </select>
            </label>
            <a className="btn btn--outline" href="hotels" data-prop-link="" hidden>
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
          <div className="gtiles" data-tiles="" data-page="12">
            <figure className="gtile gtile--3" data-cat="rooms" data-prop="aparthotel">
              <img src="assets/img/living.jpg" alt="Apartment living room" loading="lazy" />
            </figure>
            <figure className="gtile gtile--3" data-cat="rooms" data-prop="aparthotel">
              <img src="assets/img/bedroom.jpg" alt="Bedroom" loading="lazy" />
            </figure>
            <figure className="gtile gtile--3" data-cat="hotels" data-prop="aparthotel">
              <img src="assets/img/lounge.jpg" alt="Lounge" loading="lazy" />
            </figure>
            <figure className="gtile gtile--4" data-cat="hotels" data-prop="andalusia">
              <img src="assets/img/hotel-andalusia.webp" alt="MENA Andalusia" loading="lazy" />
            </figure>
            <figure className="gtile gtile--4" data-cat="dining" data-prop="nasiriah">
              <img src="assets/img/dining-2.jpg" alt="Dining room" loading="lazy" />
            </figure>
            <figure className="gtile gtile--4" data-cat="hotels" data-prop="nasiriah">
              <img src="assets/img/hotel-riyadh.jpg" alt="MENA Hotel Nasiriah" loading="lazy" />
            </figure>
            <figure className="gtile gtile--4" data-cat="leisure" data-prop="halfmoon">
              <img src="assets/img/night-pool.jpg" alt="Pool at night" loading="lazy" />
            </figure>
            <figure className="gtile gtile--5" data-cat="hotels" data-prop="plaza">
              <img src="assets/img/lobby.jpg" alt="Lobby" loading="lazy" />
            </figure>
            <figure className="gtile gtile--5" data-cat="rooms" data-prop="plaza">
              <img src="assets/img/bath.jpg" alt="Bathroom" loading="lazy" />
            </figure>
            <figure className="gtile gtile--5" data-cat="dining" data-prop="plaza">
              <img src="assets/img/dining.jpg" alt="Restaurant seating" loading="lazy" />
            </figure>
            <figure className="gtile gtile--5" data-cat="leisure" data-prop="plaza">
              <img src="assets/img/facility-fitness.jpg" alt="Fitness centre" loading="lazy" />
            </figure>
            <figure className="gtile gtile--5" data-cat="hotels" data-prop="east">
              <img src="assets/img/hotel-east-suites.webp" alt="MENA East Suites" loading="lazy" />
            </figure>
            <figure className="gtile gtile--3" data-cat="leisure" data-prop="aparthotel">
              <img src="assets/img/pool-wide.jpg" alt="Pool terrace" loading="lazy" />
            </figure>
            <figure className="gtile gtile--3" data-cat="events" data-prop="nasiriah">
              <img src="assets/img/facility-business.jpg" alt="Lobby lounge" loading="lazy" />
            </figure>
            <figure className="gtile gtile--3" data-cat="leisure" data-prop="halfmoon">
              <img src="assets/img/pool-tall.jpg" alt="Pool terrace" loading="lazy" />
            </figure>
            <figure className="gtile gtile--4" data-cat="leisure" data-prop="andalusia">
              <img src="assets/img/facility-sauna.jpg" alt="Sauna" loading="lazy" />
            </figure>
            <figure className="gtile gtile--4" data-cat="rooms" data-prop="east">
              <img src="assets/img/bedroom.jpg" alt="Bedroom" loading="lazy" />
            </figure>
            <figure className="gtile gtile--4" data-cat="events" data-prop="andalusia">
              <img src="assets/img/lounge.jpg" alt="Lounge" loading="lazy" />
            </figure>
            <figure className="gtile gtile--4" data-cat="rooms" data-prop="halfmoon">
              <img src="assets/img/living.jpg" alt="Apartment living room" loading="lazy" />
            </figure>
          </div>
          <p className="empty" data-gallery-empty="" hidden>
            No images match your selection. Try another property or category.
          </p>
          <div className="actions actions--center">
            <button className="btn btn--outline" type="button" data-gallery-reset="" hidden>
              <span className="btn__label">
                Reset Filters
              </span>
              <span className="btn__icon">
                <svg viewBox="0 0 34 24" aria-hidden="true">
                  <path d="M9 20.25L25.25 4M25.25 16.5V4H12.75" />
                </svg>
              </span>
            </button>
            <button className="btn btn--primary" type="button" data-gallery-more="">
              <span className="btn__label">
                Load More
              </span>
              <span className="btn__icon">
                <svg viewBox="0 0 34 24" aria-hidden="true">
                  <path d="M9 20.25L25.25 4M25.25 16.5V4H12.75" />
                </svg>
              </span>
            </button>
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
        <section className="cta cta--dark">
          <div className="cta__inner">
            <div className="section-head section-head--center">
              <h2 className="title title--md" data-split="">
                Find the stay behind the picture
              </h2>
              <p className="lead" data-lines="">
                Visit your chosen hotel to explore its accommodation, dining and facilities.
              </p>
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
          </div>
        </section>
      </main>
    </Layout>
  );
}
