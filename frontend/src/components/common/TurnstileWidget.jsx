import { useEffect, useRef } from "react";

const siteKey = import.meta.env.VITE_TURNSTILE_SITE_KEY;
const scriptUrl = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

export default function TurnstileWidget({ onToken }) {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!siteKey || !containerRef.current) return undefined;

    const renderWidget = () => {
      if (!window.turnstile || !containerRef.current || containerRef.current.dataset.rendered) return;
      containerRef.current.dataset.rendered = "true";
      window.turnstile.render(containerRef.current, {
        sitekey: siteKey,
        theme: "light",
        callback: onToken,
        "expired-callback": () => onToken(""),
        "error-callback": () => onToken(""),
      });
    };

    const existingScript = document.querySelector(`script[src="${scriptUrl}"]`);
    if (existingScript) {
      existingScript.addEventListener("load", renderWidget);
      renderWidget();
      return () => existingScript.removeEventListener("load", renderWidget);
    }

    const script = document.createElement("script");
    script.src = scriptUrl;
    script.async = true;
    script.defer = true;
    script.addEventListener("load", renderWidget);
    document.head.appendChild(script);
    return () => script.removeEventListener("load", renderWidget);
  }, [onToken]);

  if (!siteKey) return null;
  return <div ref={containerRef} className="mt-2 min-h-[65px]" aria-label="Spam protection" />;
}
