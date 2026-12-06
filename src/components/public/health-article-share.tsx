"use client";

import { useState } from "react";

/** Sharing is deliberately independent of clinical approval and sends no patient data. */
export function HealthArticleShare({ title }: { title: string }) {
  const [feedback, setFeedback] = useState("");

  async function shareGuide() {
    const url = window.location.href;
    try {
      if (typeof navigator.share === "function") {
        await navigator.share({ title, url });
        setFeedback("Guide shared.");
      } else if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url);
        setFeedback("Guide link copied.");
      } else {
        setFeedback("Copy the address of this page to share it.");
      }
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") {
        setFeedback("Sharing cancelled.");
        return;
      }
      setFeedback("Unable to share. Copy the address of this page instead.");
    }
  }

  return <div className="rc-article-share">
    <button type="button" className="button button-secondary" onClick={shareGuide}>Share this guide</button>
    <span role="status" aria-live="polite">{feedback}</span>
  </div>;
}
