
import { useMemo, useState } from "react";

import {
  Search,
  Users,
  UserCheck,
  UserX,
  Eye,
  X,
} from "lucide-react";

import "./ManageStudents.css";

const sampleStudents = [
  {
    id: 1,
    name: "Aarav Sharma",
    email: "aarav@example.com",
    phone: "9876543210",
    education: "Undergraduate",
    institution: "Pune University",
    state: "Maharashtra",
    status: "Active",
  },
  {
    id: 2,
    name: "Priya Patil",
    email: "priya@example.com",
    phone: "9876543211",
    education: "Postgraduate",
    institution: "Mumbai University",
    state: "Maharashtra",
    status: "Active",
  },
  {
    id: 3,
    name: "Rahul Verma",
    email: "rahul@example.com",
    phone: "9876543212",
    education: "Undergraduate",
    institution: "Delhi University",
    state: "Delhi",
    status: "Inactive",
  },
  {
    id: 4,
    name: "Sneha Joshi",
    email: "sneha@example.com",
    phone: "9876543213",
    education: "School",
    institution: "ABC School",
    state: "Karnataka",
    status: "Active",
  },
  {
    id: 5,
    name: "Karan Mehta",
    email: "karan@example.com",
    phone: "9876543214",
    education: "Postgraduate",
    institution: "Savitribai Phule Pune University",
    state: "Maharashtra",
    status: "Inactive",
  },
];

function ManageStudents() {
  const [students, setStudents] = useState(() => {
    const saved = localStorage.getItem("scholarspot_admin_students");
    return saved ? JSON.parse(saved) : sampleStudents;
  });

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedStudent, setSelectedStudent] = useState(null);

  const activeCount = students.filter(
    (student) => student.status === "Active"
  ).length;

  const inactiveCount = students.filter(
    (student) => student.status === "Inactive"
  ).length;

  const filteredStudents = useMemo(() => {
    return students.filter((student) => {
      const search = searchTerm.toLowerCase();

      const matchesSearch =
        student.name.toLowerCase().includes(search) ||
        student.email.toLowerCase().includes(search) ||
        student.institution.toLowerCase().includes(search);

      const matchesStatus =
        statusFilter === "All" ||
        student.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [students, searchTerm, statusFilter]);

  const toggleStudentStatus = (id) => {
    const updatedStudents = students.map((student) =>
      student.id === id
        ? {
            ...student,
            status:
              student.status === "Active" ? "Inactive" : "Active",
          }
        : student
    );

    setStudents(updatedStudents);

    localStorage.setItem(
      "scholarspot_admin_students",
      JSON.stringify(updatedStudents)
    );

    if (selectedStudent?.id === id) {
      setSelectedStudent(
        updatedStudents.find((student) => student.id === id)
      );
    }
  };

  return (
    <div className="manage-students-page">

      {/* Page Heading */}
      <div className="students-page-heading">
        <div>
          <h1>Manage Students</h1>
          <p>View and manage students registered on ScholarSpot.</p>
        </div>
      </div>

      {/* Statistics */}
      <div className="students-stats-grid">

        <div className="students-stat-card">
          <div className="students-stat-icon blue">
            <Users size={23} />
          </div>
          <div>
            <p>Total Students</p>
            <h2>{students.length}</h2>
          </div>
        </div>

        <div className="students-stat-card">
          <div className="students-stat-icon green">
            <UserCheck size={23} />
          </div>
          <div>
            <p>Active Students</p>
            <h2>{activeCount}</h2>
          </div>
        </div>

        <div className="students-stat-card">
          <div className="students-stat-icon red">
            <UserX size={23} />
          </div>
          <div>
            <p>Inactive Students</p>
            <h2>{inactiveCount}</h2>
          </div>
        </div>

      </div>

      {/* Student Table */}
      <section className="students-management-card">

        <div className="students-table-heading">
          <div>
            <h2>Registered Students</h2>
            <p>Student accounts and their current status.</p>
          </div>

          <span className="students-record-count">
            {filteredStudents.length} records
          </span>
        </div>

        {/* Search and Filter */}
        <div className="students-filters">

          <div className="students-search">
            <Search size={19} />

            <input
              type="text"
              placeholder="Search by name, email or institution..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />
          </div>

          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
          >
            <option value="All">All Students</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>

        </div>

        {/* Table */}
        <div className="students-table-wrapper">
          <table className="students-management-table">

            <thead>
              <tr>
                <th>Student</th>
                <th>Email</th>
                <th>Education</th>
                <th>Institution</th>
                <th>State</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredStudents.length > 0 ? (
                filteredStudents.map((student) => (
                  <tr key={student.id}>

                    <td className="student-name-cell">
                      {student.name}
                    </td>

                    <td>{student.email}</td>
                    <td>{student.education}</td>
                    <td>{student.institution}</td>
                    <td>{student.state}</td>

                    <td>
                      <span
                        className={`student-status ${student.status.toLowerCase()}`}
                      >
                        {student.status}
                      </span>
                    </td>

                    <td>
                      <div className="student-action-buttons">

                        <button
                          title="View details"
                          onClick={() => setSelectedStudent(student)}
                        >
                          <Eye size={17} />
                        </button>

                        <button
                          title={
                            student.status === "Active"
                              ? "Deactivate student"
                              : "Activate student"
                          }
                          className={
                            student.status === "Active"
                              ? "deactivate-student-btn"
                              : "activate-student-btn"
                          }
                          onClick={() => toggleStudentStatus(student.id)}
                        >
                          {student.status === "Active"
                            ? <UserX size={17} />
                            : <UserCheck size={17} />}
                        </button>

                      </div>
                    </td>

                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="no-students">
                    No students found.
                  </td>
                </tr>
              )}
            </tbody>

          </table>
        </div>
      </section>

      {/* Student Details Modal */}
      {selectedStudent && (
        <div
          className="student-modal-overlay"
          onClick={() => setSelectedStudent(null)}
        >
          <div
            className="student-details-modal"
            onClick={(event) => event.stopPropagation()}
          >

            <div className="student-modal-heading">
              <h2>Student Details</h2>

              <button onClick={() => setSelectedStudent(null)}>
                <X size={21} />
              </button>
            </div>

            <div className="student-profile-initial">
              {selectedStudent.name.charAt(0)}
            </div>

            <h3>{selectedStudent.name}</h3>
            <p className="student-modal-email">
              {selectedStudent.email}
            </p>

            <div className="student-modal-details">
              <p><strong>Phone:</strong> {selectedStudent.phone}</p>
              <p><strong>Education:</strong> {selectedStudent.education}</p>
              <p><strong>Institution:</strong> {selectedStudent.institution}</p>
              <p><strong>State:</strong> {selectedStudent.state}</p>
              <p><strong>Status:</strong> {selectedStudent.status}</p>
            </div>

            <button
              className="student-modal-close-btn"
              onClick={() => setSelectedStudent(null)}
            >
              Close
            </button>

          </div>
        </div>
      )}

    </div>
  );
}

export default ManageStudents;
