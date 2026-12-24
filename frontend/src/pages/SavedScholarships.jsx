
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  X,
  CalendarDays,
  Bookmark,
} from "lucide-react";

import "./SavedScholarships.css";

/* LOCAL STORAGE */

const SAVED_KEY = "scholarspot_saved_scholarships";

const getSavedScholarships = () => {
  try {
    return JSON.parse(localStorage.getItem(SAVED_KEY)) || [];
  } catch {
    return [];
  }
};

/* MAIN COMPONENT */

function SavedScholarships() {
  const [savedScholarships, setSavedScholarships] = useState(
    getSavedScholarships
  );

  const [selectedScholarship, setSelectedScholarship] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  /* AUTOMATIC UPDATE */

  useEffect(() => {
    const updateSavedScholarships = () => {
      setSavedScholarships(getSavedScholarships());
    };

    window.addEventListener(
      "scholarshipSavedUpdated",
      updateSavedScholarships
    );

    window.addEventListener("storage", updateSavedScholarships);

    return () => {
      window.removeEventListener(
        "scholarshipSavedUpdated",
        updateSavedScholarships
      );

      window.removeEventListener("storage", updateSavedScholarships);
    };
  }, []);

  /* REMOVE SCHOLARSHIP */

  const removeScholarship = (id) => {
    const updated = savedScholarships.filter(
      (item) => item.id !== id
    );

    localStorage.setItem(SAVED_KEY, JSON.stringify(updated));

    setSavedScholarships(updated);
    setSelectedScholarship(null);

    window.dispatchEvent(
      new Event("scholarshipSavedUpdated")
    );
  };

  /* SEARCH SAVED SCHOLARSHIPS */

  const filteredScholarships = savedScholarships.filter(
    (item) =>
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.provider.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="saved-page">
      <main className="saved-content">

        {/* PAGE HEADING */}

        <div className="saved-page-heading">
          <span className="saved-eyebrow">
            YOUR SHORTLIST
          </span>

          <h1>Saved scholarships</h1>

          <p>
            Track saved opportunities and their associated
            7-day and 2-day reminders.
          </p>
        </div>

        {/* SEARCH */}

        <div className="saved-search">
          <input
            type="text"
            placeholder="Search saved scholarships..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            aria-label="Search saved scholarships"
          />
        </div>

        {/* SAVED SCHOLARSHIP CARDS */}

        <div className="saved-card-list">
          {filteredScholarships.length > 0 ? (
            filteredScholarships.map((scholarship) => (
              <div
                className="saved-scholarship-card"
                key={scholarship.id}
              >

                {/* CARD HEADER */}

                <div className="saved-card-header">
                  <div
                    className="saved-scholarship-logo"
                    style={{
                      backgroundColor:
                        scholarship.color === "green" ? "#269b91" :
                        scholarship.color === "purple" ? "#8871c5" :
                        scholarship.color === "orange" ? "#df9852" :
                        scholarship.color === "slate" ? "#718096" :
                        scholarship.color === "blue" ? "#4c81b8" :
                        scholarship.color || "#269b91"
                    }}
                  >
                    {scholarship.initial}
                  </div>

                  <div className="saved-scholarship-info">
                    <span className="saved-status">
                      {scholarship.status}
                    </span>

                    <h3>{scholarship.name}</h3>

                    <p>{scholarship.provider}</p>
                  </div>

                  <strong className="saved-amount">
                    {scholarship.amount}
                  </strong>
                </div>

                {/* DEADLINE INFORMATION */}

                <div className="saved-date-section">
                  <div className="saved-date-item">
                    <span>Application deadline</span>
                    <strong>{scholarship.deadline}</strong>
                  </div>

                  <div className="saved-date-item">
                    <span>Saved date</span>
                    <strong>
                      {scholarship.savedDate || "Not available"}
                    </strong>
                  </div>
                </div>

                {/* REMINDER INFORMATION */}

                <div className="saved-reminder-box">
                  <h4>Reminder information</h4>

                  <div className="saved-reminder-row">
                    <span>7 Days Before Deadline</span>
                    <span className="reminder-status scheduled">
                      {scholarship.reminder7 || "Scheduled"}
                    </span>
                  </div>

                  <div className="saved-reminder-row">
                    <span>2 Days Before Deadline</span>
                    <span className="reminder-status pending">
                      {scholarship.reminder2 || "Pending"}
                    </span>
                  </div>
                </div>

                {/* ACTION BUTTONS */}

                <div className="saved-card-actions">
                  <button
                    className="saved-view-button"
                    onClick={() => setSelectedScholarship(scholarship)}
                  >
                    View details
                  </button>

                  <button
                    className="saved-remove-button"
                    onClick={() => removeScholarship(scholarship.id)}
                  >
                    Remove from saved
                  </button>
                </div>
              </div>
            ))
          ) : (

            /* EMPTY STATE */

            <div className="saved-empty-state">
              <Bookmark size={42} />

              <h3>
                {searchTerm
                  ? "No matching scholarships found"
                  : "No saved scholarships yet"}
              </h3>

              <p>
                {searchTerm
                  ? "Try another scholarship name or provider."
                  : "Explore scholarships and save opportunities you are interested in."}
              </p>

              <Link to="/explore">
                Explore Scholarships
              </Link>
            </div>
          )}
        </div>
      </main>

      {/* VIEW DETAILS MODAL */}

      {selectedScholarship && (
        <div
          className="saved-modal-overlay"
          onClick={() => setSelectedScholarship(null)}
        >
          <div
            className="saved-details-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="saved-modal-close"
              onClick={() => setSelectedScholarship(null)}
              aria-label="Close"
            >
              <X size={21} />
            </button>

            <span className="saved-eyebrow">
              SCHOLARSHIP DETAILS
            </span>

            <h2>{selectedScholarship.name}</h2>

            <p className="saved-modal-provider">
              {selectedScholarship.provider}
            </p>

            <div className="saved-modal-amount">
              {selectedScholarship.amount}
            </div>

            <p>{selectedScholarship.description}</p>

            <div className="saved-modal-info">
              <div>
                <CalendarDays size={18} />

                <span>Application deadline</span>

                <strong>
                  {selectedScholarship.deadline}
                </strong>
              </div>
            </div>

            <button
              className="saved-view-button modal-done"
              onClick={() => setSelectedScholarship(null)}
            >
              Close details
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default SavedScholarships;
