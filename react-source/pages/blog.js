import Link from "next/link";
import Layout from "../components/Layout";

export default function News() {
  return (
    <Layout
      title="News | MENA Hotels & Resorts"
      description="Explore hotel offers, seasonal updates and news from across MENA Hotels & Resorts."
      active=""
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
                The latest from MENA
              </span>
            </h1>
            <p className="hero__text" data-lines="">
              Explore hotel offers, seasonal updates and news from across MENA Hotels &amp; Resorts.
            </p>
          </div>
        </section>
        <section className="blog" id="news" data-news-page="">
          <div className="section-head">
            <p className="eyebrow">
              Latest news
            </p>
            <h2 className="title title--md" data-split="">
              Featured story
            </h2>
          </div>
          <div data-news-featured="">
          </div>
          <div className="posts" data-news-list="">
          </div>
          <p className="empty" data-news-empty="" hidden>
            There are no stories to show yet. Please check back soon.
          </p>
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
