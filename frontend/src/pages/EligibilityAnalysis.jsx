
import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  LayoutDashboard,
  UserRound,
  Search,
  Sparkles,
  Award,
  CircleCheck,
  Settings,
  LogOut,
  Bell,
  ChevronDown,
  ArrowLeft,
  CheckCircle2,
  XCircle,
  Clock3,
  FileText,
  ExternalLink,
} from "lucide-react";

import "./EligibilityAnalysis.css";

const NSP_URL = "https://scholarships.gov.in/All-Scholarships";

/* DEMO STUDENT PROFILE */
const studentProfile = {
  academicScore: 78.4,
  annualFamilyIncome: 300000,
  courseLevel: "PG",
  courseName: "MCA",
  domicile: null,
  category: "OBC",
};

/* SCHOLARSHIP DATA */
const scholarships = [
  {
    id: 1,
    initial: "M",
    name: "Central Sector Scholarship",
    provider: "Ministry of Education, Government of India",
    amount: "₹20,000 / year",
    deadline: "31 Dec 2025",
    color: "#3674c8",
    criteria: [
      {
        name: "Academic Score",
        expected: "60% or above",
        field: "academicScore",
        operator: "min",
        value: 60,
        explanation: "Your score is compared with the minimum academic requirement.",
        passedExplanation: "Your score meets the required academic percentage.",
        failedExplanation: "Your academic score is below the required percentage.",
      },
      {
        name: "Family Income",
        expected: "Below ₹2,50,000",
        field: "annualFamilyIncome",
        operator: "max",
        value: 250000,
        explanation: "Compared with the annual family income saved in your profile.",
        passedExplanation: "Your annual family income is within the stated limit.",
        failedExplanation: "Annual family income is above the stated limit.",
      },
      {
        name: "Course Level",
        expected: "UG or PG degree",
        field: "courseLevel",
        operator: "oneOf",
        value: ["UG", "PG"],
        explanation: "Your postgraduate course is included.",
        passedExplanation: "Your course level is included in the requirement.",
        failedExplanation: "Your course level does not match the requirement.",
      },
      {
        name: "Domicile",
        expected: "Maharashtra",
        field: "domicile",
        operator: "equals",
        value: "Maharashtra",
        explanation: "Add your domicile state to complete this check.",
        passedExplanation: "Your domicile matches the required state.",
        failedExplanation: "Your domicile does not match the required state.",
      },
    ],
    documents: [
      {
        name: "Aadhaar card",
        description: "Government-issued identity proof.",
        mandatory: true,
      },
      {
        name: "Latest academic marksheet",
        description: "Most recent qualifying examination marksheet.",
        mandatory: true,
      },
      {
        name: "Income certificate",
        description: "Current financial year certificate issued by the competent authority.",
        mandatory: true,
      },
      {
        name: "Bank account details",
        description: "Passbook page showing account holder, account number, and IFSC.",
        mandatory: false,
      },
    ],
  },
  {
    id: 2,
    initial: "H",
    name: "HDFC Bank Parivartan ECSS",
    provider: "HDFC Bank",
    amount: "Up to ₹75,000",
    deadline: "15 Jan 2026",
    color: "#299b91",
    criteria: [
      {
        name: "Academic Score",
        expected: "55% or above",
        field: "academicScore",
        operator: "min",
        value: 55,
        explanation: "Your academic percentage is checked against the minimum requirement.",
      },
      {
        name: "Family Income",
        expected: "Below ₹2,50,000",
        field: "annualFamilyIncome",
        operator: "max",
        value: 250000,
        explanation: "Your annual family income is compared with the scholarship limit.",
      },
      {
        name: "Course Level",
        expected: "UG or PG",
        field: "courseLevel",
        operator: "oneOf",
        value: ["UG", "PG"],
        explanation: "Your current course level is checked.",
      },
      {
        name: "Student Category",
        expected: "All eligible categories",
        field: "category",
        operator: "exists",
        value: true,
        explanation: "Your category information is checked against the scholarship requirements.",
      },
    ],
    documents: [
      {
        name: "Aadhaar card",
        description: "Identity proof of the applicant.",
        mandatory: true,
      },
      {
        name: "Previous academic marksheet",
        description: "Latest qualifying examination marksheet.",
        mandatory: true,
      },
      {
        name: "Income proof",
        description: "Proof of annual family income.",
        mandatory: true,
      },
      {
        name: "Bank passbook",
        description: "Bank account details for scholarship payment.",
        mandatory: true,
      },
    ],
  },
  {
    id: 3,
    initial: "G",
    name: "Post Matric Scholarship",
    provider: "Government of Maharashtra",
    amount: "Up to ₹50,000",
    deadline: "20 Dec 2025",
    color: "#7956b7",
    criteria: [
      {
        name: "Academic Score",
        expected: "50% or above",
        field: "academicScore",
        operator: "min",
        value: 50,
        explanation: "Your academic percentage is checked.",
      },
      {
        name: "Family Income",
        expected: "Below ₹2,50,000",
        field: "annualFamilyIncome",
        operator: "max",
        value: 250000,
        explanation: "Your family income is checked against the scheme limit.",
      },
      {
        name: "Course Level",
        expected: "UG or PG",
        field: "courseLevel",
        operator: "oneOf",
        value: ["UG", "PG"],
        explanation: "Your course level is compared with the requirement.",
      },
      {
        name: "Domicile",
        expected: "Maharashtra",
        field: "domicile",
        operator: "equals",
        value: "Maharashtra",
        explanation: "Your domicile state is required for this check.",
      },
      {
        name: "Student Category",
        expected: "OBC",
        field: "category",
        operator: "equals",
        value: "OBC",
        explanation: "Your category is compared with the scheme requirement.",
      },
    ],
    documents: [
      {
        name: "Aadhaar card",
        description: "Government-issued identity proof.",
        mandatory: true,
      },
      {
        name: "Caste certificate",
        description: "Certificate issued by the competent authority.",
        mandatory: true,
      },
      {
        name: "Income certificate",
        description: "Valid family income certificate.",
        mandatory: true,
      },
      {
        name: "Previous academic marksheet",
        description: "Latest qualifying examination marksheet.",
        mandatory: true,
      },
      {
        name: "Domicile certificate",
        description: "Proof of Maharashtra domicile.",
        mandatory: true,
      },
    ],
  },
];

