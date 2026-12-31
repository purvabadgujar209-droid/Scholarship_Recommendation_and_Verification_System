
import { useEffect, useState } from "react";

import {
  Pencil,
  ShieldCheck,
  GraduationCap,
  Wallet,
  Save,
  UserRound,
} from "lucide-react";

import api from "../api/axios";
import "./Profile.css";

const emptyProfile = {
  fullName: "",
  dateOfBirth: "",
  email: "",
  category: "",
  domicileState: "",
  accountRole: "Student",
  course: "",
  specialization: "",
  academicScore: "",
  annualIncome: "",
};

function ProfileField({
  label,
  name,
  value,
  onChange,
  isEditing,
  locked = false,
  type = "text",
  required = false,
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
        value={value ?? ""}
        onChange={onChange}
        readOnly={!isEditing || locked}
        required={required}
        placeholder="Add this information"
        className={required && !value ? "missing-field" : ""}
      />
    </div>
  );
}

function Profile() {
  const [profile, setProfile] = useState(emptyProfile);
  const [originalProfile, setOriginalProfile] = useState(emptyProfile);

  const [isEditing, setIsEditing] = useState(false);
  const [hasProfile, setHasProfile] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const formatInputDate = (value) => {
    if (!value) return "";

    const date = String(value);

    return /^\d{4}-\d{2}-\d{2}$/.test(date)
      ? date
      : "";
  };

  // LOAD PROFILE AND USER DETAILS
  useEffect(() => {
    let active = true;

    const fetchProfile = async () => {
      setLoading(true);
      setError("");

      try {
        // Fetch student profile
        const profileResponse = await api.get(
          "auth/student-profile/"
        );

        if (!active) return;

        const responseData = profileResponse.data || {};

        const profileData =
          responseData.profile || responseData;

        // Fetch logged-in user details separately
        let userData = responseData.user || {};

        try {
          const userResponse = await api.get("auth/me/");

          if (!active) return;

          userData =
            userResponse.data?.user ||
            userResponse.data ||
            userData;
        } catch (userError) {
          console.error(
            "Unable to fetch user details:",
            userError
          );

          // Use locally stored user details as fallback
          const storedUser =
            localStorage.getItem("user") ||
            sessionStorage.getItem("user");

          if (storedUser) {
            try {
              userData = {
                ...userData,
                ...JSON.parse(storedUser),
              };
            } catch {
              console.error("Invalid stored user data.");
            }
          }
        }

        if (!active) return;

        const loadedProfile = {
          fullName:
            userData.name ||
            userData.full_name ||
            [
              userData.first_name,
              userData.last_name,
            ]
              .filter(Boolean)
              .join(" ") ||
            "",

          email: userData.email || "",
          accountRole: userData.role || "Student",

          dateOfBirth: formatInputDate(profileData.dob),

          category: profileData.category || "",

          domicileState:
            profileData.domicile_state || "",

          course: profileData.course || "",

          specialization:
            profileData.specialization || "",

          academicScore:
            profileData.academic_score ?? "",

          annualIncome:
            profileData.family_income ?? "",
        };

        setProfile(loadedProfile);
        setOriginalProfile(loadedProfile);
        setHasProfile(true);

      } catch (err) {
        if (!active) return;

        console.error("Profile loading error:", err);

        if (err.response?.status === 404) {
          setProfile(emptyProfile);
          setOriginalProfile(emptyProfile);
          setHasProfile(false);
        } else {
          setError(
            err.response?.data?.detail ||
            err.response?.data?.message ||
            "Unable to load your profile."
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchProfile();

    return () => {
      active = false;
    };
  }, []);

  // PROFILE INITIALS
  const initials = profile.fullName
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() || "")
    .join("");

  // HANDLE INPUT CHANGES
  const handleChange = (e) => {
    const { name, value } = e.target;

    setProfile((prev) => ({
      ...prev,
      [name]: value,
    }));

    setMessage("");
    setError("");
  };

  // CANCEL EDITING
  const handleCancel = () => {
    setProfile(originalProfile);
    setIsEditing(false);
    setMessage("");
    setError("");
  };

  // SAVE PROFILE
  const handleSave = async (e) => {
    e.preventDefault();

    setSaving(true);
    setError("");
    setMessage("");

    if (!profile.domicileState.trim()) {
      setError("Please enter your domicile state.");
      setSaving(false);
      return;
    }

    const payload = {
      dob: profile.dateOfBirth || null,

      course: profile.course,

      specialization: profile.specialization,

      category: profile.category,

      family_income:
        profile.annualIncome === ""
          ? null
          : Number(profile.annualIncome),

      domicile_state:
        profile.domicileState.trim(),

      academic_score:
        profile.academicScore === ""
          ? null
          : Number(profile.academicScore),
    };

    if (
      (payload.family_income !== null &&
        !Number.isFinite(payload.family_income)) ||
      (payload.academic_score !== null &&
        !Number.isFinite(payload.academic_score))
    ) {
      setError("Please enter valid numeric values.");
      setSaving(false);
      return;
    }

    try {
      const response = hasProfile
        ? await api.put("auth/student-profile/", payload)
        : await api.post("auth/student-profile/", payload);

      const responseData = response.data || {};

      const returnedData =
        responseData.profile || responseData;

      const updatedProfile = {
        ...profile,

        dateOfBirth: formatInputDate(
          returnedData.dob ?? payload.dob
        ),

        course:
          returnedData.course ?? profile.course,

        specialization:
          returnedData.specialization ??
          profile.specialization,

        category:
          returnedData.category ?? profile.category,

        annualIncome:
          returnedData.family_income ??
          profile.annualIncome,

        domicileState:
          returnedData.domicile_state ??
          profile.domicileState,

        academicScore:
          returnedData.academic_score ??
          profile.academicScore,
      };

      setProfile(updatedProfile);
      setOriginalProfile(updatedProfile);

      setHasProfile(true);
      setIsEditing(false);

      setMessage("Profile updated successfully!");

    } catch (err) {
      console.error("Profile saving error:", err);

      setError(
        err.response?.data?.detail ||
        err.response?.data?.message ||
        "Unable to save your profile. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  // LOADING SCREEN
  if (loading) {
    return (
      <div className="profile-page">
        <div className="profile-content">
          <p>Loading your profile...</p>
        </div>
      </div>
    );
  }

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
            type="button"
            onClick={() => {
              if (isEditing) {
                handleCancel();
              } else {
                setIsEditing(true);
                setMessage("");
                setError("");
              }
            }}
            disabled={saving}
          >
            {isEditing ? "Cancel editing" : "Edit profile"}
            <Pencil size={18} />
          </button>
        </div>

        {message && (
          <p className="profile-message">
            {message}
          </p>
        )}

        {error && (
          <p className="profile-message" role="alert">
            {error}
          </p>
        )}

        <div className="profile-layout">

          {/* PROFILE SUMMARY */}

          <aside className="profile-summary">

            <div className="profile-avatar">
              {initials || "S"}
            </div>

            <h2>
              {profile.fullName || "Student"}
            </h2>

            <p>
              {profile.email || "Email not available"}
            </p>

            <span className="student-badge">
              {profile.accountRole}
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
                  Your profile is used for recommendation
                  and eligibility guidance.
                </p>
              </div>
            </div>

          </aside>

          {/* PROFILE DETAILS */}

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
                  locked
                />

                <ProfileField
                  label="Date of birth"
                  name="dateOfBirth"
                  value={profile.dateOfBirth}
                  onChange={handleChange}
                  isEditing={isEditing}
                  type="date"
                />

                <ProfileField
                  label="Email address"
                  name="email"
                  value={profile.email}
                  onChange={handleChange}
                  isEditing={isEditing}
                  locked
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
                  locked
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
                  type="number"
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
                  <p>Used for eligibility comparison</p>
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
                {Number(
                  profile.annualIncome || 0
                ).toLocaleString("en-IN")}
              </p>

            </section>

            {/* SAVE AND CANCEL BUTTONS */}

            {isEditing && (
              <div className="profile-actions">

                <button
                  type="button"
                  className="cancel-btn"
                  onClick={handleCancel}
                  disabled={saving}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="save-btn"
                  disabled={saving}
                >
                  <Save size={17} />

                  {saving ? "Saving..." : "Save changes"}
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
