
import { useEffect, useState } from "react";
import { RefreshCw, ShieldCheck } from "lucide-react";

import api from "../api/axios";
import "./RecommendedScholarships.css";

// Handle API array responses.
function getArray(value) {
  if (Array.isArray(value)) return value;

  if (value && typeof value === "object") {
    if (Array.isArray(value.recommendations)) {
      return value.recommendations;
    }

    if (Array.isArray(value.results)) {
      return value.results;
    }
  }

  return [];
}

// Eligibility status.
function getEligibilityStatus(status) {
  switch (String(status || "").toLowerCase()) {
    case "eligible":
      return {
        label: "Eligible",
        className: "fully",
      };

    case "not_eligible":
      return {
        label: "Not eligible",
        className: "potential",
      };

    case "needs_review":
      return {
        label: "Needs review",
        className: "partial",
      };

    default:
      return {
        label: "Status unavailable",
        className: "potential",
      };
  }
}

// Verification status.
function getVerificationStatus(status) {
  switch (String(status || "").toLowerCase()) {
    case "verified":
      return {
        label: "Verified",
        className: "verified",
      };

    case "pending":
      return {
        label: "Pending verification",
        className: "pending",
      };

    case "rejected":
      return {
        label: "Rejected",
        className: "rejected",
      };

    default:
      return {
        label: "Status unavailable",
        className: "unknown",
      };
  }
}

// Format date.
function formatDate(value) {
  if (!value) return "Not available";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return String(value);
  }

  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

// Format scholarship amount.
function formatAmount(value) {
  if (
    value === null ||
    value === undefined ||
    value === ""
  ) {
    return "Not available";
  }

  if (typeof value === "number") {
    return `₹${value.toLocaleString("en-IN")}`;
  }

  return String(value);
}

// Initial letter.
function getInitial(name) {
  return name
    ? String(name).charAt(0).toUpperCase()
    : "S";
}

// Match percentage circle.
function MatchCircle({ percentage }) {
  const score = Number(percentage);

  const validScore = Number.isFinite(score)
    ? Math.min(100, Math.max(0, score))
    : null;

  return (
    <div
      className="match-circle"
      style={{
        "--match-value": `${
          (validScore || 0) * 3.6
        }deg`,
      }}
    >
      <div className="match-circle-inner">
        <strong>
          {validScore === null
            ? "--"
            : `${validScore}%`}
        </strong>

        <span>match</span>
      </div>
    </div>
  );
}

// Scholarship card.
function ScholarshipCard({ scholarship, index }) {
  const name =
    scholarship.scholarship_name ||
    scholarship.name ||
    "Scholarship";

  const organization =
    scholarship.provider_name ||
    scholarship.provider ||
    "Provider not available";

  const eligibility = getEligibilityStatus(
    scholarship.eligibility_status
  );

  const verification = getVerificationStatus(
    scholarship.verification_status
  );

  const colors = [
    "blue",
    "teal",
    "purple",
    "orange",
  ];

  const rank =
    scholarship.ranking ??
    scholarship.rank ??
    index + 1;

  return (
    <article className="recommended-card">

      {/* Rank */}
      <div className="scholarship-rank">
        <strong>#{rank}</strong>
        <span>RANK</span>
      </div>

      {/* Scholarship initial */}
      <div
        className={`scholarship-initial ${
          colors[index % colors.length]
        }`}
      >
        {getInitial(name)}
      </div>

      {/* Scholarship details */}
      <div className="recommended-details">

        <span
          className={`match-status ${eligibility.className}`}
        >
          {eligibility.label}
        </span>

        <h2>{name}</h2>

        <p className="scholarship-organization">
          {organization}
        </p>

        {/* Verification status */}
        <div className={`recommend-verification ${verification.className}`}>
          <ShieldCheck size={15} />
          <span>
            {verification.label}
          </span>
        </div>

        {/* Scholarship information */}
        <div className="scholarship-meta">

          <div>
            <strong>
              {formatAmount(scholarship.amount)}
            </strong>

            <span>Scholarship amount</span>
          </div>

          <div>
            <strong>
              {formatDate(scholarship.deadline)}
            </strong>

            <span>Application deadline</span>
          </div>

        </div>
      </div>

      {/* Match score */}
      <MatchCircle
        percentage={scholarship.match_score}
      />

    </article>
  );
}

// Main page.
export default function RecommendedScholarships() {
  const [scholarships, setScholarships] = useState([]);
  const [totalRecommendations, setTotalRecommendations] =
    useState(0);

  const [needsReview, setNeedsReview] = useState(0);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);

  // Fetch recommendations.
  useEffect(() => {
    let active = true;

    const fetchRecommendations = async () => {
      setLoading(true);
      setError("");

      try {
        const response = await api.get(
          "recommendations/"
        );

        const responseData = response.data || {};

        const recommendationList = getArray(
          responseData
        );

        if (!active) return;

        setScholarships(recommendationList);

        setTotalRecommendations(
          responseData.total_recommendations ??
          recommendationList.length
        );

        setNeedsReview(
          responseData.needs_review ?? 0
        );

      } catch (err) {
        if (!active) return;

        setError(
          err.response?.data?.detail ||
          err.response?.data?.message ||
          "Unable to load recommended scholarships."
        );

      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchRecommendations();

    return () => {
      active = false;
    };
  }, [refreshKey]);

  return (
    <div className="recommended-page">
      <main className="recommended-content">

        {/* Heading */}
        <div className="recommended-heading">
          <span className="eyebrow">
            PERSONALIZED FOR YOU
          </span>

          <h1>Recommended scholarships</h1>

          <p>
            Match percentages indicate profile alignment,
            not a guarantee of scholarship approval.
          </p>
        </div>

        {/* Summary */}
        {!loading && !error && (
          <div className="recommendation-summary">
            <p>
              <strong>{totalRecommendations}</strong>
              {" "}recommendations found
            </p>

            {needsReview > 0 && (
              <p>
                <strong>{needsReview}</strong>
                {" "}require further eligibility review
              </p>
            )}
          </div>
        )}

        {/* Loading */}
        {loading && (
          <p>Loading your recommendations...</p>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="no-results">
            <p>{error}</p>

            <button
              type="button"
              onClick={() =>
                setRefreshKey((key) => key + 1)
              }
            >
              <RefreshCw size={16} />
              Try again
            </button>
          </div>
        )}

        {/* Recommendations */}
        {!loading && !error && (
          <section className="recommended-list">

            {scholarships.length > 0 ? (
              scholarships.map((scholarship, index) => (
                <ScholarshipCard
                  key={
                    scholarship.scholarship_id ||
                    scholarship.id ||
                    index
                  }
                  scholarship={scholarship}
                  index={index}
                />
              ))
            ) : (
              <p className="no-results">
                No recommendations available yet.
              </p>
            )}

          </section>
        )}

      </main>
    </div>
  );
}
