
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  UserRound,
  ShieldCheck,
  LogOut,
  X
} from "lucide-react";

import api from "../api/axios";
import "./Settings.css";

function Settings() {
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("profile");
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setMessage("");
  };

  // LOGOUT
  const confirmLogout = async () => {
    if (loggingOut) return;

    setLoggingOut(true);

    const refreshToken =
      localStorage.getItem("refresh") ||
      sessionStorage.getItem("refresh");

    try {
      if (refreshToken) {
        await api.post("auth/logout/", {
          refresh: refreshToken
        });
      }
    } catch (error) {
      console.error("Backend logout request failed:", error);
    } finally {
      // Clear local authentication data
      localStorage.removeItem("access");
      localStorage.removeItem("refresh");
      localStorage.removeItem("user");

      sessionStorage.removeItem("access");
      sessionStorage.removeItem("refresh");
      sessionStorage.removeItem("user");

      setShowLogoutModal(false);
      setLoggingOut(false);

      navigate("/login", { replace: true });
    }
  };

  // CHANGE PASSWORD
  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    setMessage("");

    if (newPassword.length < 8) {
      setMessage(
        "New password must contain at least 8 characters."
      );
      return;
    }

    if (newPassword !== confirmPassword) {
      setMessage(
        "New password and confirm password do not match."
      );
      return;
    }

    setMessage(
      "Password validation successful. Password updating is not available yet because the backend change-password API has not been provided."
    );
  };

  return (
    <div className="settings-page">

      <section className="settings-content">

        {/* HEADING */}
        <div className="settings-heading">
          <span className="settings-eyebrow">
            ACCOUNT
          </span>

          <h1>Settings</h1>

          <p>
            Manage your profile, password, or account session.
          </p>
        </div>

        {/* SETTINGS LAYOUT */}
        <div className="settings-layout">

          {/* LEFT OPTIONS */}
          <div className="settings-options">

            <button
              className={`settings-option ${
                activeTab === "profile" ? "selected" : ""
              }`}
              onClick={() => handleTabChange("profile")}
            >
              <UserRound size={22} />
              <span>Profile</span>
            </button>

            <button
              className={`settings-option ${
                activeTab === "password" ? "selected" : ""
              }`}
              onClick={() => handleTabChange("password")}
            >
              <ShieldCheck size={22} />
              <span>Password</span>
            </button>

            <button
              className="settings-option"
              onClick={() => setShowLogoutModal(true)}
            >
              <LogOut size={22} />
              <span>Logout</span>
            </button>

          </div>

          {/* RIGHT PANEL */}
          <div className="settings-panel">

            {/* PROFILE TAB */}
            {activeTab === "profile" && (
              <div className="settings-profile-content">

                <h2>Profile</h2>

                <p>
                  View and update the information used for recommendations.
                </p>

                <button
                  className="settings-primary-button"
                  onClick={() => navigate("/profile")}
                >
                  Open My Profile
                </button>

              </div>
            )}

            {/* PASSWORD TAB */}
            {activeTab === "password" && (
              <div className="settings-password-content">

                <h2>Change password</h2>

                <p>
                  Use at least 8 characters for your new password.
                </p>

                <form
                  className="settings-password-form"
                  onSubmit={handlePasswordSubmit}
                >

                  <div className="settings-form-group">
                    <label htmlFor="currentPassword">
                      Current Password
                    </label>

                    <input
                      type="password"
                      id="currentPassword"
                      value={currentPassword}
                      onChange={(e) =>
                        setCurrentPassword(e.target.value)
                      }
                      autoComplete="current-password"
                      required
                    />
                  </div>

                  <div className="settings-form-group">
                    <label htmlFor="newPassword">
                      New Password
                    </label>

                    <input
                      type="password"
                      id="newPassword"
                      value={newPassword}
                      onChange={(e) =>
                        setNewPassword(e.target.value)
                      }
                      minLength={8}
                      autoComplete="new-password"
                      required
                    />
                  </div>

                  <div className="settings-form-group">
                    <label htmlFor="confirmPassword">
                      Confirm New Password
                    </label>

                    <input
                      type="password"
                      id="confirmPassword"
                      value={confirmPassword}
                      onChange={(e) =>
                        setConfirmPassword(e.target.value)
                      }
                      minLength={8}
                      autoComplete="new-password"
                      required
                    />
                  </div>

                  {message && (
                    <div className="settings-password-message">
                      {message}
                    </div>
                  )}

                  <button
                    type="submit"
                    className="settings-primary-button"
                  >
                    Validate Password
                  </button>

                </form>

              </div>
            )}

          </div>

        </div>
      </section>

      {/* LOGOUT MODAL */}
      {showLogoutModal && (
        <div
          className="settings-modal-overlay"
          onClick={() => {
            if (!loggingOut) setShowLogoutModal(false);
          }}
        >

          <div
            className="settings-logout-modal"
            onClick={(e) => e.stopPropagation()}
          >

            <button
              className="settings-modal-close"
              onClick={() => setShowLogoutModal(false)}
              aria-label="Close logout confirmation"
              disabled={loggingOut}
            >
              <X size={22} />
            </button>

            <span className="settings-modal-eyebrow">
              ACCOUNT
            </span>

            <h2>
              Are you sure you want to log out?
            </h2>

            <div className="settings-modal-actions">

              <button
                className="settings-cancel-button"
                onClick={() => setShowLogoutModal(false)}
                disabled={loggingOut}
              >
                Cancel
              </button>

              <button
                className="settings-confirm-button"
                onClick={confirmLogout}
                disabled={loggingOut}
              >
                {loggingOut ? "Logging out..." : "Logout"}
              </button>

            </div>

          </div>
        </div>
      )}

    </div>
  );
}

export default Settings;
