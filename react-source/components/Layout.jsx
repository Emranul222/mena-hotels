import Head from "next/head";
import Header from "./Header";
import Footer from "./Footer";

// Page shell: document title and description, header, the page's <main>, footer.
export default function Layout({ title, description, search, active = "", children }) {
  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        {search ? <meta name="claude:search" content={search} /> : null}
      </Head>
      <Header active={active} />
      {children}
      <Footer />
    </>
  );
}
