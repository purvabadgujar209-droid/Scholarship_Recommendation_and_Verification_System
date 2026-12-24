
import { useEffect, useState } from "react";
import {
  Settings,
  User,
  Bell,
  Globe,
  Save,
  RotateCcw,
} from "lucide-react";

import "./AdminSettings.css";

const STORAGE_KEY = "scholarspot_admin_settings";

const defaultSettings = {
  adminName: "Administrator",
  adminEmail: "admin@scholarspot.com",
  platformName: "ScholarSpot",
  supportEmail: "support@scholarspot.com",
  emailNotifications: true,
  applicationAlerts: true,
  scholarshipAlerts: true,
};

function AdminSettings() {
  const [settings, setSettings] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved
        ? { ...defaultSettings, ...JSON.parse(saved) }
        : defaultSettings;
    } catch {
      return defaultSettings;
    }
  });

  const [message, setMessage] = useState("");

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
  }, [settings]);

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;

    setSettings((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value,
    }));

    setMessage("");
  };

  const handleSave = (event) => {
    event.preventDefault();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    setMessage("Settings saved successfully.");
  };

  const handleReset = () => {
    setSettings(defaultSettings);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultSettings));
    setMessage("Settings restored to default values.");
  };

  return (
    <div className="admin-settings-page">
      <div className="admin-settings-heading">
        <div>
          <h1>Admin Settings</h1>
          <p>Manage your administrator account and platform preferences.</p>
        </div>
        <div className="admin-settings-heading-icon">
          <Settings size={24} />
        </div>
      </div>

      <form onSubmit={handleSave}>
        <section className="admin-settings-card">
          <div className="admin-settings-section-heading">
            <div className="admin-settings-section-icon">
              <User size={20} />
            </div>
            <div>
              <h2>Administrator Profile</h2>
              <p>Manage your administrator account information.</p>
            </div>
          </div>

          <div className="admin-settings-fields">
            <div className="admin-settings-field">
              <label htmlFor="adminName">Full Name</label>
              <input
                id="adminName"
                name="adminName"
                type="text"
                value={settings.adminName}
                onChange={handleChange}
                placeholder="Enter administrator name"
                required
              />
            </div>

            <div className="admin-settings-field">
              <label htmlFor="adminEmail">Email Address</label>
              <input
                id="adminEmail"
                name="adminEmail"
                type="email"
                value={settings.adminEmail}
                onChange={handleChange}
                placeholder="Enter administrator email"
                required
              />
            </div>
          </div>
        </section>

        <section className="admin-settings-card">
          <div className="admin-settings-section-heading">
            <div className="admin-settings-section-icon">
              <Globe size={20} />
            </div>
            <div>
              <h2>Platform Information</h2>
              <p>Manage the basic information displayed for your platform.</p>
            </div>
          </div>

          <div className="admin-settings-fields">
            <div className="admin-settings-field">
              <label htmlFor="platformName">Platform Name</label>
              <input
                id="platformName"
                name="platformName"
                type="text"
                value={settings.platformName}
                onChange={handleChange}
                placeholder="Enter platform name"
                required
              />
            </div>

            <div className="admin-settings-field">
              <label htmlFor="supportEmail">Support Email</label>
              <input
                id="supportEmail"
                name="supportEmail"
                type="email"
                value={settings.supportEmail}
                onChange={handleChange}
                placeholder="Enter support email"
                required
              />
            </div>
          </div>
        </section>

        <section className="admin-settings-card">
          <div className="admin-settings-section-heading">
            <div className="admin-settings-section-icon">
              <Bell size={20} />
            </div>
            <div>
              <h2>Notification Preferences</h2>
              <p>Choose which notifications you want to receive.</p>
            </div>
          </div>

          <div className="admin-notification-options">
            <label className="admin-notification-option">
              <div>
                <strong>Email Notifications</strong>
                <p>Receive general platform notifications.</p>
              </div>
              <input
                type="checkbox"
                name="emailNotifications"
                checked={settings.emailNotifications}
                onChange={handleChange}
              />
            </label>

            <label className="admin-notification-option">
              <div>
                <strong>Application Alerts</strong>
                <p>Receive alerts when students submit applications.</p>
              </div>
              <input
                type="checkbox"
                name="applicationAlerts"
                checked={settings.applicationAlerts}
                onChange={handleChange}
              />
            </label>

            <label className="admin-notification-option">
              <div>
                <strong>Scholarship Alerts</strong>
                <p>Receive alerts about scholarship updates.</p>
              </div>
              <input
                type="checkbox"
                name="scholarshipAlerts"
                checked={settings.scholarshipAlerts}
                onChange={handleChange}
              />
            </label>
          </div>
        </section>

        {message && (
          <div className="admin-settings-message" role="status">
            {message}
          </div>
        )}

        <div className="admin-settings-actions">
          <button
            type="button"
            className="admin-settings-reset-btn"
            onClick={handleReset}
          >
            <RotateCcw size={16} />
            Reset to Default
          </button>

          <button type="submit" className="admin-settings-save-btn">
            <Save size={17} />
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
}

export default AdminSettings;
