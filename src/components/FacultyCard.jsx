import React, { useState } from "react";
import { Link } from "react-router-dom";
import { getInitials } from "../utils/getInitials";

// Poora card clickable hai: click karne par /faculty/:id page khulta hai
function FacultyCard({ id, name, designation, department, image }) {
  const [imageFailed, setImageFailed] = useState(false);
  const initials = getInitials(name);

  return (
    <Link
      to={`/faculty/${id}`}
      className="faculty-card-link"
      aria-label={`View profile of ${name}`}
    >
      <article className="faculty-card">
        <div className="photo-wrap">
          {!imageFailed ? (
            <img
              className="faculty-photo"
              src={image}
              alt={`Portrait of ${name}`}
              loading="lazy"
              onError={() => setImageFailed(true)}
            />
          ) : (
            <div className="photo-fallback" aria-label={`Photo unavailable for ${name}`}>
              {initials}
            </div>
          )}
        </div>

        <div className="card-content">
          <span className="department-tag">{department}</span>
          <h2>{name}</h2>
          <p className="designation">{designation}</p>
          <div className="card-bottom">
            <span className="status-dot" />
            <span>STMU Faculty</span>
            <span className="view-profile">View Profile →</span>
          </div>
        </div>
      </article>
    </Link>
  );
}

export default FacultyCard;
