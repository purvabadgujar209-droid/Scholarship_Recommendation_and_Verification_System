
import { useState } from "react";

import {
  Pencil,
  ShieldCheck,
  GraduationCap,
  Wallet,
  Save,
  UserRound
} from "lucide-react";

import "./Profile.css";

const initialProfile = {
  fullName: "Aarav Sharma",
  dateOfBirth: "14-08-2002",
  email: "aarav.sharma@gmail.com",
  category: "OBC",
  domicileState: "",
  accountRole: "Student",
  course: "Master of Computer Applications",
  specialization: "Software Development",
  academicScore: "78.4",
  institution: "Savitribai Phule Pune University",
  annualIncome: "300000"
};

function ProfileField({
  label,
  name,
  value,
  onChange,
  isEditing,
  required = false,
  type = "text"
}) {
  return (
    <div className="profile-field">
      <label htmlFor={name}>
        {label}
        {required && <span className="required"> Required</span>}
      </label>

      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        readOnly={!isEditing}
        required={required}
        placeholder="Add this information"
        className={required && !value ? "missing-field" : ""}
      />
    </div>
  );
}

function Profile() {
  const [profile, setProfile] = useState(initialProfile);
  const [isEditing, setIsEditing] = useState(false);
  const [message, setMessage] = useState("");

  const initials = profile.fullName
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() || "")
    .join("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setProfile((prev) => ({
      ...prev,
      [name]: value
    }));

    setMessage("");
  };

  const handleSave = (e) => {
    e.preventDefault();

    setIsEditing(false);
    setMessage("Profile updated successfully!");
  };

  const handleCancel = () => {
    setProfile(initialProfile);
    setIsEditing(false);
    setMessage("");
  };

  return (
    <div className="profile-page">
      <div className="profile-content">

        {/* PAGE HEADING */}

        <div className="profile-heading">
          <div>
            <span>YOUR PROFILE</span>
            <h1>Profile information</h1>
            <p>
              Keep your details current for accurate
              eligibility checks.
            </p>
          </div>

          <button
            className="edit-profile-btn"
            onClick={() => {
              setIsEditing(!isEditing);
              setMessage("");
            }}
          >
            {isEditing ? "Cancel editing" : "Edit profile"}
            <Pencil size={18} />
          </button>
        </div>

        {message && (
          <p className="profile-message">{message}</p>
        )}

        <div className="profile-layout">

          {/* LEFT PROFILE CARD */}

          <aside className="profile-summary">
            <div className="profile-avatar">
              {initials || "S"}
            </div>

            <h2>{profile.fullName}</h2>

            <p>{profile.email}</p>

            <span className="student-badge">
              Student account
            </span>

            <hr />

            <a href="#personal-information">
              Personal information
            </a>

            <a href="#academic-information">
              Academic information
            </a>

            <a href="#financial-information">
              Financial information
            </a>

            <div className="privacy-box">
              <ShieldCheck size={19} />

              <div>
                <strong>Your privacy matters</strong>
                <p>
                  Your profile is used only for recommendation
                  and eligibility guidance.
                </p>
              </div>
            </div>
          </aside>

          {/* RIGHT PROFILE DETAILS */}

          <form
            className="profile-details"
            onSubmit={handleSave}
          >

            {/* PERSONAL INFORMATION */}

            <section
              className="profile-card"
              id="personal-information"
            >
              <div className="section-heading">
                <div>
                  <h2>Personal information</h2>
                  <p>Your identity and contact details</p>
                </div>

                <UserRound />
              </div>

              <div className="profile-fields">
                <ProfileField
                  label="Full name"
                  name="fullName"
                  value={profile.fullName}
                  onChange={handleChange}
                  isEditing={isEditing}
                />

                <ProfileField
                  label="Date of birth"
                  name="dateOfBirth"
                  value={profile.dateOfBirth}
                  onChange={handleChange}
                  isEditing={isEditing}
                />

                <ProfileField
                  label="Email address"
                  name="email"
                  value={profile.email}
                  onChange={handleChange}
                  isEditing={isEditing}
                />

                <ProfileField
                  label="Category"
                  name="category"
                  value={profile.category}
                  onChange={handleChange}
                  isEditing={isEditing}
                />

                <ProfileField
                  label="Domicile state"
                  name="domicileState"
                  value={profile.domicileState}
                  onChange={handleChange}
                  isEditing={isEditing}
                  required
                />

                <ProfileField
                  label="Account role"
                  name="accountRole"
                  value={profile.accountRole}
                  onChange={handleChange}
                  isEditing={isEditing}
                />
              </div>
            </section>

            {/* ACADEMIC INFORMATION */}

            <section
              className="profile-card"
              id="academic-information"
            >
              <div className="section-heading">
                <div>
                  <h2>Academic information</h2>
                  <p>Your current education details</p>
                </div>

                <GraduationCap />
              </div>

              <div className="profile-fields">
                <ProfileField
                  label="Course"
                  name="course"
                  value={profile.course}
                  onChange={handleChange}
                  isEditing={isEditing}
                />

                <ProfileField
                  label="Specialization"
                  name="specialization"
                  value={profile.specialization}
                  onChange={handleChange}
                  isEditing={isEditing}
                />

                <ProfileField
                  label="Academic score"
                  name="academicScore"
                  value={profile.academicScore}
                  onChange={handleChange}
                  isEditing={isEditing}
                />

                <ProfileField
                  label="Institution"
                  name="institution"
                  value={profile.institution}
                  onChange={handleChange}
                  isEditing={isEditing}
                />
              </div>
            </section>

            {/* FINANCIAL INFORMATION */}

            <section
              className="profile-card"
              id="financial-information"
            >
              <div className="section-heading">
                <div>
                  <h2>Financial information</h2>
                  <p>Used only for eligibility comparison</p>
                </div>

                <Wallet />
              </div>

              <ProfileField
                label="Annual family income (₹)"
                name="annualIncome"
                value={profile.annualIncome}
                onChange={handleChange}
                isEditing={isEditing}
                type="number"
              />

              <p className="income-caption">
                Current value: ₹
                {Number(profile.annualIncome || 0).toLocaleString("en-IN")}
              </p>
            </section>

            {/* SAVE BUTTONS */}

            {isEditing && (
              <div className="profile-actions">
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={handleCancel}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="save-btn"
                >
                  <Save size={17} />
                  Save changes
                </button>
              </div>
            )}

          </form>
        </div>
      </div>
    </div>
  );
}

export default Profile;
