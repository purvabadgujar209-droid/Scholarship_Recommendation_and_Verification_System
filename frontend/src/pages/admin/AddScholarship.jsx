
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft, Save } from "lucide-react";

import "./AddScholarship.css";

function AddScholarship() {
  const navigate = useNavigate();
  const location = useLocation();

  // Check whether the admin is editing an existing scholarship
  const existingScholarship = location.state?.scholarship;

  const [formData, setFormData] = useState({
    name: existingScholarship?.name || "",
    provider: existingScholarship?.provider || "",
    type: existingScholarship?.type || "Government",
    category: existingScholarship?.category || "Merit Based",
    level: existingScholarship?.level || "Undergraduate",
    amount: existingScholarship?.amount || "",
    description: existingScholarship?.description || "",
    minimumPercentage: existingScholarship?.minimumPercentage || "",
    incomeLimit: existingScholarship?.incomeLimit || "",
    eligibleCategory: existingScholarship?.eligibleCategory || "All Categories",
    state: existingScholarship?.state || "All India",
    startDate: existingScholarship?.startDate || "",
    deadline: existingScholarship?.deadline || "",
    applicationUrl: existingScholarship?.applicationUrl || "",
    documents: existingScholarship?.documents || "",
    status: existingScholarship?.status || "Pending",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const savedScholarships = JSON.parse(
      localStorage.getItem("scholarspot_scholarships") || "[]"
    );

    const scholarshipData = {
      ...formData,
      id: existingScholarship?.id || Date.now(),
    };

    let updatedScholarships;

    if (existingScholarship) {
      updatedScholarships = savedScholarships.map((item) =>
        item.id === existingScholarship.id ? scholarshipData : item
      );
    } else {
      updatedScholarships = [
        ...savedScholarships,
        scholarshipData,
      ];
    }

    localStorage.setItem(
      "scholarspot_scholarships",
      JSON.stringify(updatedScholarships)
    );

    navigate("/admin/scholarships");
  };

  return (
    <div className="add-scholarship-page">

      {/* Heading */}
      <div className="add-scholarship-heading">
        <div>
          <button
            type="button"
            className="back-to-scholarships"
            onClick={() => navigate("/admin/scholarships")}
          >
            <ArrowLeft size={17} />
            Back to Scholarships
          </button>

          <h1>
            {existingScholarship ? "Edit Scholarship" : "Add Scholarship"}
          </h1>

          <p>
            Enter the scholarship information and eligibility requirements.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="add-scholarship-form">

        {/* Section 1: Basic Information */}
        <section className="scholarship-form-section">
          <div className="form-section-heading">
            <h2>01. Basic Information</h2>
            <p>Enter the main scholarship details.</p>
          </div>

          <div className="scholarship-form-grid">

            <div className="form-group full-width">
              <label>Scholarship Name *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter scholarship name"
                required
              />
            </div>

            <div className="form-group">
              <label>Provider Name *</label>
              <input
                type="text"
                name="provider"
                value={formData.provider}
                onChange={handleChange}
                placeholder="Enter organisation name"
                required
              />
            </div>

            <div className="form-group">
              <label>Provider Type *</label>
              <select
                name="type"
                value={formData.type}
                onChange={handleChange}
              >
                <option value="Government">Government</option>
                <option value="Private">Private</option>
              </select>
            </div>

            <div className="form-group">
              <label>Scholarship Category *</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
              >
                <option value="Merit Based">Merit Based</option>
                <option value="Need Based">Need Based</option>
                <option value="Sports">Sports</option>
                <option value="Disability">Disability</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="form-group">
              <label>Education Level *</label>
              <select
                name="level"
                value={formData.level}
                onChange={handleChange}
              >
                <option value="School">School</option>
                <option value="Undergraduate">Undergraduate</option>
                <option value="Postgraduate">Postgraduate</option>
                <option value="Doctoral">Doctoral</option>
              </select>
            </div>

            <div className="form-group full-width">
              <label>Description *</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Describe the scholarship..."
                rows="4"
                required
              />
            </div>

          </div>
        </section>

        {/* Section 2: Eligibility */}
        <section className="scholarship-form-section">
          <div className="form-section-heading">
            <h2>02. Eligibility Criteria</h2>
            <p>Define which students can apply.</p>
          </div>

          <div className="scholarship-form-grid">

            <div className="form-group">
              <label>Minimum Percentage (%)</label>
              <input
                type="number"
                name="minimumPercentage"
                value={formData.minimumPercentage}
                onChange={handleChange}
                placeholder="e.g. 60"
                min="0"
                max="100"
              />
            </div>

            <div className="form-group">
              <label>Annual Family Income Limit (₹)</label>
              <input
                type="number"
                name="incomeLimit"
                value={formData.incomeLimit}
                onChange={handleChange}
                placeholder="e.g. 250000"
                min="0"
              />
            </div>

            <div className="form-group">
              <label>Eligible Category</label>
              <select
                name="eligibleCategory"
                value={formData.eligibleCategory}
                onChange={handleChange}
              >
                <option value="All Categories">All Categories</option>
                <option value="General">General</option>
                <option value="SC">SC</option>
                <option value="ST">ST</option>
                <option value="OBC">OBC</option>
                <option value="EWS">EWS</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="form-group">
              <label>State / Domicile</label>
              <input
                type="text"
                name="state"
                value={formData.state}
                onChange={handleChange}
                placeholder="e.g. Maharashtra or All India"
              />
            </div>

          </div>
        </section>

        {/* Section 3: Financial Details */}
        <section className="scholarship-form-section">
          <div className="form-section-heading">
            <h2>03. Financial Details</h2>
            <p>Specify the financial assistance provided.</p>
          </div>

          <div className="scholarship-form-grid">
            <div className="form-group">
              <label>Scholarship Amount *</label>
              <input
                type="text"
                name="amount"
                value={formData.amount}
                onChange={handleChange}
                placeholder="e.g. ₹20,000"
                required
              />
            </div>
          </div>
        </section>

        {/* Section 4: Application Details */}
        <section className="scholarship-form-section">
          <div className="form-section-heading">
            <h2>04. Application Details</h2>
            <p>Provide the application dates and official link.</p>
          </div>

          <div className="scholarship-form-grid">

            <div className="form-group">
              <label>Application Start Date</label>
              <input
                type="date"
                name="startDate"
                value={formData.startDate}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Application Deadline *</label>
              <input
                type="date"
                name="deadline"
                value={formData.deadline}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group full-width">
              <label>Official Application URL</label>
              <input
                type="url"
                name="applicationUrl"
                value={formData.applicationUrl}
                onChange={handleChange}
                placeholder="https://example.com"
              />
            </div>

            <div className="form-group full-width">
              <label>Required Documents</label>
              <textarea
                name="documents"
                value={formData.documents}
                onChange={handleChange}
                placeholder="Example: Income certificate, marksheet, domicile certificate..."
                rows="3"
              />
            </div>

          </div>
        </section>

        {/* Section 5: Publishing */}
        <section className="scholarship-form-section">
          <div className="form-section-heading">
            <h2>05. Publishing</h2>
            <p>Choose the scholarship's current status.</p>
          </div>

          <div className="form-group">
            <label>Scholarship Status</label>
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
            >
              <option value="Pending">Pending Verification</option>
              <option value="Active">Active</option>
              <option value="Expired">Expired</option>
            </select>
          </div>
        </section>

        {/* Form Actions */}
        <div className="scholarship-form-actions">
          <button
            type="button"
            className="cancel-scholarship-btn"
            onClick={() => navigate("/admin/scholarships")}
          >
            Cancel
          </button>

          <button type="submit" className="save-scholarship-btn">
            <Save size={18} />
            {existingScholarship ? "Update Scholarship" : "Save Scholarship"}
          </button>
        </div>

      </form>
    </div>
  );
}

export default AddScholarship;
