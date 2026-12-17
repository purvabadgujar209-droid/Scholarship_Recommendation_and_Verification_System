
import { useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  UserRound,
  Search,
  Sparkles,
  Award,
  CircleCheck,
  Settings,
  LogOut,
  Bell,
  ChevronDown,
  CalendarDays,
  Clock,
  ShieldCheck,
  GraduationCap,
  ArrowRight,
  Menu,
  X
} from "lucide-react";

import { useState } from "react";
import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState("");

  const scholarships = [
    {
      initial: "M",
      name: "Central Sector Scholarship",
      organization: "Ministry of Education, Government of India",
      amount: "₹20,000 / year",
      deadline: "31 Dec 2026",
      match: "100%",
      color: "blue"
    },
    {
      initial: "H",
      name: "HDFC Bank Parivartan ECSS",
      organization: "HDFC Bank",
      amount: "Up to ₹75,000",
      deadline: "15 Jan 2027",
      match: "86%",
      color: "green"
    },
    {
      initial: "G",
      name: "Post Matric Scholarship",
      organization: "Government of Maharashtra",
      amount: "Up to ₹50,000",
      deadline: "20 Dec 2026",
      match: "78%",
      color: "purple"
    }
  ];

  const reminders = [
    {
      day: "31",
      month: "Dec",
      name: "Central Sector Scholarship",
      remaining: "14 days remaining",
      status: "Scheduled",
      color: "red"
    },
    {
      day: "15",
      month: "Jan",
      name: "HDFC Bank Parivartan ECSS",
      remaining: "29 days remaining",
      status: "Pending",
      color: "blue"
    },
    {
      day: "20",
      month: "Dec",
      name: "Post Matric Scholarship",
      remaining: "3 days remaining",
      status: "Pending",
      color: "blue"
    }
  ];

  const handleLogout = () => {
    navigate("/login");
  };

  const filteredScholarships = scholarships.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="dashboard-layout">

      {/* MOBILE MENU BUTTON */}
      <button
        className="mobile-menu-button"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? <X /> : <Menu />}
      </button>

      {/* SIDEBAR */}
      <aside className={`dashboard-sidebar ${menuOpen ? "sidebar-open" : ""}`}>

        <div className="dashboard-brand">
          <span className="dashboard-brand-icon">
            <Award size={25} />
          </span>
          <span>
            Scholar<span>Spot</span>
          </span>
        </div>

        <p className="sidebar-label">STUDENT PORTAL</p>

        <nav className="sidebar-navigation">

          <a href="#dashboard" className="sidebar-link active">
            <LayoutDashboard />
            <span>Dashboard</span>
          </a>

          <a href="#profile" className="sidebar-link">
            <UserRound />
            <span>My Profile</span>
          </a>

          <a href="#recommendations" className="sidebar-link">
            <Search />
            <span>Explore Scholarships</span>
          </a>

          <a href="#recommendations" className="sidebar-link">
            <Sparkles />
            <span>Recommended Scholarships</span>
          </a>

          <a href="#saved" className="sidebar-link">
            <Award />
            <span>Saved Scholarships</span>
          </a>

          <a href="#eligibility" className="sidebar-link">
            <CircleCheck />
            <span>Eligibility Analysis</span>
          </a>

          <a href="#settings" className="sidebar-link">
            <Settings />
            <span>Settings</span>
          </a>

          <button
            className="sidebar-link logout-link"
            onClick={handleLogout}
          >
            <LogOut />
            <span>Logout</span>
          </button>

        </nav>

        <div className="sidebar-bottom">
          <ShieldCheck size={17} />
          <span>Verified scholarship information</span>
        </div>

      </aside>

      {/* MAIN AREA */}
      <main className="dashboard-main">

        {/* TOP NAVBAR */}
        <header className="dashboard-topbar">

          <div className="dashboard-search">
            <Search size={19} />
            <input
              type="text"
              placeholder="Search scholarships..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="topbar-right">

            <button className="notification-button">
              <Bell size={22} />
              <span className="notification-dot"></span>
            </button>

            <div className="student-account">
              <div className="student-avatar">AS</div>

              <div className="student-details">
                <strong>Aarav Sharma</strong>
                <span>MCA Student</span>
              </div>

              <ChevronDown size={17} />
            </div>

          </div>

        </header>

        {/* DASHBOARD CONTENT */}
        <div className="dashboard-content" id="dashboard">

          {/* WELCOME */}
          <section className="welcome-section">

            <span className="welcome-date">
              MONDAY, 08 DECEMBER
            </span>

            <h1>Welcome back, Aarav!</h1>

            <p>
              Here's what's happening with your scholarship journey.
            </p>

          </section>

          {/* STATISTICS */}
          <section className="stats-grid">

            <div className="stat-card">
              <div className="stat-icon blue-bg">
                <Sparkles />
              </div>
              <div>
                <span>Recommended</span>
                <h2>5</h2>
                <small>Personalized matches</small>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon green-bg">
                <CircleCheck />
              </div>
              <div>
                <span>Eligible</span>
                <h2>3</h2>
                <small>Based on your profile</small>
              </div>
            </div>

            <div className="stat-card" id="saved">
              <div className="stat-icon yellow-bg">
                <Award />
              </div>
              <div>
                <span>Saved</span>
                <h2>1</h2>
                <small>Tracked opportunities</small>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon purple-bg">
                <CalendarDays />
              </div>
              <div>
                <span>Upcoming deadlines</span>
                <h2>4</h2>
                <small>Open reminders from the bell</small>
              </div>
            </div>

          </section>

          {/* RECOMMENDATIONS + PROFILE */}
          <section className="dashboard-columns">

            <div className="dashboard-card recommendations-card" id="recommendations">

              <div className="card-heading">
                <div>
                  <h3>Top recommendations</h3>
                  <p>Scholarships ranked for your profile</p>
                </div>

                <a href="#recommendations">
                  View all <ArrowRight size={17} />
                </a>
              </div>

              <div className="scholarship-list">

                {filteredScholarships.length > 0 ? (
                  filteredScholarships.map((item, index) => (
                    <div className="scholarship-item" key={item.name}>

                      <div className={`scholarship-logo ${item.color}`}>
                        {item.initial}
                      </div>

                      <div className="scholarship-info">

                        <span className="recommend-label">
                          #{index + 1} RECOMMENDED
                        </span>

                        <h4>{item.name}</h4>
                        <p>{item.organization}</p>

                        <div className="scholarship-meta">
                          <strong>{item.amount}</strong>
                          <span>
                            <CalendarDays size={15} />
                            {item.deadline}
                          </span>
                        </div>

                      </div>

                      <div className="match-percentage">
                        <strong>{item.match}</strong>
                        <span>match</span>
                      </div>

                    </div>
                  ))
                ) : (
                  <p className="no-results">
                    No scholarships found.
                  </p>
                )}

              </div>

            </div>

            {/* PROFILE STRENGTH */}
            <div className="dashboard-card profile-card" id="profile">

              <div className="card-heading">
                <div>
                  <h3>Profile strength</h3>
                  <p>More details mean better matches</p>
                </div>

                <span className="attention-badge">
                  Needs attention
                </span>
              </div>

              <div className="profile-progress">

                <div className="progress-circle">
                  <svg viewBox="0 0 120 120">
                    <circle
                      className="progress-background"
                      cx="60"
                      cy="60"
                      r="48"
                    />
                    <circle
                      className="progress-value"
                      cx="60"
                      cy="60"
                      r="48"
                    />
                  </svg>

                  <strong>75%</strong>
                </div>

                <div>
                  <h4>Almost there, Aarav!</h4>
                  <p>
                    Add your domicile state to improve
                    recommendation accuracy.
                  </p>
                </div>

              </div>

              <div className="profile-checklist" id="eligibility">

                <div>
                  <span><CircleCheck /> Personal information</span>
                  <strong className="complete-text">Complete</strong>
                </div>

                <div>
                  <span><Clock /> Domicile state</span>
                  <strong className="incomplete-text">Incomplete</strong>
                </div>

                <div>
                  <span><CircleCheck /> Annual family income</span>
                  <strong className="complete-text">Complete</strong>
                </div>

              </div>

              <button
                className="complete-profile-button"
                onClick={() => alert("Profile page will be connected next.")}
              >
                Complete my profile
              </button>

            </div>

          </section>

          {/* DEADLINES + QUICK ACTIONS */}
          <section className="dashboard-columns lower-columns">

            <div className="dashboard-card deadline-card">

              <div className="card-heading">
                <div>
                  <h3>Deadline reminders</h3>
                  <p>Saved and fully matched opportunities</p>
                </div>

                <a href="#saved">View saved</a>
              </div>

              <div className="reminder-list">

                {reminders.map((item) => (
                  <div className="reminder-item" key={item.name}>

                    <div className={`reminder-date ${item.color}`}>
                      <strong>{item.day}</strong>
                      <span>{item.month}</span>
                    </div>

                    <div className="reminder-info">
                      <h4>{item.name}</h4>
                      <p>{item.remaining}</p>
                    </div>

                    <span className={`reminder-status ${item.status.toLowerCase()}`}>
                      {item.status}
                    </span>

                  </div>
                ))}

              </div>

            </div>

            {/* QUICK ACTIONS */}
            <div className="dashboard-card quick-actions-card" id="settings">

              <div className="card-heading">
                <div>
                  <h3>Quick actions</h3>
                  <p>Continue where you left off</p>
                </div>
              </div>

              <button
                className="quick-action"
                onClick={() => alert("Scholarship exploration will be connected next.")}
              >
                <span className="quick-icon blue-bg">
                  <Search />
                </span>

                <span>
                  <strong>Find scholarships</strong>
                  <small>Browse verified opportunities</small>
                </span>

                <ArrowRight />
              </button>

              <button
                className="quick-action"
                onClick={() => alert("Eligibility analysis will be connected next.")}
              >
                <span className="quick-icon green-bg">
                  <ShieldCheck />
                </span>

                <span>
                  <strong>Check eligibility</strong>
                  <small>Review profile comparisons</small>
                </span>

                <ArrowRight />
              </button>

              <button
                className="quick-action"
                onClick={() => alert("Your profile page will be connected next.")}
              >
                <span className="quick-icon purple-bg">
                  <GraduationCap />
                </span>

                <span>
                  <strong>Update profile</strong>
                  <small>Add your academic details</small>
                </span>

                <ArrowRight />
              </button>

            </div>

          </section>

          <footer className="dashboard-footer">
            © 2026 ScholarSpot. Helping students find opportunities.
          </footer>

        </div>

      </main>

    </div>
  );
}

export default Dashboard;
