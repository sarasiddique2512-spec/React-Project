import React, { useMemo, useState } from "react";
import FacultyCard from "../components/FacultyCard";
import { facultyMembers } from "../data/faculty";

function Home() {
  const [searchText, setSearchText] = useState("");

  const filteredFaculty = useMemo(() => {
    const search = searchText.toLowerCase().trim();

    return facultyMembers.filter((teacher) =>
      `${teacher.name} ${teacher.designation} ${teacher.department}`
        .toLowerCase()
        .includes(search)
    );
  }, [searchText]);

  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <span className="eyebrow">FACULTY OF COMPUTING</span>
          <h1>Meet Our <span>Faculty</span></h1>
          <p>
            Get to know the teachers and academic team of the
            Department of Computer Science.
          </p>
          <div className="hero-meta">
            <span>📍 Islamabad, Pakistan</span>
            <span>🎓 Department of Computer Science</span>
          </div>
        </div>
        <div className="hero-decoration" aria-hidden="true">
          <div className="deco-circle circle-one" />
          <div className="deco-circle circle-two" />
          <div className="deco-card">CS</div>
        </div>
      </section>

      <section className="faculty-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow dark-eyebrow">OUR ACADEMIC TEAM</span>
            <h2>Computer Science Faculty</h2>
            <p>Click on any card to view the teacher's full profile.</p>
          </div>
          <div className="faculty-count">
            <strong>{filteredFaculty.length}</strong>
            <span>Faculty Members</span>
          </div>
        </div>

        <div className="search-row">
          <label className="search-box">
            <span aria-hidden="true">⌕</span>
            <input
              type="search"
              placeholder="Search by teacher name or designation..."
              value={searchText}
              onChange={(event) => setSearchText(event.target.value)}
              aria-label="Search faculty"
            />
          </label>
          {searchText && (
            <button className="clear-button" onClick={() => setSearchText("")}>
              Clear
            </button>
          )}
        </div>

        {filteredFaculty.length > 0 ? (
          <div className="faculty-grid">
            {filteredFaculty.map((teacher) => (
              <FacultyCard
                key={teacher.id}
                id={teacher.id}
                name={teacher.name}
                designation={teacher.designation}
                department={teacher.department}
                image={teacher.image}
              />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <span>🔎</span>
            <h3>No faculty member found</h3>
            <p>Try searching with another name or designation.</p>
          </div>
        )}
      </section>
    </>
  );
}

export default Home;
