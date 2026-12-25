import { useEffect } from "react";
import { useRouter } from "next/router";
import "../styles/globals.css";
import initSite from "../lib/site";

export default function App({ Component, pageProps }) {
  const router = useRouter();

  // Set the page's interactions up after each navigation; initSite returns its own clean-up.
  useEffect(() => initSite(), [router.pathname]);

  // Links written by the site script (news cards, hotel links) are plain <a> tags:
  // route them through the Next router too, so no page does a full reload.
  useEffect(() => {
    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target.closest ? e.target.closest("a[href]") : null;
      if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
      const raw = a.getAttribute("href");
      if (raw.charAt(0) === "#") {                                    // in-page link: <base> would send it to the home page
        e.preventDefault();
        if (raw.length > 1) window.location.hash = raw.slice(1); else window.scrollTo(0, 0);
        return;
      }
      const url = new URL(a.href, window.location.href);
      const base = router.basePath || "";
      if (url.origin !== window.location.origin || !url.pathname.startsWith(base)) return;
      if (url.pathname === window.location.pathname) return;        // same page: the browser handles the #hash
      const path = url.pathname.slice(base.length) || "/";
      if (/\.[a-z0-9]+$/i.test(path)) return;                         // a file, not a page
      e.preventDefault();
      router.push(path + url.search + url.hash);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [router]);

  return <Component {...pageProps} />;
}
