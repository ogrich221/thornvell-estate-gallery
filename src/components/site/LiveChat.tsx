import { useEffect } from "react";

// Tawk.to live chat. The widget script touches the document, so it is injected
// from an effect and never runs during server rendering.
const TAWK_PROPERTY_ID = "6b32a83b8331e403d2e6932f";
const TAWK_WIDGET_ID = "1kauu2ae5";
const SCRIPT_ID = "tawk-to-script";

declare global {
  interface Window {
    Tawk_API?: Record<string, unknown>;
    Tawk_LoadStart?: Date;
  }
}

export function LiveChat() {
  useEffect(() => {
    if (document.getElementById(SCRIPT_ID)) return;

    window.Tawk_API = window.Tawk_API || {};
    window.Tawk_LoadStart = new Date();

    const s1 = document.createElement("script");
    s1.id = SCRIPT_ID;
    s1.async = true;
    s1.src = `https://embed.tawk.to/${TAWK_PROPERTY_ID}/${TAWK_WIDGET_ID}`;
    s1.charset = "UTF-8";
    s1.setAttribute("crossorigin", "*");

    const s0 = document.getElementsByTagName("script")[0];
    (s0?.parentNode ?? document.head).insertBefore(s1, s0 ?? null);
  }, []);

  return null;
}
