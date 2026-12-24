
import { useParams, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ExternalLink,
  FileText
} from "lucide-react";

import "./ScholarshipDetails.css";

const scholarships = {
  "1": {
    id: 1,
    name: "Central Sector Scholarship",
    provider: "Ministry of Education, Government of India",
    amount: "₹20,000 / year",
    status: "Active",
    description:
      "Financial assistance for eligible students pursuing higher education.",
    category: "General",
    course: "Undergraduate and postgraduate courses",
    academicRequirement: "As per official guidelines",
    incomeLimit: "As per official guidelines",
    deadline: "31 December 2026",
    officialWebsite: "https://scholarships.gov.in/",
    documents: [
      {
        name: "Aadhaar card",
        description: "Government-issued identity proof.",
        type: "Mandatory"
      },
      {
        name: "Academic marksheet",
        description: "Latest qualifying examination marksheet.",
        type: "Mandatory"
      },
      {
        name: "Income certificate",
        description: "Valid income certificate, if applicable.",
        type: "Mandatory"
      },
      {
        name: "Bank account details",
        description: "Bank account information.",
        type: "Mandatory"
      }
    ]
  },

  "2": {
    id: 2,
    name: "HDFC Bank Parivartan ECSS",
    provider: "HDFC Bank",
    amount: "Up to ₹75,000",
    status: "Active",
    description:
      "Support for students facing financial or personal hardship while continuing their education.",
    category: "EWS",
    course: "All courses",
    academicRequirement: "As per official guidelines",
    incomeLimit: "As per official guidelines",
    deadline: "Check official website",
    officialWebsite: "https://www.hdfcbankecss.com/",
    documents: [
      {
        name: "Aadhaar card",
        description: "Government-issued identity proof.",
        type: "Mandatory"
      },
      {
        name: "Latest academic marksheet",
        description: "Most recent qualifying examination marksheet.",
        type: "Mandatory"
      },
      {
        name: "Income certificate",
        description: "Current income proof.",
        type: "Mandatory"
      },
      {
        name: "Bank account details",
        description: "Bank account information.",
        type: "Mandatory"
      }
    ]
  },

  "3": {
    id: 3,
    name: "Post Matric Scholarship",
    provider: "Government of Maharashtra",
    amount: "Up to ₹50,000",
    status: "Closing Soon",
    description:
      "A post-matric scholarship opportunity for eligible students studying in Maharashtra.",
    category: "OBC",
    course: "Postgraduate",
    academicRequirement: "As per applicable scheme guidelines",
    incomeLimit: "As per applicable scheme guidelines",
    deadline: "Check MahaDBT portal",
    officialWebsite: "https://mahadbt.maharashtra.gov.in/",
    documents: [
      {
        name: "Aadhaar card",
        description: "Identity proof.",
        type: "Mandatory"
      },
      {
        name: "Previous year marksheet",
        description: "Academic qualification proof.",
        type: "Mandatory"
      },
      {
        name: "Caste certificate",
        description: "Applicable category certificate.",
        type: "Mandatory"
      },
      {
        name: "Income certificate",
        description: "Valid income certificate.",
        type: "Mandatory"
      }
    ]
  },

  "4": {
    id: 4,
    name: "AICTE Pragati Scholarship",
    provider: "All India Council for Technical Education",
    amount: "₹50,000 / year",
    status: "Active",
    description:
      "A scholarship programme supporting eligible girl students pursuing technical education.",
    category: "Women",
    course: "Technical degree",
    academicRequirement: "As per AICTE guidelines",
    incomeLimit: "As per AICTE guidelines",
    deadline: "Check official website",
    officialWebsite: "https://www.aicte-india.org/",
    documents: [
      {
        name: "Aadhaar card",
        description: "Identity proof.",
        type: "Mandatory"
      },
      {
        name: "Academic marksheet",
        description: "Previous qualifying examination marksheet.",
        type: "Mandatory"
      },
      {
        name: "Income certificate",
        description: "Family income proof.",
        type: "Mandatory"
      },
      {
        name: "Admission proof",
        description: "Admission in an eligible technical institution.",
        type: "Mandatory"
      }
    ]
  },

  "5": {
    id: 5,
    name: "Sitaram Jindal Foundation Scholarship",
    provider: "Sitaram Jindal Foundation",
    amount: "Up to ₹3,200 / month",
    status: "Closed",
    description:
      "Financial assistance for students who satisfy the foundation's scholarship conditions.",
    category: "General",
    course: "All courses",
    academicRequirement: "As per foundation guidelines",
    incomeLimit: "As per foundation guidelines",
    deadline: "Check official website",
    officialWebsite: "https://www.sitaramjindalfoundation.org/",
    documents: [
      {
        name: "Aadhaar card",
        description: "Identity proof.",
        type: "Mandatory"
      },
      {
        name: "Academic marksheet",
        description: "Latest academic marksheet.",
        type: "Mandatory"
      },
      {
        name: "Income certificate",
        description: "Family income proof.",
        type: "Mandatory"
      },
      {
        name: "Bank account details",
        description: "Bank account information.",
        type: "Mandatory"
      }
    ]
  }
};

function ScholarshipDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const scholarship = scholarships[id];

  if (!scholarship) {
    return (
      <div className="scholarship-not-found">
        <h2>Scholarship not found</h2>
        <button onClick={() => navigate("/explore")}>
          Back to scholarships
        </button>
      </div>
    );
  }

  return (
    <div className="scholarship-details-page">

      <button
        className="scholarship-back-button"
        onClick={() => navigate(-1)}
      >
        <ArrowLeft size={16} />
        Back to scholarships
      </button>

      <section className="scholarship-hero-card">
        <div className="scholarship-identity">

          <div className="scholarship-logo">
            {scholarship.name.charAt(0)}
          </div>

          <div>
            <span className="scholarship-active">
              {scholarship.status}
            </span>

            <h1>{scholarship.name}</h1>
            <p>{scholarship.provider}</p>
          </div>

        </div>

        <div className="scholarship-value">
          <span>Scholarship value</span>
          <h2>{scholarship.amount}</h2>
        </div>
      </section>

      <section className="scholarship-information-card">

        <h2>Scholarship information</h2>

        <p className="scholarship-description">
          {scholarship.description}
        </p>

        <div className="scholarship-info-grid">

          <div>
            <span>Applicable category</span>
            <strong>{scholarship.category}</strong>
          </div>

          <div>
            <span>Eligible course</span>
            <strong>{scholarship.course}</strong>
          </div>

          <div>
            <span>Academic requirement</span>
            <strong>{scholarship.academicRequirement}</strong>
          </div>

          <div>
            <span>Annual income limit</span>
            <strong>{scholarship.incomeLimit}</strong>
          </div>

          <div>
            <span>Application deadline</span>
            <strong>{scholarship.deadline}</strong>
          </div>

          <div>
            <span>Official application URL</span>
            <strong className="scholarship-url">
              {scholarship.officialWebsite}
            </strong>
          </div>

        </div>

        <a
          href={scholarship.officialWebsite}
          target="_blank"
          rel="noopener noreferrer"
          className="scholarship-official-button"
        >
          Visit Official Scholarship Website
          <ExternalLink size={19} />
        </a>

      </section>

      <section className="scholarship-documents-card">

        <h2>Required documents</h2>

        <p>Documents associated with this scholarship</p>

        <div className="scholarship-document-list">

          {scholarship.documents.map((document, index) => (
            <div
              className="scholarship-document-item"
              key={index}
            >
              <div className="document-icon">
                <FileText size={22} />
              </div>

              <div className="document-information">
                <strong>{document.name}</strong>
                <span>{document.description}</span>
              </div>

              <span
                className={`document-type ${document.type.toLowerCase()}`}
              >
                {document.type}
              </span>

            </div>
          ))}

        </div>

      </section>

      <div className="scholarship-disclaimer">
        <strong>Preliminary information only.</strong>
        {" "}Please verify current eligibility, deadlines and
        document requirements with the official scholarship authority.
      </div>

    </div>
  );
}

export default ScholarshipDetails;
