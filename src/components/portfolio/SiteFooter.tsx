"use client";

import { useSyncExternalStore } from "react";
import BrandMark from "./BrandMark";

function subscribeToYearChange(callback: () => void) {
  const intervalId = window.setInterval(callback, 60_000);
  return () => window.clearInterval(intervalId);
}

function getCurrentYear() {
  return String(new Date().getFullYear());
}

function getServerYear() {
  return "";
}

export default function SiteFooter() {
  const year = useSyncExternalStore(
    subscribeToYearChange,
    getCurrentYear,
    getServerYear,
  );

  return (
    <footer className="site-footer">
      <div className="site-footer-content">
        <span className="site-footer-brand">
          <BrandMark />
          <span>MAHABUB — FULL STACK DEVELOPER</span>
        </span>
        <small className="site-footer-copyright">
          © {year} Mahabub Hasan. All rights reserved.
        </small>
        <a href="#home">BACK TO TOP ↑</a>
      </div>
    </footer>
  );
}
