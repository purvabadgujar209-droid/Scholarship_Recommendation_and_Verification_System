
import React from "react";
import "./RecommendedScholarships.css";

const scholarships = [
  {
    id: 1,
    initial: "M",
    name: "Central Sector Scholarship",
    organization: "Ministry of Education, Government of India",
    amount: "₹20,000 / year",
    deadline: "31 Dec 2025",
    percentage: 100,
    status: "Fully Matched",
    statusType: "fully",
    color: "blue",
  },
  {
    id: 2,
    initial: "H",
    name: "HDFC Bank Parivartan ECSS",
    organization: "HDFC Bank",
    amount: "Up to ₹75,000",
    deadline: "15 Jan 2026",
    percentage: 86,
    status: "Partially Matched",
    statusType: "partial",
    color: "teal",
  },
  {
    id: 3,
    initial: "G",
    name: "Post Matric Scholarship",
    organization: "Government of Maharashtra",
    amount: "Up to ₹50,000",
    deadline: "20 Dec 2025",
    percentage: 78,
    status: "Potential Match",
    statusType: "potential",
    color: "purple",
  },
  {
    id: 4,
    initial: "A",
    name: "AICTE Pragati Scholarship",
    organization: "All India Council for Technical Education",
    amount: "₹50,000 / year",
    deadline: "28 Feb 2026",
    percentage: 68,
    status: "Potential Match",
    statusType: "potential",
    color: "orange",
  },
];

/* MATCH CIRCLE */

function MatchCircle({ percentage }) {
  return (
    <div
      className="match-circle"
      style={{ "--match-value": `${percentage * 3.6}deg` }}
    >
      <div className="match-circle-inner">
        <strong>{percentage}%</strong>
        <span>match</span>
      </div>
    </div>
  );
}

/* SCHOLARSHIP CARD */

function ScholarshipCard({ scholarship }) {
  return (
    <article className="recommended-card">
      <div className="scholarship-rank">
        <strong>#{scholarship.id}</strong>
        <span>RANK</span>
      </div>

      <div className={`scholarship-initial ${scholarship.color}`}>
        {scholarship.initial}
      </div>

      <div className="recommended-details">
        <span className={`match-status ${scholarship.statusType}`}>
          {scholarship.status}
        </span>

        <h2>{scholarship.name}</h2>

        <p className="scholarship-organization">
          {scholarship.organization}
        </p>

        <div className="scholarship-meta">
          <div>
            <strong>{scholarship.amount}</strong>
            <span>Scholarship amount</span>
          </div>

          <div>
            <strong>{scholarship.deadline}</strong>
            <span>Application deadline</span>
          </div>
        </div>
      </div>

      <MatchCircle percentage={scholarship.percentage} />
    </article>
  );
}

/* MAIN PAGE */

export default function RecommendedScholarships() {
  return (
    <div className="recommended-page">
      <main className="recommended-content">

        <div className="recommended-heading">
          <span className="eyebrow">PERSONALIZED FOR YOU</span>

          <h1>Recommended scholarships</h1>

          <p>
            Match percentages indicate profile alignment, not a guarantee
            of scholarship approval.
          </p>
        </div>

        <section className="recommended-list">
          {scholarships.map((scholarship) => (
            <ScholarshipCard
              key={scholarship.id}
              scholarship={scholarship}
            />
          ))}
        </section>

      </main>
    </div>
  );
}
