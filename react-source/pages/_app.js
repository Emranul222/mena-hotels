import { useEffect } from "react";
import "../styles/globals.css";
import initSite from "../lib/site";

export default function App({ Component, pageProps }) {
  // Pages link to each other with plain links, so every page is a fresh load and the
  // interactions are set up once, after React has attached to the page.
  useEffect(() => { initSite(); }, []);
  return <Component {...pageProps} />;
}
