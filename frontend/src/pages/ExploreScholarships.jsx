
import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Search,
  CalendarDays,
  Bookmark,
  SlidersHorizontal,
  ChevronDown,
} from "lucide-react";

import "./ExploreScholarships.css";

/* SHARED LOCAL STORAGE */

const SAVED_KEY = "scholarspot_saved_scholarships";

const getSavedScholarships = () => {
  try {
    return JSON.parse(localStorage.getItem(SAVED_KEY)) || [];
  } catch {
    return [];
  }
};

/* SAMPLE SCHOLARSHIP DATA */

const initialScholarships = [
  {
    id: 1,
    initial: "M",
    category: "General",
    name: "Central Sector Scholarship",
    provider: "Ministry of Education, Government of India",
    amount: "₹20,000 / year",
    course: "Undergraduate",
    deadline: "31 Dec 2025",
    status: "Active",
    income: 800000,
    color: "blue",
    description:
      "Financial assistance for eligible students pursuing higher education. Please verify the current eligibility criteria on the official portal.",
  },
  {
    id: 2,
    initial: "H",
    category: "EWS",
    name: "HDFC Bank Parivartan ECSS",
    provider: "HDFC Bank",
    amount: "Up to ₹75,000",
    course: "All courses",
    deadline: "15 Jan 2026",
    status: "Active",
    income: 2500000,
    color: "green",
    description:
      "An educational support programme for students who meet the applicable eligibility conditions.",
  },
  {
    id: 3,
    initial: "G",
    category: "OBC",
    name: "Post Matric Scholarship",
    provider: "Government of Maharashtra",
    amount: "Up to ₹50,000",
    course: "Postgraduate",
    deadline: "20 Dec 2025",
    status: "Closing Soon",
    income: 250000,
    color: "purple",
    description:
      "A post-matric scholarship opportunity for eligible students studying in Maharashtra.",
  },
  {
    id: 4,
    initial: "A",
    category: "Women",
    name: "AICTE Pragati Scholarship",
    provider: "All India Council for Technical Education",
    amount: "₹50,000 / year",
    course: "Technical degree",
    deadline: "28 Feb 2026",
    status: "Active",
    income: 800000,
    color: "orange",
    description:
      "A scholarship programme supporting eligible girl students pursuing technical education.",
  },
  {
    id: 5,
    initial: "S",
    category: "General",
    name: "Sitaram Jindal Foundation Scholarship",
    provider: "Sitaram Jindal Foundation",
    amount: "Up to ₹3,200 / month",
    course: "All courses",
    deadline: "31 Mar 2026",
    status: "Closed",
    income: 400000,
    color: "slate",
    description:
      "Financial assistance for students who satisfy the foundation's eligibility conditions.",
  },
];

