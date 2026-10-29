import { useState } from "react";
import { Mail, Lock, User, Eye, EyeOff, ArrowRight } from "lucide-react";
import {useAuthStore} from "../store/useAuthStore";
import "./authPage.css";
import { Link } from "react-router";

export default function AuthPage({ type = "signup" }) {
  const isSignup = type === "signup";

  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
  });

  const { signup, isSigningUp } = useAuthStore();

  const handleSubmit = (e) => {
    e.preventDefault();

    signup(formData);
  };

  return (
    <main className="auth-page">

      {/* =========================
          LEFT VISUAL
      ========================== */}
      <section className="auth-visual">

        {/* Circlo brand */}
        <div className="brand">
          <div className="circlo-logo">
            <svg
                viewBox="0 0 48 48"
                xmlns="http://www.w3.org/2000/svg"
                aria-label="Circlo logo"
            >
                <circle
                 cx="24"
                 cy="24"
                 r="20"
                 fill="none"
                 stroke="#E7BD68"
                 strokeWidth="2.5"
                />

                <text
                 x="24"
                 y="25"
                 textAnchor="middle"
                 dominantBaseline="middle"
                 fill="#E7BD68"
                 fontSize="25"
                 fontWeight="700"
                 fontFamily="Arial, sans-serif"
            >
        C
      </text>
    </svg>
  </div>

          <div>
            <h2>Circlo</h2>

            <p>
              Learn <i>•</i> Share <i>•</i> Grow
            </p>
          </div>
        </div>

        {/* Ambient glows */}
        <div className="glow glow-gold" />
        <div className="glow glow-teal" />

        {/* Animated ribbons */}
        <svg
          className="auth-ribbons"
          viewBox="0 0 800 900"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#6e4e1c" />
              <stop offset="45%" stopColor="#f4ce7a" />
              <stop offset="70%" stopColor="#c89236" />
              <stop offset="100%" stopColor="#4e3513" />
            </linearGradient>

            <linearGradient id="teal" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#043b39" />
              <stop offset="45%" stopColor="#15d5c7" />
              <stop offset="100%" stopColor="#075a55" />
            </linearGradient>

            <filter id="ribbonGlow">
              <feGaussianBlur stdDeviation="7" result="blur" />

              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <path
            className="ribbon gold-ribbon"
            d="
              M-150 480
              C 70 260, 220 650, 400 450
              S 650 170, 950 390
            "
            stroke="url(#gold)"
          />

          <path
            className="ribbon teal-ribbon"
            d="
              M-180 330
              C 100 600, 270 220, 450 420
              S 680 680, 980 350
            "
            stroke="url(#teal)"
          />
        </svg>

        {/* =========================
            HUMAN ILLUSTRATION

            Export/crop the two-person
            illustration and put it in:

            /public/circlo-people.png
        ========================== */}

        <div className="people-wrapper">
          <img
            src="/circlo-people.png"
            alt="Two people collaborating on Circlo"
            className="people-image"
          />
        </div>

        {/* Floating mentorship labels */}

        <div className="floating-card card-one">
          <span className="float-icon">✦</span>

          <div>
            <strong>Share</strong>
            <small>ideas</small>
          </div>
        </div>

        <div className="floating-card card-two">
          <span className="float-icon">◎</span>

          <div>
            <strong>Find</strong>
            <small>a mentor</small>
          </div>
        </div>

        <div className="floating-card card-three">
          <span className="float-icon">◇</span>

          <div>
            <strong>Build</strong>
            <small>together</small>
          </div>
        </div>

        {/* Bottom words */}

        <div className="visual-message">
          <span>MENTORSHIP</span>
          <span>COLLABORATION</span>
          <span>IMPACT</span>
        </div>

        {/* Grid */}
        <div className="floor-grid" />

      </section>


      {/* =========================
          AUTH FORM
      ========================== */}

      <section className="auth-form-section">

        <div className="mobile-brand">
          <div className="circlo-logo">
            <span>C</span>
          </div>

          <h2>Circlo</h2>
        </div>

        <div className="auth-card">

          <p className="eyebrow">
            {isSignup ? "GET STARTED" : "WELCOME BACK"}
          </p>

          <h1>
            {isSignup ? (
              <>
                Create your <span>account</span>
              </>
            ) : (
              <>
                Log in to your <span>account</span>
              </>
            )}
          </h1>

          <p className="description">
            {isSignup
              ? "Join a community of learners, mentors and collaborators."
              : "Continue your journey with your community."}
          </p>


          {/* FORM */}

          <form className="auth-form" onSubmit={handleSubmit}>

            {/* NAME — SIGNUP ONLY */}

            {isSignup && (
                <label className="input-container">
                  <User size={18} />

                  <input
                   type="text"
                   placeholder="Full Name"
                   autoComplete="name"
                   value={formData.fullName}
                   onChange={(e) =>
                   setFormData({
                     ...formData,
                     fullName: e.target.value,
                    })
                }
                required
            />
        </label>
    )}


            {/* EMAIL */}

            <label className="input-container">
                <Mail size={18} />

                <input
                    type="email"
                    placeholder="Email Address"
                    autoComplete="email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        email: e.target.value,
                      })
                    }
                    required
                />
            </label>


            {/* PASSWORD */}

            <label className="input-container">
                <Lock size={18} />

                <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Password"
                    autoComplete={isSignup ? "new-password" : "current-password"}
                    value={formData.password}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        password: e.target.value,
                      })
                    }
                    required
                />

                <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword((current) => !current)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
                </label>

              


            {/* LOGIN OPTIONS */}

            {!isSignup && (
              <div className="login-options">

                <label className="remember">
                  <input type="checkbox" />
                  <span>Remember me</span>
                </label>

                <Link to="/forgot-password">
                  Forgot password?
                </Link>

              </div>
            )}


            {/* BUTTON */}

            <button
                className="submit-button"
                type="submit"
                disabled={isSigningUp}
            >
                {isSigningUp ? (
                    "Signing Up..."
                ) : (
                  <>
                    Sign Up
                    <ArrowRight size={17} />
                  </>
                )}
            </button>

          </form>


          {/* SWITCH AUTH */}

          <div className="auth-switch">

            {isSignup ? (
              <p>
                Already have an account?{" "}
                <Link to="/login">
                  Log in
                </Link>
              </p>
            ) : (
              <p>
                Don't have an account?{" "}
                <Link to="/signup">
                  Sign up
                </Link>
              </p>
            )}

          </div>

        </div>

      </section>

    </main>
  );
}
