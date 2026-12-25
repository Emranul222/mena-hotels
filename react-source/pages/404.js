import Link from "next/link";
import Layout from "../components/Layout";

export default function NotFound() {
  return (
    <Layout
      title="Page not found | MENA Hotels & Resorts"
      description="Return to the homepage or explore our hotels to continue."
      active=""
    >
      <main>
        <section className="hero hero--page hero--text hero--full hero--art" data-hero="">
          <div className="hero__bg" data-hero-bg="">
            <picture>
              <source media="(max-width: 640px)" srcSet="assets/img/hero-home-mobile.webp" />
              <img src="assets/img/hero-home.webp" alt="" fetchPriority="high" />
            </picture>
          </div>
          <div className="hero__content">
            <h1 className="hero__title" data-hero-title="">
              <span>
                We could not find that page
              </span>
            </h1>
            <p className="hero__text" data-lines="">
              Return to the homepage or explore our hotels to continue.
            </p>
            <div className="hero__actions" data-hero-cta="">
              <Link className="btn" href="/">
                <span className="btn__label">
                  Back to Home
                </span>
                <span className="btn__icon">
                  <svg viewBox="0 0 34 24" aria-hidden="true">
                    <path d="M9 20.25L25.25 4M25.25 16.5V4H12.75" />
                  </svg>
                </span>
              </Link>
              <Link className="btn btn--dark" href="/hotels">
                <span className="btn__label">
                  Our Hotels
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
