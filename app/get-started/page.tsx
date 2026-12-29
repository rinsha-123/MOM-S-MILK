"use client";

import { useState } from "react";
import HeroPhone from "../components/HeroPhone";

export default function GetStartedPage() {
  const [showPhone, setShowPhone] = useState(true);

  return (
    <main className="get-started-page">

      {showPhone && (
        <div
          className="phone-popup-overlay"
          onClick={() => setShowPhone(false)}
        >
          <div
            className="phone-popup-content"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="phone-popup-close"
              onClick={() => setShowPhone(false)}
            >
              ×
            </button>

            <HeroPhone />
          </div>
        </div>
      )}

      {!showPhone && (
        <button onClick={() => setShowPhone(true)}>
          View Mobile Mockup
        </button>
      )}

    </main>
  );
}