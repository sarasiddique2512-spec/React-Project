import React from "react";
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <section className="detail-section">
      <div className="empty-state">
        <span>⚠️</span>
        <h3>404 - Page not found</h3>
        <p>Yeh page maujood nahi hai.</p>
        <Link className="back-link" to="/">← Back to Home</Link>
      </div>
    </section>
  );
}

export default NotFound;
