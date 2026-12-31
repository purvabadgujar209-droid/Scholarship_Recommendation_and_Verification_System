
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
  RefreshCw,
} from "lucide-react";

import api from "../../api/axios";
import "./AdminDashboard.css";

function getAmount(value) {
  if (typeof value === "number") return value;

  const amount = Number(
    String(value || "").replace(/[₹,\s]/g, "")
  );

  return Number.isFinite(amount) ? amount : 0;
}

function formatCurrency(amount) {
  const value = getAmount(amount);

  if (value >= 100000) {
    return `₹${(value / 100000).toFixed(2)} L`;
  }

  return `₹${value.toLocaleString("en-IN")}`;
}

function getArray(data, keys = []) {
  if (Array.isArray(data)) return data;

  for (const key of keys) {
    if (Array.isArray(data?.[key])) {
      return data[key];
    }
  }

  return [];
}

function getNumber(data, keys, fallback = 0) {
  for (const key of keys) {
    const value = Number(data?.[key]);

    if (
      data?.[key] !== undefined &&
      data?.[key] !== null &&
      Number.isFinite(value)
    ) {
      return value;
    }
  }

  return fallback;
}

function AdminDashboard() {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    let active = true;

    const fetchDashboard = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get("dashboard/admin/");

        if (active) {
          setDashboardData(response.data);
        }
      } catch (err) {
        if (active) {
          setError(
            err.response?.data?.detail ||
            err.response?.data?.message ||
            "Unable to load admin dashboard. Please try again."
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchDashboard();

    return () => {
      active = false;
    };
  }, [refreshKey]);

  const data = dashboardData || {};

  const stats = data.stats || data.statistics || {};

  const scholarships = getArray(data, [
    "recent_scholarships",
    "scholarships",
  ]);

  const applications = getArray(data, [
    "recent_applications",
    "applications",
  ]);

  const totalScholarships = getNumber(
    stats,
    ["total_scholarships", "scholarships_count"],
    getNumber(data, ["total_scholarships"], 0)
  );

  const totalStudents = getNumber(
    stats,
    ["total_students", "registered_students", "students_count"],
    getNumber(data, ["total_students", "registered_students"], 0)
  );

  const totalApplications = getNumber(
    stats,
    ["total_applications", "applications_count"],
    getNumber(data, ["total_applications"], applications.length)
  );

  const pendingApplications = getNumber(
    stats,
    ["pending_applications", "pending"],
    getNumber(data, ["pending_applications"], 0)
  );

  const approvedApplications = getNumber(
    stats,
    ["approved_applications", "approved"],
    getNumber(data, ["approved_applications"], 0)
  );

  const totalFunding = getNumber(
    stats,
    ["total_funding", "total_scholarship_amount"],
    getNumber(data, ["total_funding"], 0)
  );

  const statistics = [
    {
      title: "Total Scholarships",
      value: totalScholarships.toLocaleString("en-IN"),
      description: "Scholarship records",
      icon: GraduationCap,
      color: "blue",
    },
    {
      title: "Registered Students",
      value: totalStudents.toLocaleString("en-IN"),
      description: "Registered student accounts",
      icon: Users,
      color: "purple",
    },
    {
      title: "Applications",
      value: totalApplications.toLocaleString("en-IN"),
      description: `${pendingApplications} pending review`,
      icon: FileText,
      color: "green",
    },
    {
      title: "Total Funding",
      value: formatCurrency(totalFunding),
      description: "Total listed scholarship funding",
      icon: IndianRupee,
      color: "orange",
    },
  ];

  if (loading) {
    return (
      <div className="admin-dashboard">
        <div className="admin-dashboard-heading">
          <div>
            <h1>Dashboard</h1>
            <p>Loading admin dashboard...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="admin-dashboard">
        <div className="admin-dashboard-heading">
          <div>
            <h1>Dashboard</h1>
            <p>Unable to load dashboard information.</p>
          </div>
        </div>

        <div className="admin-dashboard-card">
          <AlertCircle size={24} />
          <p>{error}</p>

          <button
            type="button"
            onClick={() => setRefreshKey((prev) => prev + 1)}
          >
            <RefreshCw size={16} />
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-dashboard">

      {/* Page Heading */}
      <div className="admin-dashboard-heading">
        <div>
          <h1>Dashboard</h1>
          <p>
            Welcome back! Here's what's happening with ScholarSpot.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setRefreshKey((prev) => prev + 1)}
          title="Refresh dashboard"
        >
          <RefreshCw size={17} />
        </button>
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
                {scholarships.length > 0 ? (
                  scholarships.slice(0, 5).map((item, index) => (
                    <tr
                      key={
                        item.scholarship_id ||
                        item.id ||
                        index
                      }
                    >
                      <td>
                        {item.scholarship_name ||
                          item.name ||
                          "Untitled Scholarship"}
                      </td>

                      <td>
                        {item.provider_name ||
                          item.provider ||
                          "Not specified"}
                      </td>

                      <td>
                        {formatCurrency(item.amount)}
                      </td>

                      <td>
                        <span
                          className={`admin-status ${String(
                            item.scholarship_status ||
                            item.status ||
                            "Pending"
                          ).toLowerCase()}`}
                        >
                          {item.scholarship_status ||
                            item.status ||
                            "Pending"}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="4" style={{ textAlign: "center" }}>
                      No recent scholarship data available.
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
              <p>Latest application records</p>
            </div>
          </div>

          <div className="admin-activity-list">
            {applications.length > 0 ? (
              applications.slice(0, 5).map((item, index) => (
                <div
                  className="admin-activity-item"
                  key={item.id || item.application_id || index}
                >
                  <div className="admin-activity-icon">
                    <FileText size={19} />
                  </div>

                  <div>
                    <h4>
                      {item.student_name ||
                        item.studentName ||
                        item.student?.name ||
                        "Student"}
                    </h4>

                    <p>
                      {item.scholarship_name ||
                        item.scholarshipName ||
                        item.scholarship?.scholarship_name ||
                        "Scholarship application"}
                    </p>

                    <span>
                      Status: {item.status || "Not specified"}
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <p>No recent application data available.</p>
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
            <span>Admin dashboard data loaded</span>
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
