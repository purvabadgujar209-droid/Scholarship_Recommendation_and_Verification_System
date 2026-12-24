
import { useNavigate } from "react-router-dom";
import {
  Sparkles,
  CircleCheck,
  Award,
  CalendarDays,
  ArrowRight,
  Clock,
  ShieldCheck,
  GraduationCap,
  Search
} from "lucide-react";

import { useState } from "react";
import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();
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

  const filteredScholarships = scholarships.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="dashboard-content" id="dashboard">

      <section className="welcome-section">
        <span className="welcome-date">MONDAY, 08 DECEMBER</span>
        <h1>Welcome back, Aarav!</h1>
        <p>
          Here's what's happening with your scholarship journey.
        </p>
      </section>

      <section className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon blue-bg"><Sparkles /></div>
          <div>
            <span>Recommended</span>
            <h2>5</h2>
            <small>Personalized matches</small>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon green-bg"><CircleCheck /></div>
          <div>
            <span>Eligible</span>
            <h2>3</h2>
            <small>Based on your profile</small>
          </div>
        </div>

        <div className="stat-card" id="saved">
          <div className="stat-icon yellow-bg"><Award /></div>
          <div>
            <span>Saved</span>
            <h2>1</h2>
            <small>Tracked opportunities</small>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon purple-bg"><CalendarDays /></div>
          <div>
            <span>Upcoming deadlines</span>
            <h2>4</h2>
            <small>Open reminders from the bell</small>
          </div>
        </div>
      </section>

      <section className="dashboard-columns">

        <div className="dashboard-card recommendations-card" id="recommendations">
          <div className="card-heading">
            <div>
              <h3>Top recommendations</h3>
              <p>Scholarships ranked for your profile</p>
            </div>
            <button onClick={() => navigate("/recommended")}>
              View all <ArrowRight size={17} />
            </button>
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
              <p className="no-results">No scholarships found.</p>
            )}
          </div>
        </div>

        <div className="dashboard-card profile-card" id="profile">
          <div className="card-heading">
            <div>
              <h3>Profile strength</h3>
              <p>More details mean better matches</p>
            </div>
            <span className="attention-badge">Needs attention</span>
          </div>

          <div className="profile-progress">
            <div className="progress-circle">
              <svg viewBox="0 0 120 120">
                <circle className="progress-background" cx="60" cy="60" r="48" />
                <circle className="progress-value" cx="60" cy="60" r="48" />
              </svg>
              <strong>75%</strong>
            </div>

            <div>
              <h4>Almost there, Aarav!</h4>
              <p>
                Add your domicile state to improve recommendation accuracy.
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
            onClick={() => navigate("/profile")}
          >
            Complete my profile
          </button>
        </div>
      </section>

      <section className="dashboard-columns lower-columns">
        <div className="dashboard-card deadline-card">
          <div className="card-heading">
            <div>
              <h3>Deadline reminders</h3>
              <p>Saved and fully matched opportunities</p>
            </div>
            <button onClick={() => navigate("/saved")}>View saved</button>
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

        <div className="dashboard-card quick-actions-card">
          <div className="card-heading">
            <div>
              <h3>Quick actions</h3>
              <p>Continue where you left off</p>
            </div>
          </div>

          <button className="quick-action" onClick={() => navigate("/explore")}>
            <span className="quick-icon blue-bg"><Search /></span>
            <span>
              <strong>Find scholarships</strong>
              <small>Browse verified opportunities</small>
            </span>
            <ArrowRight />
          </button>

          <button className="quick-action" onClick={() => navigate("/eligibility")}>
            <span className="quick-icon green-bg"><ShieldCheck /></span>
            <span>
              <strong>Check eligibility</strong>
              <small>Review profile comparisons</small>
            </span>
            <ArrowRight />
          </button>

          <button className="quick-action" onClick={() => navigate("/profile")}>
            <span className="quick-icon purple-bg"><GraduationCap /></span>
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
  );
}

export default Dashboard;
