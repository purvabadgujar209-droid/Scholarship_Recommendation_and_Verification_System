
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Search,
  Plus,
  GraduationCap,
  CheckCircle,
  Clock,
  XCircle,
  Eye,
  Pencil,
  Trash2,
  X,
} from "lucide-react";

import "./ManageScholarships.css";

const sampleScholarships = [
  {
    id: 1,
    name: "Post Matric Scholarship",
    provider: "Government of Maharashtra",
    type: "Government",
    category: "Need Based",
    level: "Undergraduate",
    amount: "₹15,000",
    deadline: "31 Dec 2026",
    status: "Active",
    description: "Financial assistance for eligible students pursuing post-matric education.",
  },
  {
    id: 2,
    name: "National Scholarship Scheme",
    provider: "Government of India",
    type: "Government",
    category: "Merit Based",
    level: "Undergraduate",
    amount: "₹20,000",
    deadline: "15 Jan 2027",
    status: "Active",
    description: "Scholarship support for students with strong academic performance.",
  },
  {
    id: 3,
    name: "Merit Excellence Scholarship",
    provider: "ABC Foundation",
    type: "Private",
    category: "Merit Based",
    level: "Postgraduate",
    amount: "₹25,000",
    deadline: "20 Dec 2026",
    status: "Pending",
    description: "Financial support for deserving postgraduate students.",
  },
  {
    id: 4,
    name: "Central Sector Scholarship",
    provider: "Ministry of Education",
    type: "Government",
    category: "Merit Based",
    level: "Undergraduate",
    amount: "₹12,000",
    deadline: "10 Nov 2026",
    status: "Expired",
    description: "Support for eligible students pursuing higher education.",
  },
  {
    id: 5,
    name: "Future Leaders Scholarship",
    provider: "Future Foundation",
    type: "Private",
    category: "Need Based",
    level: "School",
    amount: "₹10,000",
    deadline: "28 Feb 2027",
    status: "Active",
    description: "Educational assistance for school students.",
  },
];

