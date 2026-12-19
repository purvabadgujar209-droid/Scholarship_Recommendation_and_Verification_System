
import { useEffect, useState } from "react";

import {
  GraduationCap,
  Users,
  FileText,
  IndianRupee,
  ArrowUpRight,
  Clock,
  CheckCircle,
  AlertCircle,
} from "lucide-react";

import "./AdminDashboard.css";

const STORAGE_KEYS = {
  scholarships: "scholarspot_scholarships",
  students: "scholarspot_admin_students",
  applications: "scholarspot_admin_applications",
};

function readStorage(key) {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

function getAmount(value) {
  if (typeof value === "number") return value;

  const amount = Number(String(value || "").replace(/[₹,\s]/g, ""));
  return Number.isFinite(amount) ? amount : 0;
}

function formatCurrency(amount) {
  if (amount >= 100000) {
    return `₹${(amount / 100000).toFixed(2)} L`;
  }

  return `₹${amount.toLocaleString("en-IN")}`;
}

function AdminDashboard() {
  const [dashboardData, setDashboardData] = useState({
    scholarships: [],
    students: [],
    applications: [],
  });

  const loadDashboardData = () => {
    setDashboardData({
      scholarships: readStorage(STORAGE_KEYS.scholarships),
      students: readStorage(STORAGE_KEYS.students),
      applications: readStorage(STORAGE_KEYS.applications),
    });
  };

  useEffect(() => {
    loadDashboardData();

    // Update dashboard when browser storage changes.
    const handleStorageChange = () => {
      loadDashboardData();
    };

    window.addEventListener("storage", handleStorageChange);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  const { scholarships, students, applications } = dashboardData;

  const totalFunding = scholarships.reduce(
    (total, item) => total + getAmount(item.amount),
    0
  );

  const pendingApplications = applications.filter(
    (item) => item.status === "Pending"
  ).length;

  const approvedApplications = applications.filter(
    (item) => item.status === "Approved"
  ).length;

  const statistics = [
    {
      title: "Total Scholarships",
      value: scholarships.length.toLocaleString("en-IN"),
      description: "Scholarship records",
      icon: GraduationCap,
      color: "blue",
    },
    {
      title: "Registered Students",
      value: students.length.toLocaleString("en-IN"),
      description: "Student records",
      icon: Users,
      color: "purple",
    },
    {
      title: "Applications",
      value: applications.length.toLocaleString("en-IN"),
      description: `${pendingApplications} pending review`,
      icon: FileText,
      color: "green",
    },
    {
      title: "Total Funding",
      value: formatCurrency(totalFunding),
      description: "Total listed scholarship amounts",
      icon: IndianRupee,
      color: "orange",
    },
  ];

  const recentScholarships = [...scholarships].reverse().slice(0, 5);

  const recentApplications = [...applications].reverse().slice(0, 5);

  return (
    <div className="admin-dashboard">

      {/* Page Heading */}
      <div className="admin-dashboard-heading">
        <div>
          <h1>Dashboard</h1>
          <p>Welcome back! Here's what's happening with ScholarSpot.</p>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="admin-stats-grid">
        {statistics.map((item) => {
          const Icon = item.icon;

          return (
            <div className="admin-stat-card" key={item.title}>
              <div className={`admin-stat-icon ${item.color}`}>
                <Icon size={23} />
              </div>

              <div>
                <p className="admin-stat-title">{item.title}</p>
                <h2>{item.value}</h2>
                <span>{item.description}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Main Dashboard Content */}
      <div className="admin-dashboard-grid">

        {/* Recent Scholarships */}
        <section className="admin-dashboard-card scholarship-overview">
          <div className="admin-card-heading">
            <div>
              <h2>Recent Scholarships</h2>
              <p>Recently added scholarship records</p>
            </div>

            <ArrowUpRight size={20} />
          </div>

          <div className="admin-table-wrapper">
            <table className="admin-dashboard-table">
              <thead>
                <tr>
                  <th>Scholarship</th>
                  <th>Provider</th>
                  <th>Amount</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {recentScholarships.length > 0 ? (
                  recentScholarships.map((item, index) => (
                    <tr key={item.id || index}>
                      <td>{item.name || "Untitled Scholarship"}</td>
                      <td>{item.provider || "Not specified"}</td>
                      <td>
                        {formatCurrency(getAmount(item.amount))}
                      </td>
                      <td>
                        <span
                          className={`admin-status ${String(
                            item.status || "Pending"
                          ).toLowerCase()}`}
                        >
                          {item.status || "Pending"}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="4" style={{ textAlign: "center" }}>
                      No scholarships added yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* Recent Applications */}
        <section className="admin-dashboard-card activity-overview">
          <div className="admin-card-heading">
            <div>
              <h2>Recent Applications</h2>
              <p>Latest student applications</p>
            </div>
          </div>

          <div className="admin-activity-list">
            {recentApplications.length > 0 ? (
              recentApplications.map((item, index) => (
                <div className="admin-activity-item" key={item.id || index}>
                  <div className="admin-activity-icon">
                    <FileText size={19} />
                  </div>

                  <div>
                    <h4>{item.studentName || "Student"}</h4>
                    <p>
                      {item.scholarshipName || "Scholarship application"}
                    </p>
                    <span>
                      Status: {item.status || "Pending"}
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <p>No applications received yet.</p>
            )}
          </div>
        </section>

      </div>

      {/* System Overview */}
      <section className="admin-system-overview">
        <h2>System Overview</h2>

        <div className="admin-system-items">
          <div>
            <CheckCircle size={20} />
            <span>Admin dashboard is running</span>
          </div>

          <div>
            <Clock size={20} />
            <span>
              {approvedApplications} applications approved
            </span>
          </div>

          <div>
            <AlertCircle size={20} />
            <span>
              {pendingApplications} applications awaiting review
            </span>
          </div>
        </div>
      </section>

    </div>
  );
}

export default AdminDashboard;
