import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const measurementId = import.meta.env.VITE_GA_MEASUREMENT_ID;
let scriptLoaded = false;

function loadAnalytics() {
  if (!measurementId || scriptLoaded) return;
  scriptLoaded = true;
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  document.head.appendChild(script);
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function gtag() { window.dataLayer.push(arguments); };
  window.gtag("js", new Date());
  window.gtag("config", measurementId, { send_page_view: false });
}

export default function GoogleAnalytics() {
  const location = useLocation();

  useEffect(() => {
    loadAnalytics();
  }, []);

  useEffect(() => {
    if (measurementId && window.gtag) {
      window.gtag("event", "page_view", { page_path: `${location.pathname}${location.search}` });
    }
  }, [location.pathname, location.search]);

  return null;
}