/* FORMAT STUDENT VALUES */
function formatStudentValue(value, field) {
  if (value === null || value === undefined || value === "") {
    return "Missing";
  }

  if (field === "annualFamilyIncome") {
    return `₹${Number(value).toLocaleString("en-IN")}`;
  }

  if (field === "academicScore") {
    return `${value}%`;
  }

  if (field === "courseLevel" && value === "PG") {
    return "MCA (PG)";
  }

  return String(value);
}

/* COMPARE ONE CRITERION */
function evaluateCriterion(criterion) {
  const actualValue = studentProfile[criterion.field];

  if (
    actualValue === null ||
    actualValue === undefined ||
    actualValue === ""
  ) {
    return {
      ...criterion,
      actual: "Missing",
      status: "unknown",
      explanation:
        criterion.explanation ||
        "Required information is missing from your student profile.",
    };
  }

  let passed = false;

  switch (criterion.operator) {
    case "min":
      passed = Number(actualValue) >= Number(criterion.value);
      break;

    case "max":
      passed = Number(actualValue) <= Number(criterion.value);
      break;

    case "equals":
      passed =
        String(actualValue).toLowerCase() ===
        String(criterion.value).toLowerCase();
      break;

    case "oneOf":
      passed = criterion.value.includes(actualValue);
      break;

    case "exists":
      passed = Boolean(actualValue);
      break;

    default:
      return {
        ...criterion,
        actual: formatStudentValue(actualValue, criterion.field),
        status: "unknown",
        explanation: "This criterion needs manual verification.",
      };
  }

  return {
    ...criterion,
    actual: formatStudentValue(actualValue, criterion.field),
    status: passed ? "passed" : "failed",
    explanation: passed
      ? criterion.passedExplanation || "Your profile meets this criterion."
      : criterion.failedExplanation ||
        "Your profile does not meet this criterion.",
  };
}