function ManageScholarships() {
  const navigate = useNavigate();

  // Load existing records from localStorage
  const [scholarships, setScholarships] = useState(() => {
    const saved = localStorage.getItem("scholarspot_scholarships");

    return saved ? JSON.parse(saved) : sampleScholarships;
  });

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [typeFilter, setTypeFilter] = useState("All");
  const [selectedScholarship, setSelectedScholarship] = useState(null);

  // Save changes whenever scholarships are updated
  const saveScholarships = (updatedScholarships) => {
    setScholarships(updatedScholarships);

    localStorage.setItem(
      "scholarspot_scholarships",
      JSON.stringify(updatedScholarships)
    );
  };

  // Statistics
  const totalScholarships = scholarships.length;

  const activeCount = scholarships.filter(
    (item) => item.status === "Active"
  ).length;

  const pendingCount = scholarships.filter(
    (item) => item.status === "Pending"
  ).length;

  const expiredCount = scholarships.filter(
    (item) => item.status === "Expired"
  ).length;

  // Search and filter
  const filteredScholarships = useMemo(() => {
    return scholarships.filter((item) => {
      const matchesSearch =
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.provider.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesStatus =
        statusFilter === "All" || item.status === statusFilter;

      const matchesType =
        typeFilter === "All" || item.type === typeFilter;

      return matchesSearch && matchesStatus && matchesType;
    });
  }, [scholarships, searchTerm, statusFilter, typeFilter]);

  // Delete scholarship
  const handleDelete = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this scholarship?"
    );

    if (confirmed) {
      const updatedScholarships = scholarships.filter(
        (item) => item.id !== id
      );

      saveScholarships(updatedScholarships);
    }
  };

  return (
    <div className="manage-scholarships">

      {/* Page Heading */}
      <div className="scholarships-page-heading">
        <div>
          <h1>Manage Scholarships</h1>
          <p>
            Add, view and manage scholarship records on ScholarSpot.
          </p>
        </div>

        <button
          className="add-scholarship-btn"
          onClick={() => navigate("/admin/scholarships/add")}
        >
          <Plus size={19} />
          Add Scholarship
        </button>
      </div>

      {/* Statistics */}
      <div className="scholarship-stats-grid">

        <div className="scholarship-stat-card">
          <div className="scholarship-stat-icon blue">
            <GraduationCap size={23} />
          </div>
          <div>
            <p>Total Scholarships</p>
            <h2>{totalScholarships}</h2>
          </div>
        </div>

        <div className="scholarship-stat-card">
          <div className="scholarship-stat-icon green">
            <CheckCircle size={23} />
          </div>
          <div>
            <p>Active</p>
            <h2>{activeCount}</h2>
          </div>
        </div>

        <div className="scholarship-stat-card">
          <div className="scholarship-stat-icon orange">
            <Clock size={23} />
          </div>
          <div>
            <p>Pending</p>
            <h2>{pendingCount}</h2>
          </div>
        </div>

        <div className="scholarship-stat-card">
          <div className="scholarship-stat-icon red">
            <XCircle size={23} />
          </div>
          <div>
            <p>Expired</p>
            <h2>{expiredCount}</h2>
          </div>
        </div>

      </div>

      {/* Scholarship Table */}
      <section className="scholarship-management-card">

        <div className="scholarship-table-heading">
          <div>
            <h2>All Scholarships</h2>
            <p>Manage your scholarship records here.</p>
          </div>

          <span className="scholarship-record-count">
            {filteredScholarships.length} records
          </span>
        </div>

        {/* Search and Filters */}
        <div className="scholarship-filters">

          <div className="scholarship-search">
            <Search size={19} />

            <input
              type="text"
              placeholder="Search by scholarship or provider..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />
          </div>

          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
          >
            <option value="All">All Status</option>
            <option value="Active">Active</option>
            <option value="Pending">Pending</option>
            <option value="Expired">Expired</option>
          </select>

          <select
            value={typeFilter}
            onChange={(event) => setTypeFilter(event.target.value)}
          >
            <option value="All">All Providers</option>
            <option value="Government">Government</option>
            <option value="Private">Private</option>
          </select>

        </div>

        {/* Table */}
        <div className="scholarship-table-wrapper">
          <table className="scholarship-management-table">

            <thead>
              <tr>
                <th>Scholarship</th>
                <th>Provider</th>
                <th>Category</th>
                <th>Education</th>
                <th>Amount</th>
                <th>Deadline</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredScholarships.length > 0 ? (
                filteredScholarships.map((item) => (
                  <tr key={item.id}>

                    <td className="scholarship-name-cell">
                      {item.name}
                    </td>

                    <td>{item.provider}</td>
                    <td>{item.category}</td>
                    <td>{item.level}</td>
                    <td>{item.amount}</td>
                    <td>{item.deadline}</td>

                    <td>
                      <span
                        className={`scholarship-status ${item.status.toLowerCase()}`}
                      >
                        {item.status}
                      </span>
                    </td>

                    <td>
                      <div className="scholarship-action-buttons">

                        <button
                          title="View"
                          onClick={() => setSelectedScholarship(item)}
                        >
                          <Eye size={17} />
                        </button>

                        <button
                          title="Edit"
                          onClick={() =>
                            navigate("/admin/scholarships/add", {
                              state: { scholarship: item },
                            })
                          }
                        >
                          <Pencil size={17} />
                        </button>

                        <button
                          title="Delete"
                          className="delete-scholarship-btn"
                          onClick={() => handleDelete(item.id)}
                        >
                          <Trash2 size={17} />
                        </button>

                      </div>
                    </td>

                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8" className="no-scholarships">
                    No scholarships found.
                  </td>
                </tr>
              )}
            </tbody>

          </table>
        </div>
      </section>

      {/* View Details Modal */}
      {selectedScholarship && (
        <div
          className="scholarship-modal-overlay"
          onClick={() => setSelectedScholarship(null)}
        >
          <div
            className="scholarship-view-modal"
            onClick={(event) => event.stopPropagation()}
          >

            <div className="scholarship-modal-heading">
              <h2>Scholarship Details</h2>

              <button
                onClick={() => setSelectedScholarship(null)}
              >
                <X size={21} />
              </button>
            </div>

            <h3>{selectedScholarship.name}</h3>

            <p>{selectedScholarship.description}</p>

            <div className="scholarship-modal-details">
              <p>
                <strong>Provider:</strong> {selectedScholarship.provider}
              </p>
              <p>
                <strong>Type:</strong> {selectedScholarship.type}
              </p>
              <p>
                <strong>Category:</strong> {selectedScholarship.category}
              </p>
              <p>
                <strong>Education:</strong> {selectedScholarship.level}
              </p>
              <p>
                <strong>Amount:</strong> {selectedScholarship.amount}
              </p>
              <p>
                <strong>Deadline:</strong> {selectedScholarship.deadline}
              </p>
              <p>
                <strong>Status:</strong> {selectedScholarship.status}
              </p>
            </div>

            <button
              className="scholarship-modal-close-btn"
              onClick={() => setSelectedScholarship(null)}
            >
              Close
            </button>

          </div>
        </div>
      )}

    </div>
  );
}

export default ManageScholarships;
