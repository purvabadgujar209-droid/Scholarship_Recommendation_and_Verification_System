
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

import {
  ArrowLeft,
  ExternalLink,
  FileText,
  RefreshCw,
  AlertCircle
} from "lucide-react";

import api from "../api/axios";
import "./ScholarshipDetails.css";

function formatDate(value) {
  if (!value) return "Not specified";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return value;

  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric"
  });
}

function ScholarshipDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [scholarship, setScholarship] = useState(null);
  const [documents, setDocuments] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    const fetchScholarshipDetails = async () => {
      try {
        setLoading(true);
        setError("");

        setScholarship(null);
        setDocuments([]);

        const [detailsResult, documentsResult] =
          await Promise.allSettled([
            api.get(`scholarships/${id}/`),
            api.get(`scholarships/${id}/documents/`)
          ]);

        if (!active) return;

        if (detailsResult.status === "rejected") {
          throw detailsResult.reason;
        }

        const responseData = detailsResult.value.data;

        const scholarshipData =
          responseData?.scholarship || responseData;

        if (
          !scholarshipData ||
          typeof scholarshipData !== "object" ||
          Array.isArray(scholarshipData)
        ) {
          throw new Error("Invalid scholarship information received.");
        }

        setScholarship({
          id: scholarshipData.scholarship_id || id,

          name:
            scholarshipData.scholarship_name ||
            scholarshipData.name ||
            "Scholarship details",

          provider:
            scholarshipData.provider_name ||
            scholarshipData.provider ||
            "Provider not specified",

          amount:
            scholarshipData.amount ?? "Not specified",

          status:
            scholarshipData.scholarship_status ||
            scholarshipData.status ||
            "Status not specified",

          description:
            scholarshipData.description ||
            "No description available.",

          category:
            scholarshipData.applicable_category ||
            scholarshipData.category ||
            "Not specified",

          course:
            scholarshipData.eligible_course ||
            scholarshipData.course ||
            "Not specified",

          academicRequirement:
            scholarshipData.academic_requirement ||
            "Not specified",

          incomeLimit:
            scholarshipData.income_limit ??
            "Not specified",

          deadline:
            scholarshipData.deadline || null,

          officialWebsite:
            scholarshipData.official_app_url || ""
        });

        if (documentsResult.status === "fulfilled") {
          const documentData = documentsResult.value.data;

          const documentList = Array.isArray(documentData)
            ? documentData
            : documentData?.documents ||
              documentData?.results ||
              [];

          setDocuments(documentList);
        } else {
          // Scholarship details can still be displayed
          // if the documents endpoint is unavailable.
          setDocuments([]);
        }
      } catch (err) {
        if (!active) return;

        setError(
          err.response?.data?.detail ||
          err.response?.data?.message ||
          err.message ||
          "Unable to load scholarship details."
        );
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    if (id) {
      fetchScholarshipDetails();
    } else {
      setError("Scholarship ID is missing.");
      setLoading(false);
    }

    return () => {
      active = false;
    };
  }, [id]);

  const officialUrl = (() => {
    try {
      const url = new URL(scholarship?.officialWebsite || "");

      return ["http:", "https:"].includes(url.protocol)
        ? url.href
        : "";
    } catch {
      return "";
    }
  })();

  if (loading) {
    return (
      <div className="scholarship-details-page">
        <div className="scholarship-loading">
          <RefreshCw className="scholarship-spinner" size={28} />
          <p>Loading scholarship details...</p>
        </div>
      </div>
    );
  }

  if (error || !scholarship) {
    return (
      <div className="scholarship-not-found">
        <AlertCircle size={35} />

        <h2>Unable to load scholarship</h2>

        <p>
          {error || "Scholarship information is unavailable."}
        </p>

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
            {scholarship.name.charAt(0).toUpperCase()}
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
          <h2>
            {typeof scholarship.amount === "number"
              ? `₹${scholarship.amount.toLocaleString("en-IN")}`
              : scholarship.amount}
          </h2>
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
            <strong>
              {typeof scholarship.incomeLimit === "number"
                ? `₹${scholarship.incomeLimit.toLocaleString("en-IN")}`
                : scholarship.incomeLimit}
            </strong>
          </div>

          <div>
            <span>Application deadline</span>
            <strong>{formatDate(scholarship.deadline)}</strong>
          </div>

          <div>
            <span>Official application URL</span>
            <strong className="scholarship-url">
              {officialUrl || "Not available"}
            </strong>
          </div>

        </div>

        {officialUrl && (
          <a
            href={officialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="scholarship-official-button"
          >
            Visit Official Scholarship Website
            <ExternalLink size={19} />
          </a>
        )}

      </section>

      <section className="scholarship-documents-card">

        <h2>Required documents</h2>

        <p>Documents associated with this scholarship</p>

        {documents.length > 0 ? (
          <div className="scholarship-document-list">

            {documents.map((document, index) => {
              const documentName =
                document.document_name ||
                document.name ||
                document.title ||
                "Document";

              const documentDescription =
                document.description ||
                document.details ||
                "No additional information available.";

              const documentType =
                document.document_type ||
                document.type ||
                document.requirement ||
                "Not specified";

              return (
                <div
                  className="scholarship-document-item"
                  key={document.id || document.document_id || index}
                >
                  <div className="document-icon">
                    <FileText size={22} />
                  </div>

                  <div className="document-information">
                    <strong>{documentName}</strong>
                    <span>{documentDescription}</span>
                  </div>

                  <span
                    className={`document-type ${
                      String(documentType).toLowerCase()
                    }`}
                  >
                    {String(documentType).replaceAll("_", " ")}
                  </span>
                </div>
              );
            })}

          </div>
        ) : (
          <p className="scholarship-no-documents">
            No document information is currently available.
          </p>
        )}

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
