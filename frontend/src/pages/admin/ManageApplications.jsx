
import { useEffect, useMemo, useState } from "react";
import {
  Search,
  Eye,
  CheckCircle2,
  XCircle,
  Clock3,
  FileText,
  X,
} from "lucide-react";

import "./ManageApplications.css";

const sampleApplications = [
  {
    id: "APP001",
    studentName: "Aarav Sharma",
    email: "aarav@gmail.com",
    scholarshipName: "National Merit Scholarship",
    provider: "Government of India",
    appliedDate: "2026-12-10",
    amount: "₹25,000",
    status: "Pending",
    documents: ["Aadhaar Card", "Income Certificate", "Marksheet"],
    remarks: "",
  },
  {
    id: "APP002",
    studentName: "Priya Patil",
    email: "priya@gmail.com",
    scholarshipName: "Post Matric Scholarship",
    provider: "Maharashtra Government",
    appliedDate: "2026-12-11",
    amount: "₹18,000",
    status: "Approved",
    documents: ["Aadhaar Card", "Caste Certificate", "Marksheet"],
    remarks: "Documents verified.",
  },
  {
    id: "APP003",
    studentName: "Rahul Verma",
    email: "rahul@gmail.com",
    scholarshipName: "Student Support Scholarship",
    provider: "Private Foundation",
    appliedDate: "2026-12-12",
    amount: "₹15,000",
    status: "Under Review",
    documents: ["Income Certificate", "Marksheet"],
    remarks: "",
  },
  {
    id: "APP004",
    studentName: "Sneha Joshi",
    email: "sneha@gmail.com",
    scholarshipName: "Girls Education Scholarship",
    provider: "Education Trust",
    appliedDate: "2026-12-13",
    amount: "₹20,000",
    status: "Rejected",
    documents: ["Aadhaar Card", "Marksheet"],
    remarks: "Required documents were incomplete.",
  },
  {
    id: "APP005",
    studentName: "Karan Mehta",
    email: "karan@gmail.com",
    scholarshipName: "National Merit Scholarship",
    provider: "Government of India",
    appliedDate: "2026-12-15",
    amount: "₹25,000",
    status: "Pending",
    documents: ["Aadhaar Card", "Income Certificate"],
    remarks: "",
  },
];

const STORAGE_KEY = "scholarspot_admin_applications";

