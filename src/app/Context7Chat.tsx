"use client";

import Script from "next/script";
import { useEffect } from "react";

const widgetUrl = "https://context7.com/widget.js";

export default function Context7Chat() {
  useEffect(() => {
    // Context7 only updates its launcher when opening or closing the panel.
    // Its closed shadow root has no resize API. Reset only on a layout change.
    const mobile = window.matchMedia("(max-width: 640px)");
    const resetWidget = () => {
      const host = document.getElementById("context7-widget");
      const script = document.getElementById("context7-chat");
      if (!host || !(script instanceof HTMLScriptElement)) return;

      const replacement = document.createElement("script");
      replacement.id = script.id;
      replacement.src = widgetUrl;
      replacement.async = true;
      Object.assign(replacement.dataset, script.dataset);
      host.remove();
      script.replaceWith(replacement);
    };

    mobile.addEventListener("change", resetWidget);
    return () => mobile.removeEventListener("change", resetWidget);
  }, []);

  return (
    <Script
      id="context7-chat"
      src={widgetUrl}
      strategy="afterInteractive"
      data-library="/astandrik/local-ydb-toolkit"
      data-color="#0b4f85"
      data-placeholder="Ask about local-ydb-toolkit..."
      data-welcome-message="Ask about installation, configuration, or troubleshooting. Context7 processes this chat. Leave out credentials and private data."
    />
  );
}