function ExploreScholarships() {
  const navigate = useNavigate();

  const [scholarships] = useState(initialScholarships);

  // Search
  const [searchTerm, setSearchTerm] = useState("");

  // Filters
  const [category, setCategory] = useState("All categories");
  const [incomeLimit, setIncomeLimit] = useState("Any income limit");
  const [status, setStatus] = useState("All statuses");

  // Saved scholarships
  const [savedScholarships, setSavedScholarships] =
    useState(getSavedScholarships);

  /* SEARCH AND FILTER LOGIC */

  const filteredScholarships = useMemo(() => {
    return scholarships.filter((item) => {
      const search = searchTerm.toLowerCase().trim();

      const matchesSearch =
        item.name.toLowerCase().includes(search) ||
        item.provider.toLowerCase().includes(search) ||
        item.category.toLowerCase().includes(search);

      const matchesCategory =
        category === "All categories" ||
        item.category === category;

      const matchesIncome =
        incomeLimit === "Any income limit" ||
        item.income <= Number(incomeLimit);

      const matchesStatus =
        status === "All statuses" ||
        item.status === status;

      return (
        matchesSearch &&
        matchesCategory &&
        matchesIncome &&
        matchesStatus
      );
    });
  }, [scholarships, searchTerm, category, incomeLimit, status]);

  /* SAVE / REMOVE SCHOLARSHIP */

  const toggleSave = (id) => {
    const alreadySaved = savedScholarships.some(
      (item) => item.id === id
    );

    let updated;

    if (alreadySaved) {
      updated = savedScholarships.filter(
        (item) => item.id !== id
      );
    } else {
      const scholarship = scholarships.find(
        (item) => item.id === id
      );

      if (!scholarship) return;

      updated = [
        ...savedScholarships,
        {
          ...scholarship,
          savedDate: new Date().toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          }),
          reminder7: "Scheduled",
          reminder2: "Pending",
        },
      ];
    }

    localStorage.setItem(SAVED_KEY, JSON.stringify(updated));

    setSavedScholarships(updated);

    window.dispatchEvent(
      new Event("scholarshipSavedUpdated")
    );
  };

  /* CLEAR FILTERS */

  const clearFilters = () => {
    setSearchTerm("");
    setCategory("All categories");
    setIncomeLimit("Any income limit");
    setStatus("All statuses");
  };

  /* VIEW SCHOLARSHIP DETAILS */

  const handleViewDetails = (scholarship) => {
    navigate(`/scholarship/${scholarship.id}`);
  };

  return (
    <div className="explore-page">
      <div className="explore-content">

        {/* PAGE HEADING */}

        <section className="explore-heading">
          <span>DISCOVER OPPORTUNITIES</span>

          <h1>Explore scholarships</h1>

          <p>
            Discover financial support opportunities
            that match your academic journey.
          </p>
        </section>

        {/* SCHOLARSHIP SEARCH */}

        <section className="scholarship-search-section">
          <div className="scholarship-search-box">
            <Search size={21} />

            <input
              type="text"
              placeholder="Search by scholarship or provider..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />

            <button
              className="search-submit"
              onClick={() => {
                document
                  .querySelector(".scholarship-grid")
                  ?.scrollIntoView({
                    behavior: "smooth",
                    block: "start",
                  });
              }}
            >
              Search
            </button>
          </div>
        </section>

        {/* FILTERS */}

        <section className="scholarship-filters">

          <div className="filter-select">
            <SlidersHorizontal size={15} />

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="All categories">All categories</option>
              <option value="General">General</option>
              <option value="EWS">EWS</option>
              <option value="OBC">OBC</option>
              <option value="Women">Women</option>
            </select>

            <ChevronDown size={15} />
          </div>

          <div className="filter-select">
            <select
              value={incomeLimit}
              onChange={(e) => setIncomeLimit(e.target.value)}
            >
              <option value="Any income limit">Any income limit</option>
              <option value="250000">Up to ₹2.5 lakh</option>
              <option value="400000">Up to ₹4 lakh</option>
              <option value="800000">Up to ₹8 lakh</option>
              <option value="2500000">Up to ₹25 lakh</option>
            </select>

            <ChevronDown size={15} />
          </div>

          <div className="filter-select">
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="All statuses">All statuses</option>
              <option value="Active">Active</option>
              <option value="Closing Soon">Closing Soon</option>
              <option value="Closed">Closed</option>
            </select>

            <ChevronDown size={15} />
          </div>

          <button
            className="clear-filter-btn"
            onClick={clearFilters}
          >
            Clear filters
          </button>

        </section>

        {/* RESULTS HEADER */}

        <div className="results-heading">
          <p>
            <strong>{filteredScholarships.length} scholarships</strong>{" "}
            found
          </p>

          <span>
            Explore available scholarship opportunities.
          </span>
        </div>

        {/* SCHOLARSHIP CARDS */}

        <section className="scholarship-grid">

          {filteredScholarships.map((item) => {
            const isSaved = savedScholarships.some(
              (saved) => saved.id === item.id
            );

            return (
              <article className="scholarship-card" key={item.id}>

                <div className="scholarship-card-top">

                  <div className={`scholarship-initial ${item.color}`}>
                    {item.initial}
                  </div>

                  <span
                    className={`status-badge ${
                      item.status === "Active"
                        ? "status-active"
                        : item.status === "Closing Soon"
                        ? "status-closing"
                        : "status-closed"
                    }`}
                  >
                    {item.status}
                  </span>

                </div>

                <div className="scholarship-card-info">

                  <span className="scholarship-category">
                    {item.category}
                  </span>

                  <h2>{item.name}</h2>

                  <p className="scholarship-provider">
                    {item.provider}
                  </p>

                </div>

                <div className="scholarship-details-row">

                  <div>
                    <span>Scholarship amount</span>
                    <strong>{item.amount}</strong>
                  </div>

                  <div>
                    <span>Eligible course</span>
                    <strong>{item.course}</strong>
                  </div>

                </div>

                <div className="scholarship-deadline">
                  <CalendarDays size={19} />

                  <span>
                    Apply by <strong>{item.deadline}</strong>
                  </span>
                </div>

                {/* CARD ACTIONS */}

                <div className="scholarship-card-actions">

                  <button
                    className="view-details-btn"
                    onClick={() => handleViewDetails(item)}
                  >
                    View details
                  </button>

                  <button
                    className={`save-scholarship-btn ${
                      isSaved ? "saved" : ""
                    }`}
                    onClick={() => toggleSave(item.id)}
                  >
                    <Bookmark size={15} />

                    {isSaved
                      ? "Saved · Remove"
                      : "Save scholarship"}
                  </button>

                </div>

              </article>
            );
          })}

        </section>

        {/* EMPTY RESULTS */}

        {filteredScholarships.length === 0 && (
          <div className="empty-scholarships">
            <Search size={35} />

            <h3>No scholarships found</h3>

            <p>
              Try changing your search or clearing the filters.
            </p>

            <button onClick={clearFilters}>
              Clear all filters
            </button>
          </div>
        )}

        {/* FOOTER */}

        <footer className="explore-footer">
          © 2026 ScholarSpot. Discover Opportunities.
          Secure Your Future.
        </footer>

      </div>
    </div>
  );
}

export default ExploreScholarships;
