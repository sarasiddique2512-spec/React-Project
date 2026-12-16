import React from "react";
import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="topbar">
      <Link className="brand" to="/">
        <span className="brand-mark">S</span>
        <span>
          <strong>STMU</strong>
          <small>SHIFA TAMEER-E-MILLAT UNIVERSITY</small>
        </span>
      </Link>
      <a
        className="official-link"
        href="https://stmu.edu.pk/computing-faculty-profiles/"
        target="_blank"
        rel="noreferrer"
      >
        Official Faculty Directory ↗
      </a>
    </header>
  );
}

export default Header;
