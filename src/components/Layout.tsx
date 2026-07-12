import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import ScrollToTop from "./ScrollToTop";
import WhatsAppButton from "./WhatsAppButton";

export default function Layout() {
  const location = useLocation();

  useEffect(() => {
    let link = document.querySelector(
      "link[rel='canonical']"
    ) as HTMLLinkElement;
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", "canonical");
      document.head.appendChild(link);
    }
    link.setAttribute(
      "href",
      `https://joyelvarghese.vercel.app${location.pathname}`
    );
  }, [location.pathname]);

  return (
    <>
      <ScrollToTop />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:liquid-glass-strong focus:rounded-full focus:px-4 focus:py-2 focus:text-sm focus:font-body focus:text-white"
      >
        Skip to content
      </a>
      <Navbar />
      <div id="main-content">
        <Outlet />
      </div>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
