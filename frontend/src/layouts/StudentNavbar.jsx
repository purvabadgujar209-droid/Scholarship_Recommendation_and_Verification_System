import "./StudentNavbar.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Search,
  Bell,
  Menu,
  ChevronDown
} from "lucide-react";

import DeadlineReminder from "../components/notifications/DeadlineReminder";

function StudentNavbar({ openSidebar }) {
  const [showDeadlines, setShowDeadlines] = useState(false);

  const navigate = useNavigate();

  const handleViewDetails = (scholarship) => {
    setShowDeadlines(false);
    navigate(`/scholarship/${scholarship.id}`);
  };

  const handleGoToSaved = () => {
    setShowDeadlines(false);
    navigate("/saved");
  };

  return (
    <>
      <header className="student-navbar">

        <button
          className="student-menu-button"
          onClick={openSidebar}
          aria-label="Open navigation menu"
        >
          <Menu size={24} />
        </button>

        <div className="student-search-box">
          <Search size={19} />
          <input
            type="text"
            placeholder="Search scholarships..."
          />
        </div>

        <div className="student-navbar-right">

          <button
            className="student-notification-button"
            onClick={() => setShowDeadlines(true)}
            aria-label="Notifications"
          >
            <Bell size={22} />
            <span className="student-notification-dot"></span>
          </button>

          <div className="student-navbar-profile">
            <div className="student-navbar-avatar">
              AS
            </div>

            <div className="student-navbar-user">
              <strong>Aarav Sharma</strong>
              <span>MCA Student</span>
            </div>

            <ChevronDown size={16} />
          </div>

        </div>
      </header>

      <DeadlineReminder
        isOpen={showDeadlines}
        onClose={() => setShowDeadlines(false)}
        onViewDetails={handleViewDetails}
        onGoToSaved={handleGoToSaved}
      />
    </>
  );
}

export default StudentNavbar;
