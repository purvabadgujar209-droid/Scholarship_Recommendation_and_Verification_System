
import React, { useState } from "react";

import {
  Bell,
  Mail,
  CalendarDays,
  CheckCircle2,
  Clock,
  AlertCircle,
  Search,
  Settings,
  X,
} from "lucide-react";

import "./AdminNotifications.css";

function AdminNotifications() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");

  const [settingsOpen, setSettingsOpen] = useState(false);

  const defaultSettings = {
    day14: true,
    day7: true,
    day2: true,
    email: true,
    website: true,
  };

  const [reminderSettings, setReminderSettings] = useState(() => {
    try {
      const saved = localStorage.getItem("scholarspot_reminder_settings");
      return saved ? { ...defaultSettings, ...JSON.parse(saved) } : defaultSettings;
    } catch {
      return defaultSettings;
    }
  });

  const [reminders] = useState([
    {
      id: 1,
      student: "Aarav Sharma",
      scholarship: "HDFC Bank Parivartan ECSS",
      deadline: "2027-01-15",
      reminder: "14 Days Before",
      method: "Email",
      status: "Sent",
    },
    {
      id: 2,
      student: "Priya Patil",
      scholarship: "Central Sector Scholarship",
      deadline: "2026-12-31",
      reminder: "7 Days Before",
      method: "Website",
      status: "Scheduled",
    },
    {
      id: 3,
      student: "Rahul Verma",
      scholarship: "Post Matric Scholarship",
      deadline: "2026-12-25",
      reminder: "2 Days Before",
      method: "Email",
      status: "Sent",
    },
    {
      id: 4,
      student: "Sneha Joshi",
      scholarship: "Merit Scholarship",
      deadline: "2027-01-20",
      reminder: "14 Days Before",
      method: "Website",
      status: "Failed",
    },
  ]);

  const filteredReminders = reminders.filter((item) => {
    const matchesSearch =
      item.student.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.scholarship.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      filterStatus === "All" || item.status === filterStatus;

    return matchesSearch && matchesStatus;
  });

  const total = reminders.length;
  const sent = reminders.filter((r) => r.status === "Sent").length;
  const scheduled = reminders.filter((r) => r.status === "Scheduled").length;
  const failed = reminders.filter((r) => r.status === "Failed").length;

  const handleSettingChange = (key) => {
    setReminderSettings((previous) => ({
      ...previous,
      [key]: !previous[key],
    }));
  };

  const saveReminderSettings = () => {
    localStorage.setItem(
      "scholarspot_reminder_settings",
      JSON.stringify(reminderSettings)
    );

    setSettingsOpen(false);
    alert("Reminder settings saved successfully!");
  };

  return (
    <div className="admin-notifications-page">

      {/* Page Header */}

      <div className="admin-notifications-header">
        <div>
          <span className="admin-notifications-eyebrow">
            COMMUNICATION MANAGEMENT
          </span>

          <h1>Notifications & Reminders</h1>

          <p>
            Monitor scholarship deadline reminders and delivery status.
          </p>
        </div>

        <button
          className="reminder-settings-btn"
          onClick={() => setSettingsOpen(true)}
        >
          <Settings size={17} />
          Reminder Settings
        </button>
      </div>

      {/* Statistics */}

      <div className="reminder-stats-grid">

        <div className="reminder-stat-card">
          <div className="reminder-stat-icon blue">
            <Bell size={21} />
          </div>

          <div>
            <p>Total Reminders</p>
            <h2>{total}</h2>
          </div>
        </div>

        <div className="reminder-stat-card">
          <div className="reminder-stat-icon green">
            <CheckCircle2 size={21} />
          </div>

          <div>
            <p>Sent</p>
            <h2>{sent}</h2>
          </div>
        </div>

        <div className="reminder-stat-card">
          <div className="reminder-stat-icon orange">
            <Clock size={21} />
          </div>

          <div>
            <p>Scheduled</p>
            <h2>{scheduled}</h2>
          </div>
        </div>

        <div className="reminder-stat-card">
          <div className="reminder-stat-icon red">
            <AlertCircle size={21} />
          </div>

          <div>
            <p>Failed</p>
            <h2>{failed}</h2>
          </div>
        </div>

      </div>

      {/* Automatic Reminder Schedule */}

      <div className="reminder-schedule-card">

        <div className="reminder-section-heading">
          <div>
            <h2>Automatic Reminder Schedule</h2>
            <p>
              Configured reminder intervals before scholarship deadlines.
            </p>
          </div>

          <CalendarDays size={23} />
        </div>

        <div className="reminder-intervals">

          <div className="reminder-interval">
            <h3>14 Days</h3>
            <p>First reminder</p>
            <span>{reminderSettings.day14 ? "Enabled" : "Disabled"}</span>
          </div>

          <div className="reminder-interval">
            <h3>7 Days</h3>
            <p>Second reminder</p>
            <span>{reminderSettings.day7 ? "Enabled" : "Disabled"}</span>
          </div>

          <div className="reminder-interval">
            <h3>2 Days</h3>
            <p>Final reminder</p>
            <span>{reminderSettings.day2 ? "Enabled" : "Disabled"}</span>
          </div>

        </div>
      </div>

      {/* Reminder History */}

      <div className="reminder-history-card">

        <div className="reminder-history-header">
          <div>
            <h2>Reminder History</h2>
            <p>
              View and monitor scholarship reminder activity.
            </p>
          </div>
        </div>

        <div className="reminder-filters">

          <div className="reminder-search">
            <Search size={18} />

            <input
              type="text"
              placeholder="Search student or scholarship..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
          >
            <option value="All">All Status</option>
            <option value="Sent">Sent</option>
            <option value="Scheduled">Scheduled</option>
            <option value="Failed">Failed</option>
          </select>

        </div>

        <div className="reminder-table-wrapper">

          <table className="reminder-table">

            <thead>
              <tr>
                <th>Student</th>
                <th>Scholarship</th>
                <th>Deadline</th>
                <th>Reminder</th>
                <th>Method</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {filteredReminders.length > 0 ? (
                filteredReminders.map((item) => (
                  <tr key={item.id}>

                    <td className="reminder-student">
                      {item.student}
                    </td>

                    <td>{item.scholarship}</td>

                    <td>
                      {new Date(
                        `${item.deadline}T00:00:00`
                      ).toLocaleDateString("en-IN")}
                    </td>

                    <td>{item.reminder}</td>

                    <td>
                      <span className="reminder-method">
                        {item.method === "Email" ? (
                          <Mail size={15} />
                        ) : (
                          <Bell size={15} />
                        )}

                        {item.method}
                      </span>
                    </td>

                    <td>
                      <span
                        className={`reminder-status ${item.status.toLowerCase()}`}
                      >
                        {item.status}
                      </span>
                    </td>

                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="reminder-empty">
                    No reminders found.
                  </td>
                </tr>
              )}
            </tbody>

          </table>

        </div>
      </div>

      {/* Reminder Settings Modal */}

      {settingsOpen && (
        <div
          className="reminder-settings-overlay"
          onClick={() => setSettingsOpen(false)}
        >
          <div
            className="reminder-settings-modal"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="reminder-settings-header">

              <div>
                <h2>Reminder Settings</h2>
                <p>
                  Configure scholarship deadline notifications.
                </p>
              </div>

              <button
                className="reminder-close-btn"
                onClick={() => setSettingsOpen(false)}
                aria-label="Close settings"
              >
                <X size={20} />
              </button>

            </div>

            <div className="reminder-settings-content">

              <h3>Reminder Intervals</h3>

              {[
                ["day14", "14 days before deadline"],
                ["day7", "7 days before deadline"],
                ["day2", "2 days before deadline"],
              ].map(([key, label]) => (
                <label className="reminder-setting-row" key={key}>
                  <span>{label}</span>

                  <input
                    type="checkbox"
                    checked={reminderSettings[key]}
                    onChange={() => handleSettingChange(key)}
                  />
                </label>
              ))}

              <h3>Notification Methods</h3>

              {[
                ["email", "Email Notifications"],
                ["website", "Website Notifications"],
              ].map(([key, label]) => (
                <label className="reminder-setting-row" key={key}>
                  <span>{label}</span>

                  <input
                    type="checkbox"
                    checked={reminderSettings[key]}
                    onChange={() => handleSettingChange(key)}
                  />
                </label>
              ))}

            </div>

            <div className="reminder-settings-actions">

              <button
                className="reminder-cancel-btn"
                onClick={() => setSettingsOpen(false)}
              >
                Cancel
              </button>

              <button
                className="reminder-save-btn"
                onClick={saveReminderSettings}
              >
                Save Settings
              </button>

            </div>

          </div>
        </div>
      )}

    </div>
  );
}

export default AdminNotifications;