/* CALCULATE SCHOLARSHIP MATCH */
function getScholarshipAnalysis(scholarship) {
  const results = scholarship.criteria.map(evaluateCriterion);

  const passed = results.filter((item) => item.status === "passed").length;
  const failed = results.filter((item) => item.status === "failed").length;
  const unknown = results.filter((item) => item.status === "unknown").length;

  const percentage =
    results.length > 0
      ? Math.round((passed / results.length) * 100)
      : 0;

  return {
    results,
    passed,
    failed,
    unknown,
    percentage,
    status:
      failed > 0
        ? "Requirements not fully met"
        : unknown > 0
        ? "Additional information required"
        : "All displayed criteria passed",
  };
}

function EligibilityAnalysis() {
  const [selectedScholarship, setSelectedScholarship] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [showNotifications, setShowNotifications] = useState(false);

  /*
    SORTING:
    Highest match percentage first.
    Lowest match percentage last.
  */
  const filteredScholarships = useMemo(() => {
    return scholarships
      .filter((scholarship) =>
        scholarship.name.toLowerCase().includes(searchTerm.toLowerCase())
      )
      .sort((a, b) => {
        const matchA = getScholarshipAnalysis(a).percentage;
        const matchB = getScholarshipAnalysis(b).percentage;

        return matchB - matchA;
      });
  }, [searchTerm]);

  const selectedAnalysis = selectedScholarship
    ? getScholarshipAnalysis(selectedScholarship)
    : null;

  return (
    <div className="eligibility-page">
      {/* SIDEBAR */}
      <aside className="eligibility-sidebar">
        <div className="sidebar-heading">STUDENT PORTAL</div>

        <nav className="eligibility-navigation">
          <Link to="/dashboard" className="eligibility-nav-link">
            <LayoutDashboard />
            <span>Dashboard</span>
          </Link>

          <Link to="/profile" className="eligibility-nav-link">
            <UserRound />
            <span>My Profile</span>
          </Link>

          <Link to="/explore" className="eligibility-nav-link">
            <Search />
            <span>Explore Scholarships</span>
          </Link>

          <Link to="/recommended" className="eligibility-nav-link">
            <Sparkles />
            <span>Recommended Scholarships</span>
          </Link>

          <Link to="/saved" className="eligibility-nav-link">
            <Award />
            <span>Saved Scholarships</span>
          </Link>

          <Link
            to="/eligibility-analysis"
            className="eligibility-nav-link active"
          >
            <CircleCheck />
            <span>Eligibility Analysis</span>
          </Link>

          <Link to="/settings" className="eligibility-nav-link">
            <Settings />
            <span>Settings</span>
          </Link>

          <Link to="/login" className="eligibility-nav-link">
            <LogOut />
            <span>Logout</span>
          </Link>
        </nav>
      </aside>

      {/* MAIN AREA */}
      <main className="eligibility-main">
        {/* TOPBAR */}
        <header className="eligibility-topbar">
          <div className="eligibility-search">
            <Search size={19} />
            <input
              type="text"
              placeholder="Search scholarships..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />
          </div>

          <div className="eligibility-topbar-right">
            <div className="notification-wrapper">
              <button
                className="notification-button"
                onClick={() => setShowNotifications(!showNotifications)}
                aria-label="Notifications"
              >
                <Bell size={22} />
                <span className="notification-dot"></span>
              </button>

              {showNotifications && (
                <div className="notification-dropdown">
                  <strong>Notifications</strong>
                  <p>You are viewing your scholarship information.</p>
                </div>
              )}
            </div>

            <div className="topbar-divider"></div>

            <div className="student-account">
              <div className="student-avatar">AS</div>
              <div className="student-details">
                <strong>Aarav Sharma</strong>
                <span>MCA Student</span>
              </div>
              <ChevronDown size={15} />
            </div>
          </div>
        </header>

        {/* SCHOLARSHIP LIST */}
        {!selectedScholarship && (
          <section className="eligibility-content">
            <div className="eligibility-page-heading">
              <span className="eligibility-eyebrow">
                ELIGIBILITY ANALYSIS
              </span>
              <h1>Eligible and recommended scholarships</h1>
              <p>
                Scholarships are arranged from the highest profile match to
                the lowest. Open a scholarship to review its criteria.
              </p>
            </div>

            <div className="eligibility-scholarship-list">
              {filteredScholarships.map((scholarship) => {
                const analysis = getScholarshipAnalysis(scholarship);

                return (
                  <article
                    className="eligibility-scholarship-card"
                    key={scholarship.id}
                  >
                    <div
                      className="scholarship-initial"
                      style={{ backgroundColor: scholarship.color }}
                    >
                      {scholarship.initial}
                    </div>

                    <div className="scholarship-information">
                      <span
                        className={`eligibility-status ${
                          analysis.failed > 0
                            ? "status-review"
                            : "status-eligible"
                        }`}
                      >
                        {analysis.failed > 0
                          ? "Review needed"
                          : analysis.unknown > 0
                          ? "Information needed"
                          : "Eligible"}
                      </span>

                      <h2>{scholarship.name}</h2>
                      <p className="scholarship-provider">
                        {scholarship.provider}
                      </p>
                      <p className="scholarship-meta">
                        {scholarship.amount} <span>·</span> Deadline{" "}
                        {scholarship.deadline}
                      </p>
                    </div>

                    <div className="eligibility-match">
                      <strong>{analysis.percentage}%</strong>
                      <span>match</span>
                    </div>

                    <button
                      className="view-analysis-button"
                      onClick={() => setSelectedScholarship(scholarship)}
                    >
                      View Eligibility Analysis
                    </button>
                  </article>
                );
              })}

              {filteredScholarships.length === 0 && (
                <div className="eligibility-empty">
                  No scholarships found.
                </div>
              )}
            </div>
          </section>
        )}

        {/* DETAILED ANALYSIS */}
        {selectedScholarship && selectedAnalysis && (
          <section className="eligibility-detail-content">
            <button
              className="back-to-analysis"
              onClick={() => setSelectedScholarship(null)}
            >
              <ArrowLeft size={16} />
              Back to eligibility analysis
            </button>

            {/* SCHOLARSHIP HEADER */}
            <div
              className="detail-scholarship-header"
              style={{ borderLeftColor: selectedScholarship.color }}
            >
              <div className="detail-scholarship-title">
                <span
                  className={`eligibility-status ${
                    selectedAnalysis.failed > 0
                      ? "status-review"
                      : "status-eligible"
                  }`}
                >
                  {selectedAnalysis.status}
                </span>

                <h1>{selectedScholarship.name}</h1>
                <p>{selectedScholarship.provider}</p>
              </div>

              <div className="detail-scholarship-facts">
                <div>
                  <span>Scholarship amount</span>
                  <strong>{selectedScholarship.amount}</strong>
                </div>

                <div>
                  <span>Application deadline</span>
                  <strong>{selectedScholarship.deadline}</strong>
                </div>
              </div>
            </div>

            {/* SUMMARY CARDS */}
            <div className="eligibility-summary-grid">
              <div className="eligibility-summary-card">
                <div className="summary-icon passed-icon">
                  <CheckCircle2 />
                </div>
                <div>
                  <span>Passed Criteria</span>
                  <strong>{selectedAnalysis.passed}</strong>
                </div>
              </div>

              <div className="eligibility-summary-card">
                <div className="summary-icon failed-icon">
                  <XCircle />
                </div>
                <div>
                  <span>Failed Criteria</span>
                  <strong>{selectedAnalysis.failed}</strong>
                </div>
              </div>

              <div className="eligibility-summary-card">
                <div className="summary-icon unknown-icon">
                  <Clock3 />
                </div>
                <div>
                  <span>Unknown / Missing</span>
                  <strong>{selectedAnalysis.unknown}</strong>
                </div>
              </div>
            </div>

            {/* COMPARISON TABLE */}
            <section className="detail-section-card">
              <h2>Detailed eligibility comparison</h2>
              <p className="detail-section-subtitle">
                Expected scholarship criteria compared with your profile
              </p>

              <div className="comparison-table-wrapper">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Eligibility Criteria</th>
                      <th>Expected Value</th>
                      <th>Actual Student Value</th>
                      <th>Comparison Result</th>
                      <th>Explanation</th>
                    </tr>
                  </thead>

                  <tbody>
                    {selectedAnalysis.results.map((criterion, index) => (
                      <tr key={index}>
                        <td className="criterion-title">{criterion.name}</td>
                        <td>{criterion.expected}</td>
                        <td>{criterion.actual}</td>

                        <td>
                          <span
                            className={`comparison-status ${criterion.status}`}
                          >
                            {criterion.status === "passed"
                              ? "PASSED"
                              : criterion.status === "failed"
                              ? "FAILED"
                              : "UNKNOWN"}
                          </span>
                        </td>

                        <td className="comparison-explanation">
                          {criterion.explanation}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* ELIGIBILITY EXPLANATION */}
            <section className="detail-section-card explanation-section">
              <h2>Eligibility explanation</h2>

              <div className="explanation-grid">
                <div className="explanation-box">
                  <strong>Criteria passed</strong>
                  <p>
                    {selectedAnalysis.passed > 0
                      ? selectedAnalysis.results
                          .filter((item) => item.status === "passed")
                          .map((item) => item.name)
                          .join(" and ") +
                        " meet the displayed requirements."
                      : "No criteria have been marked as passed."}
                  </p>
                </div>

                <div className="explanation-box">
                  <strong>Criteria failed</strong>
                  <p>
                    {selectedAnalysis.failed > 0
                      ? selectedAnalysis.results
                          .filter((item) => item.status === "failed")
                          .map((item) => item.name)
                          .join(" and ") +
                        " do not meet the displayed requirements."
                      : "No failed criteria found."}
                  </p>
                </div>

                <div className="explanation-box">
                  <strong>Additional information required</strong>
                  <p>
                    {selectedAnalysis.unknown > 0
                      ? "Add or update: " +
                        selectedAnalysis.results
                          .filter((item) => item.status === "unknown")
                          .map((item) => item.name)
                          .join(", ") +
                        " in your student profile."
                      : "No missing profile information for these criteria."}
                  </p>
                </div>

                <div className="explanation-box">
                  <strong>Overall explanation</strong>
                  <p>
                    This is profile guidance only; final eligibility is
                    determined by the official authority.
                  </p>
                </div>
              </div>

              {/* OFFICIAL NSP LINK */}
              <a
                href={NSP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="scholarship-details-button"
              >
                Scholarship Details
                <ExternalLink size={18} />
              </a>
            </section>

            {/* REQUIRED DOCUMENTS */}
            <section className="detail-section-card documents-section">
              <h2>Required documents</h2>
              <p className="detail-section-subtitle">
                Documents associated with this scholarship
              </p>

              <div className="required-documents-list">
                {selectedScholarship.documents.map((document, index) => (
                  <div className="required-document-row" key={index}>
                    <div className="document-icon">
                      <FileText size={22} />
                    </div>

                    <div className="document-information">
                      <strong>{document.name}</strong>
                      <p>{document.description}</p>
                    </div>

                    <span
                      className={`document-requirement ${
                        document.mandatory ? "mandatory" : "optional"
                      }`}
                    >
                      {document.mandatory ? "Mandatory" : "Optional"}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            <p className="eligibility-final-note">
              Important: This analysis is a preliminary comparison using the
              information available in your profile. It does not guarantee
              scholarship approval. Always verify the official scholarship
              notification and document requirements.
            </p>
          </section>
        )}
      </main>
    </div>
  );
}

export default EligibilityAnalysis;
