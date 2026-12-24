
import { useEffect, useMemo, useState } from "react";
import {
  FileText,
  GraduationCap,
  Users,
  CheckCircle,
  Clock,
  Download,
  TrendingUp,
  BarChart3,
} from "lucide-react";

import "./AdminReports.css";

const KEYS = {
  scholarships: "scholarspot_scholarships",
  students: "scholarspot_admin_students",
  applications: "scholarspot_admin_applications",
};

function readData(key) {
  try {
    const saved = localStorage.getItem(key);
    const parsed = saved ? JSON.parse(saved) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function AdminReports() {
  const [data, setData] = useState({
    scholarships: [],
    students: [],
    applications: [],
  });

  const loadData = () => {
    setData({
      scholarships: readData(KEYS.scholarships),
      students: readData(KEYS.students),
      applications: readData(KEYS.applications),
    });
  };

  useEffect(() => {
    loadData();

    const handleStorage = () => loadData();
    window.addEventListener("storage", handleStorage);

    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  const { scholarships, students, applications } = data;

  const approved = applications.filter(
    (item) => item.status === "Approved"
  ).length;

  const pending = applications.filter(
    (item) =>
      item.status === "Pending" || item.status === "Under Review"
  ).length;

  const rejected = applications.filter(
    (item) => item.status === "Rejected"
  ).length;

  const approvalRate = applications.length
    ? ((approved / applications.length) * 100).toFixed(1)
    : "0.0";

  const monthlyData = useMemo(() => {
    const months = [];
    const now = new Date();

    for (let i = 5; i >= 0; i--) {
      const date = new Date(now.getFullYear(), now.getMonth() - i, 1);

      months.push({
        month: date.toLocaleDateString("en-IN", { month: "short" }),
        year: date.getFullYear(),
        count: 0,
      });
    }

    applications.forEach((application) => {
      if (!application.appliedDate) return;

      const date = new Date(`${application.appliedDate}T00:00:00`);
      if (Number.isNaN(date.getTime())) return;

      const month = months.find(
        (item) =>
          item.month === date.toLocaleDateString("en-IN", { month: "short" }) &&
          item.year === date.getFullYear()
      );

      if (month) month.count++;
    });

    return months;
  }, [applications]);

  const maxMonthlyCount = Math.max(
    ...monthlyData.map((item) => item.count),
    1
  );

  const categoryData = useMemo(() => {
    const counts = {};

    scholarships.forEach((item) => {
      const category = item.category || "Uncategorized";
      counts[category] = (counts[category] || 0) + 1;
    });

    return Object.entries(counts)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count);
  }, [scholarships]);

  const maxCategoryCount = Math.max(
    ...categoryData.map((item) => item.count),
    1
  );

  const topScholarships = useMemo(() => {
    const counts = {};

    applications.forEach((item) => {
      const name = item.scholarshipName || "Unknown Scholarship";
      counts[name] = (counts[name] || 0) + 1;
    });

    return Object.entries(counts)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);
  }, [applications]);

  const exportCSV = (reportType) => {
    let headers = [];
    let rows = [];
    let filename = "scholarspot-report.csv";

    if (reportType === "applications") {
      headers = [
        "Application ID",
        "Student Name",
        "Email",
        "Scholarship",
        "Provider",
        "Applied Date",
        "Amount",
        "Status",
      ];

      rows = applications.map((item) => [
        item.id,
        item.studentName,
        item.email,
        item.scholarshipName,
        item.provider,
        item.appliedDate,
        item.amount,
        item.status,
      ]);

      filename = "scholarspot-applications.csv";
    }

    if (reportType === "scholarships") {
      headers = [
        "Scholarship Name",
        "Provider",
        "Category",
        "Amount",
        "Status",
      ];

      rows = scholarships.map((item) => [
        item.name,
        item.provider,
        item.category,
        item.amount,
        item.status,
      ]);

      filename = "scholarspot-scholarships.csv";
    }

    if (reportType === "students") {
      headers = [
        "Student Name",
        "Email",
        "Phone",
        "Education",
        "Institution",
        "State",
        "Status",
      ];

      rows = students.map((item) => [
        item.name,
        item.email,
        item.phone,
        item.education,
        item.institution,
        item.state,
        item.status,
      ]);

      filename = "scholarspot-students.csv";
    }

    const escapeCSV = (value) => {
      const text = String(value ?? "");
      return `"${text.replace(/"/g, '""')}"`;
    };

    const csv = [
      headers.map(escapeCSV).join(","),
      ...rows.map((row) => row.map(escapeCSV).join(",")),
    ].join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = filename;
    link.click();

    URL.revokeObjectURL(url);
  };

  const statistics = [
    {
      title: "Total Applications",
      value: applications.length,
      icon: FileText,
      color: "blue",
    },
    {
      title: "Approved Applications",
      value: approved,
      icon: CheckCircle,
      color: "green",
    },
    {
      title: "Pending Applications",
      value: pending,
      icon: Clock,
      color: "orange",
    },
    {
      title: "Approval Rate",
      value: `${approvalRate}%`,
      icon: TrendingUp,
      color: "purple",
    },
  ];

  return (
    <div className="admin-reports-page">
      <div className="admin-reports-heading">
        <div>
          <h1>Reports & Analytics</h1>
          <p>Understand platform performance and application activity.</p>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="reports-stats-grid">
        {statistics.map((item) => {
          const Icon = item.icon;

          return (
            <div className="reports-stat-card" key={item.title}>
              <div className={`reports-stat-icon ${item.color}`}>
                <Icon size={22} />
              </div>

              <div>
                <p>{item.title}</p>
                <h2>{item.value}</h2>
              </div>
            </div>
          );
        })}
      </div>

      {/* Application Trend and Status */}
      <div className="reports-main-grid">
        <section className="reports-card">
          <div className="reports-card-heading">
            <div>
              <h2>Monthly Applications</h2>
              <p>Application submissions over the last six months</p>
            </div>
            <BarChart3 size={21} />
          </div>

          <div className="reports-bar-chart">
            {monthlyData.map((item) => (
              <div className="reports-bar-column" key={`${item.month}-${item.year}`}>
                <span className="reports-bar-value">{item.count}</span>

                <div className="reports-bar-track">
                  <div
                    className="reports-bar-fill"
                    style={{
                      height: `${(item.count / maxMonthlyCount) * 100}%`,
                    }}
                  />
                </div>

                <span className="reports-bar-label">{item.month}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="reports-card">
          <div className="reports-card-heading">
            <div>
              <h2>Application Status</h2>
              <p>Current application distribution</p>
            </div>
          </div>

          <div className="reports-status-list">
            <div className="reports-status-item">
              <div>
                <span className="reports-dot approved-dot" />
                <span>Approved</span>
              </div>
              <strong>{approved}</strong>
            </div>

            <div className="reports-status-item">
              <div>
                <span className="reports-dot pending-dot" />
                <span>Pending / Under Review</span>
              </div>
              <strong>{pending}</strong>
            </div>

            <div className="reports-status-item">
              <div>
                <span className="reports-dot rejected-dot" />
                <span>Rejected</span>
              </div>
              <strong>{rejected}</strong>
            </div>
          </div>

          <div className="reports-status-bar">
            <div
              className="reports-status-approved"
              style={{
                width: `${applications.length ? (approved / applications.length) * 100 : 0}%`,
              }}
            />
            <div
              className="reports-status-pending"
              style={{
                width: `${applications.length ? (pending / applications.length) * 100 : 0}%`,
              }}
            />
            <div
              className="reports-status-rejected"
              style={{
                width: `${applications.length ? (rejected / applications.length) * 100 : 0}%`,
              }}
            />
          </div>

          <p className="reports-chart-note">
            {applications.length} applications in total
          </p>
        </section>
      </div>

      {/* Scholarship Categories and Top Scholarships */}
      <div className="reports-main-grid">
        <section className="reports-card">
          <div className="reports-card-heading">
            <div>
              <h2>Scholarship Categories</h2>
              <p>Scholarships grouped by category</p>
            </div>
            <GraduationCap size={21} />
          </div>

          {categoryData.length ? (
            <div className="reports-category-list">
              {categoryData.map((item) => (
                <div className="reports-category-item" key={item.name}>
                  <div className="reports-category-info">
                    <span>{item.name}</span>
                    <strong>{item.count}</strong>
                  </div>

                  <div className="reports-category-track">
                    <div
                      className="reports-category-fill"
                      style={{
                        width: `${(item.count / maxCategoryCount) * 100}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="reports-empty">
              No scholarship category data available yet.
            </p>
          )}
        </section>

        <section className="reports-card">
          <div className="reports-card-heading">
            <div>
              <h2>Top Applied Scholarships</h2>
              <p>Based on submitted applications</p>
            </div>
            <TrendingUp size={21} />
          </div>

          {topScholarships.length ? (
            <div className="reports-top-list">
              {topScholarships.map((item, index) => (
                <div className="reports-top-item" key={item.name}>
                  <div className="reports-rank">{index + 1}</div>

                  <div className="reports-top-name">
                    <strong>{item.name}</strong>
                    <span>{item.count} applications</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="reports-empty">
              No application data available yet.
            </p>
          )}
        </section>
      </div>

      {/* Platform Overview */}
      <section className="reports-card reports-platform-card">
        <div className="reports-card-heading">
          <div>
            <h2>Platform Overview</h2>
            <p>Current records available in ScholarSpot</p>
          </div>
        </div>

        <div className="reports-platform-grid">
          <div>
            <GraduationCap size={21} />
            <span>Total Scholarships</span>
            <strong>{scholarships.length}</strong>
          </div>

          <div>
            <Users size={21} />
            <span>Registered Students</span>
            <strong>{students.length}</strong>
          </div>

          <div>
            <FileText size={21} />
            <span>Total Applications</span>
            <strong>{applications.length}</strong>
          </div>
        </div>
      </section>

      {/* Export Reports */}
      <section className="reports-card reports-export-card">
        <div className="reports-card-heading">
          <div>
            <h2>Download Reports</h2>
            <p>Export platform records as CSV files.</p>
          </div>
          <Download size={21} />
        </div>

        <div className="reports-export-list">
          <div>
            <FileText size={20} />
            <span>Application Report</span>
            <button onClick={() => exportCSV("applications")}>
              <Download size={15} />
              Export CSV
            </button>
          </div>

          <div>
            <GraduationCap size={20} />
            <span>Scholarship Report</span>
            <button onClick={() => exportCSV("scholarships")}>
              <Download size={15} />
              Export CSV
            </button>
          </div>

          <div>
            <Users size={20} />
            <span>Student Report</span>
            <button onClick={() => exportCSV("students")}>
              <Download size={15} />
              Export CSV
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

export default AdminReports;
