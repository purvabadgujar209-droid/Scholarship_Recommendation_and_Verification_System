
import { Award } from "lucide-react";
import { Link } from "react-router-dom";
import "../Auth.css";

function AuthLayout({ children, page }) {
  const isSimpleAuth = page === "register" || page === "login";

  return (
    <div className={`auth-container ${isSimpleAuth ? "register-only" : ""}`}>

      {!isSimpleAuth && (
        <section className="auth-left">
          <Link to="/" className="auth-brand">
            <span className="auth-logo">
              <Award size={29} />
            </span>

            <span>
              Scholar<span className="brand-green">Spot</span>
            </span>
          </Link>

          <div className="auth-left-content">
            <span className="auth-tag">
              Scholarships made clearer
            </span>

            <h1>
              Build your future with the right opportunity.
            </h1>

            <p className="auth-description">
              Join students who use ScholarSpot to discover,
              understand, and track scholarships that fit
              their profile.
            </p>

            <div className="testimonial">
              <div className="stars">★★★★★</div>
              <p>
                "The eligibility breakdown helped me understand
                exactly what I needed to complete before applying."
              </p>
              <strong>Priya Sharma</strong>
              <span>MCA Student, Pune</span>
            </div>
          </div>

          <div className="auth-trust">
            Trusted guidance. Verified sources. Your data stays private.
          </div>
        </section>
      )}

      <section className="auth-right">
        <Link to="/" className="back-home">
          ← Back to home
        </Link>

        <div className="auth-form-wrapper">
          {children}
        </div>
      </section>

    </div>
  );
}

export default AuthLayout;
