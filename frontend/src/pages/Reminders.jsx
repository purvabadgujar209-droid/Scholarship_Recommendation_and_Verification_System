
import { useEffect, useState } from "react";
import {
  Bell,
  CalendarDays,
  Clock,
  GraduationCap,
  RefreshCw,
  AlertCircle,
} from "lucide-react";

import api from "../api/axios";
import "./Reminders.css";

function formatDate(value) {
  if (!value) return "Date not available";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return value;

  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function Reminders() {
  const [reminders, setReminders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchReminders = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("reminders/");
      const data = response.data;

      const reminderList = Array.isArray(data)
        ? data
        : data?.reminders || data?.results || [];

      setReminders(reminderList);
    } catch (err) {
      setError(
        err.response?.data?.detail ||
        err.response?.data?.message ||
        "Unable to load reminders. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReminders();
  }, []);

  return (
    <div className="reminders-page">
      <div className="reminders-header">
        <div>
          <span className="reminders-eyebrow">
            STAY UPDATED
          </span>
          <h1>My Reminders</h1>
          <p>
            Keep track of important scholarship deadlines.
          </p>
        </div>

        <div className="reminders-header-icon">
          <Bell size={25} />
        </div>
      </div>

      <div className="reminders-summary">
        <div className="reminders-summary-icon">
          <Bell size={22} />
        </div>

        <div>
          <h2>{reminders.length}</h2>
          <p>Total reminders</p>
        </div>
      </div>

      {loading ? (
        <div className="reminders-message">
          <RefreshCw className="reminders-spinner" size={25} />
          <p>Loading your reminders...</p>
        </div>
      ) : error ? (
        <div className="reminders-message reminders-error">
          <AlertCircle size={25} />
          <p>{error}</p>
          <button onClick={fetchReminders}>
            Try Again
          </button>
        </div>
      ) : reminders.length === 0 ? (
        <div className="reminders-empty">
          <Bell size={38} />
          <h3>No reminders yet</h3>
          <p>
            Your scholarship deadline reminders will appear here
            when they are available.
          </p>
        </div>
      ) : (
        <div className="reminders-list">
          {reminders.map((reminder, index) => {
            const scholarship =
              reminder.scholarship || reminder;

            const scholarshipName =
              scholarship.scholarship_name ||
              scholarship.name ||
              reminder.title ||
              "Scholarship reminder";

            const provider =
              scholarship.provider_name ||
              scholarship.provider ||
              "";

            const reminderDate =
              reminder.reminder_date ||
              reminder.scheduled_for ||
              reminder.remind_at ||
              reminder.date;

            const deadline =
              reminder.deadline ||
              scholarship.deadline;

            const status =
              reminder.status ||
              reminder.reminder_status ||
              "Status unavailable";

            return (
              <div
                className="reminder-card"
                key={reminder.id || reminder.reminder_id || index}
              >
                <div className="reminder-card-icon">
                  <GraduationCap size={23} />
                </div>

                <div className="reminder-card-content">
                  <div className="reminder-card-top">
                    <div>
                      <h3>{scholarshipName}</h3>
                      {provider && <p>{provider}</p>}
                    </div>

                    <span className="reminder-status">
                      {status.replaceAll("_", " ")}
                    </span>
                  </div>

                  <div className="reminder-details">
                    <span>
                      <CalendarDays size={16} />
                      Reminder: {formatDate(reminderDate)}
                    </span>

                    <span>
                      <Clock size={16} />
                      Deadline: {formatDate(deadline)}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default Reminders;