function ManageApplications() {
  const [applications, setApplications] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : sampleApplications;
    } catch {
      return sampleApplications;
    }
  });

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedApplication, setSelectedApplication] = useState(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(applications));
  }, [applications]);

  const stats = useMemo(() => ({
    total: applications.length,
    pending: applications.filter((item) => item.status === "Pending").length,
    approved: applications.filter((item) => item.status === "Approved").length,
    rejected: applications.filter((item) => item.status === "Rejected").length,
  }), [applications]);

  const filteredApplications = applications.filter((item) => {
    const search = searchTerm.toLowerCase();

    const matchesSearch =
      item.studentName.toLowerCase().includes(search) ||
      item.scholarshipName.toLowerCase().includes(search) ||
      item.id.toLowerCase().includes(search);

    const matchesStatus =
      statusFilter === "All" || item.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const updateStatus = (id, newStatus) => {
    setApplications((previous) =>
      previous.map((item) =>
        item.id === id ? { ...item, status: newStatus } : item
      )
    );

    setSelectedApplication((previous) =>
      previous?.id === id
        ? { ...previous, status: newStatus }
        : previous
    );
  };

  const formatDate = (date) => {
    if (!date) return "—";

    return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="manage-applications-page">
      <div className="applications-page-header">
        <div>
          <h1>Manage Applications</h1>
          <p>Review and manage student scholarship applications.</p>
        </div>
      </div>

      <div className="application-stats">
        <div className="application-stat-card">
          <div className="application-stat-icon total">
            <FileText size={21} />
          </div>
          <div>
            <p>Total Applications</p>
            <h2>{stats.total}</h2>
          </div>
        </div>

        <div className="application-stat-card">
          <div className="application-stat-icon pending">
            <Clock3 size={21} />
          </div>
          <div>
            <p>Pending Review</p>
            <h2>{stats.pending}</h2>
          </div>
        </div>

        <div className="application-stat-card">
          <div className="application-stat-icon approved">
            <CheckCircle2 size={21} />
          </div>
          <div>
            <p>Approved</p>
            <h2>{stats.approved}</h2>
          </div>
        </div>

        <div className="application-stat-card">
          <div className="application-stat-icon rejected">
            <XCircle size={21} />
          </div>
          <div>
            <p>Rejected</p>
            <h2>{stats.rejected}</h2>
          </div>
        </div>
      </div>

      <div className="applications-table-section">
        <div className="applications-toolbar">
          <div>
            <h2>All Applications</h2>
            <p>Review submitted scholarship applications.</p>
          </div>

          <div className="applications-controls">
            <div className="application-search">
              <Search size={18} />
              <input
                type="text"
                placeholder="Search student or scholarship..."
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
              />
            </div>

            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
              aria-label="Filter by application status"
            >
              <option value="All">All Status</option>
              <option value="Pending">Pending</option>
              <option value="Under Review">Under Review</option>
              <option value="Approved">Approved</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>
        </div>

        <div className="applications-table-wrapper">
          <table className="applications-table">
            <thead>
              <tr>
                <th>Application ID</th>
                <th>Student</th>
                <th>Scholarship</th>
                <th>Applied Date</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredApplications.length > 0 ? (
                filteredApplications.map((item) => (
                  <tr key={item.id}>
                    <td className="application-id">{item.id}</td>

                    <td>
                      <div className="application-student">
                        <strong>{item.studentName}</strong>
                        <span>{item.email}</span>
                      </div>
                    </td>

                    <td>
                      <div className="application-scholarship">
                        <strong>{item.scholarshipName}</strong>
                        <span>{item.provider}</span>
                      </div>
                    </td>

                    <td>{formatDate(item.appliedDate)}</td>
                    <td>{item.amount}</td>

                    <td>
                      <span
                        className={`application-status ${item.status
                          .toLowerCase()
                          .replaceAll(" ", "-")}`}
                      >
                        {item.status}
                      </span>
                    </td>

                    <td>
                      <button
                        className="application-view-btn"
                        onClick={() => setSelectedApplication(item)}
                        aria-label={`View ${item.id}`}
                      >
                        <Eye size={17} />
                        View
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="applications-empty">
                    No applications found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {selectedApplication && (
        <div
          className="application-modal-overlay"
          onClick={() => setSelectedApplication(null)}
        >
          <div
            className="application-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="application-modal-header">
              <div>
                <h2>Application Details</h2>
                <p>{selectedApplication.id}</p>
              </div>

              <button
                className="application-modal-close"
                onClick={() => setSelectedApplication(null)}
                aria-label="Close application details"
              >
                <X size={21} />
              </button>
            </div>

            <div className="application-modal-body">
              <div className="application-detail-group">
                <h3>Student Information</h3>
                <div className="application-detail-row">
                  <span>Student Name</span>
                  <strong>{selectedApplication.studentName}</strong>
                </div>
                <div className="application-detail-row">
                  <span>Email</span>
                  <strong>{selectedApplication.email}</strong>
                </div>
              </div>

              <div className="application-detail-group">
                <h3>Scholarship Information</h3>
                <div className="application-detail-row">
                  <span>Scholarship</span>
                  <strong>{selectedApplication.scholarshipName}</strong>
                </div>
                <div className="application-detail-row">
                  <span>Provider</span>
                  <strong>{selectedApplication.provider}</strong>
                </div>
                <div className="application-detail-row">
                  <span>Scholarship Amount</span>
                  <strong>{selectedApplication.amount}</strong>
                </div>
                <div className="application-detail-row">
                  <span>Applied Date</span>
                  <strong>{formatDate(selectedApplication.appliedDate)}</strong>
                </div>
              </div>

              <div className="application-detail-group">
                <h3>Submitted Documents</h3>
                <div className="application-documents">
                  {selectedApplication.documents.map((document, index) => (
                    <div className="application-document" key={index}>
                      <FileText size={17} />
                      <span>{document}</span>
                    </div>
                  ))}
                </div>
                <p className="application-demo-note">
                  These are sample document names. Actual uploaded files will
                  be displayed after backend integration.
                </p>
              </div>

              <div className="application-detail-group">
                <h3>Application Status</h3>
                <span
                  className={`application-status ${selectedApplication.status
                    .toLowerCase()
                    .replaceAll(" ", "-")}`}
                >
                  {selectedApplication.status}
                </span>

                {selectedApplication.remarks && (
                  <p className="application-remarks">
                    Remarks: {selectedApplication.remarks}
                  </p>
                )}
              </div>
            </div>

            <div className="application-modal-actions">
              <button
                className="application-review-btn"
                onClick={() =>
                  updateStatus(selectedApplication.id, "Under Review")
                }
                disabled={selectedApplication.status === "Under Review"}
              >
                Mark Under Review
              </button>

              <button
                className="application-reject-btn"
                onClick={() =>
                  updateStatus(selectedApplication.id, "Rejected")
                }
                disabled={selectedApplication.status === "Rejected"}
              >
                <XCircle size={16} />
                Reject
              </button>

              <button
                className="application-approve-btn"
                onClick={() =>
                  updateStatus(selectedApplication.id, "Approved")
                }
                disabled={selectedApplication.status === "Approved"}
              >
                <CheckCircle2 size={16} />
                Approve
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ManageApplications;
