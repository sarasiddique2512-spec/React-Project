import React, { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { facultyMembers } from "../data/faculty";
import { getInitials } from "../utils/getInitials";

function FacultyDetail() {
  // URL se id nikalta hai: /faculty/3 -> id = "3"
  const { id } = useParams();
  const [imageFailed, setImageFailed] = useState(false);

  const index = facultyMembers.findIndex((t) => String(t.id) === id);
  const teacher = facultyMembers[index];

  if (!teacher) {
    return (
      <section className="detail-section">
        <div className="empty-state">
          <span>🔎</span>
          <h3>Teacher not found</h3>
          <p>Yeh profile maujood nahi hai.</p>
          <Link className="back-link" to="/">← Back to Faculty</Link>
        </div>
      </section>
    );
  }

  const prev = facultyMembers[index - 1];
  const next = facultyMembers[index + 1];

  // Sirf wohi optional fields dikhengi jo data/faculty.js me bhari hon
  const infoRows = [
    ["Email", teacher.email && <a href={`mailto:${teacher.email}`}>{teacher.email}</a>],
    ["Qualification", teacher.qualification],
    ["Office", teacher.office],
  ].filter(([, value]) => Boolean(value));

  return (
    <section className="detail-section">
      <Link className="back-link" to="/">← Back to Faculty</Link>

      <div className="detail-card">
        <div className="detail-photo">
          {!imageFailed ? (
            <img
              src={teacher.image}
              alt={`Portrait of ${teacher.name}`}
              onError={() => setImageFailed(true)}
            />
          ) : (
            <div className="photo-fallback">{getInitials(teacher.name)}</div>
          )}
        </div>

        <div className="detail-info">
          <span className="department-tag">{teacher.department}</span>
          <h1>{teacher.name}</h1>
          <p className="detail-designation">{teacher.designation}</p>

          <dl className="detail-list">
            <div>
              <dt>University</dt>
              <dd>Shifa Tameer-e-Millat University (STMU)</dd>
            </div>
            <div>
              <dt>Faculty</dt>
              <dd>Faculty of Computing</dd>
            </div>
            <div>
              <dt>Department</dt>
              <dd>{teacher.department}</dd>
            </div>
            <div>
              <dt>Location</dt>
              <dd>Islamabad, Pakistan</dd>
            </div>
            {infoRows.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>

          {teacher.bio && <p className="detail-bio">{teacher.bio}</p>}

          {teacher.researchAreas?.length > 0 && (
            <div className="chip-group">
              <h3>Research Areas</h3>
              <div className="chips">
                {teacher.researchAreas.map((area) => (
                  <span key={area} className="chip">{area}</span>
                ))}
              </div>
            </div>
          )}

          {teacher.courses?.length > 0 && (
            <div className="chip-group">
              <h3>Courses</h3>
              <div className="chips">
                {teacher.courses.map((course) => (
                  <span key={course} className="chip">{course}</span>
                ))}
              </div>
            </div>
          )}

          <a
            className="official-button"
            href="https://stmu.edu.pk/computing-faculty-profiles/"
            target="_blank"
            rel="noreferrer"
          >
            View on Official Directory ↗
          </a>
        </div>
      </div>

      <nav className="detail-nav" aria-label="Faculty navigation">
        {prev ? (
          <Link to={`/faculty/${prev.id}`}>← {prev.name}</Link>
        ) : <span />}
        {next ? (
          <Link to={`/faculty/${next.id}`}>{next.name} →</Link>
        ) : <span />}
      </nav>
    </section>
  );
}

export default FacultyDetail;
