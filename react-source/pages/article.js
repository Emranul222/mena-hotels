import Link from "next/link";
import Layout from "../components/Layout";

export default function Article() {
  return (
    <Layout
      title="News | MENA Hotels & Resorts"
      description="Explore hotel offers, seasonal updates and news from across MENA Hotels & Resorts."
      active=""
    >
      <main>
        <section className="hero hero--page hero--text hero--article" data-hero="">
          <div className="hero__bg" data-hero-bg="">
            <img src="assets/img/hero-gallery.jpg" alt="" data-article-hero="" fetchPriority="high" />
          </div>
          <div className="hero__content">
            <p className="hero__eyebrow" data-article-meta="">
            </p>
            <h1 className="hero__title" data-article-title="">
            </h1>
          </div>
        </section>
        <article className="article" data-article="">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">
              Home
            </Link>
            <span aria-hidden="true">
              /
            </span>
            <Link href="/blog">
              News
            </Link>
            <span aria-hidden="true">
              /
            </span>
            <span data-article-crumb="">
            </span>
          </nav>
          <div className="article__body">
            <div className="article__text" data-article-body="">
            </div>
            <aside className="article__hotel" data-article-hotel="" hidden>
              <p className="eyebrow">
                Featured hotel
              </p>
              <h2 className="title title--sm" data-article-hotel-name="">
              </h2>
              <div className="actions">
                <a className="btn btn--primary" href="hotels" data-article-hotel-link="">
                  <span className="btn__label">
                    View Hotel
                  </span>
                  <span className="btn__icon">
                    <svg viewBox="0 0 34 24" aria-hidden="true">
                      <path d="M9 20.25L25.25 4M25.25 16.5V4H12.75" />
                    </svg>
                  </span>
                </a>
                <Link className="btn btn--outline" href="/hotels">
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
            </aside>
            <div className="article__foot">
              <div className="article__share">
                <span>
                  Share
                </span>
                <a href="#" aria-label="Share on Facebook">
                  <img src="assets/icons/facebook.svg" alt="" />
                </a>
                <a href="#" aria-label="Share on X">
                  <img src="assets/icons/twitter.svg" alt="" />
                </a>
                <a href="#" aria-label="Share on LinkedIn">
                  <img src="assets/icons/linkedin.svg" alt="" />
                </a>
              </div>
              <Link className="link" href="/blog">
                Back to all news
              </Link>
            </div>
          </div>
          <nav className="article__nav" aria-label="More stories" data-article-nav="">
          </nav>
        </article>
        <section className="article article--missing" data-article-missing="" hidden>
          <div className="article__body">
            <h2 className="title title--md">
              We could not find that page
            </h2>
            <p>
              This story is no longer available.
            </p>
            <div className="actions">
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
          </div>
        </section>
        <section className="blog blog--tint" data-news-related-wrap="">
          <div className="section-head section-head--center">
            <h2 className="title title--md" data-split="">
              More from MENA
            </h2>
          </div>
          <div className="posts" data-news-related="">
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
