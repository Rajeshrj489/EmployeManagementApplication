import { useState } from "react";
import { useNavigate } from "react-router-dom";

import "./signin.css";

function Sign() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);


  // =========================
  // LOGIN
  // =========================
  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email.trim() || !password) {
      alert("Please enter email and password");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        "http://localhost:8080/api/auth/login",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            email: email.trim(),
            password: password,
          }),
        }
      );


      // =========================
      // LOGIN FAILED
      // =========================
      if (!response.ok) {
        const errorMessage = await response.text();

        alert(
          errorMessage || "Invalid email or password"
        );

        return;
      }


      // =========================
      // LOGIN SUCCESS
      // =========================
      const token = await response.text();

      if (!token || token.trim() === "") {
        alert("Login failed. Token not received.");
        return;
      }

      localStorage.setItem(
        "token",
        token.trim()
      );

      console.log("Login successful");

      navigate("/dashboard");

    } catch (error) {
      console.error(
        "Login error:",
        error
      );

      alert(
        "Unable to connect to the server."
      );

    } finally {
      setLoading(false);
    }
  };


  // =========================
  // CREATE ACCOUNT
  // =========================
  const handleCreateAccount = () => {
    navigate("/register");
  };


  // =========================
  // FORGOT PASSWORD
  // =========================
  const handleForgotPassword = () => {
    navigate("/forgot-password");
  };


  return (
    <div className="login-page">

      <div className="login-container">

        {/* LEFT SIDE */}
        <div className="login-left">

          <div className="login-brand">

            <div className="login-logo">
              EH
            </div>

            <span>
              EmployeeHub
            </span>

          </div>


          <div className="login-left-content">

            <h1>
              Welcome
              <br />
              Back!
            </h1>

            <p>
              Manage your employees efficiently and
              securely from one place.
            </p>


            {/* CREATE ACCOUNT */}
            <button
              type="button"
              className="login-create-btn"
              onClick={handleCreateAccount}
            >
              CREATE ACCOUNT
            </button>

          </div>


          <div className="login-footer">
            Secure Employee Management
          </div>

        </div>


        {/* RIGHT SIDE */}
        <div className="login-right">

          <div className="login-form-wrapper">

            <p className="login-small-title">
              WELCOME BACK
            </p>

            <h2>
              Sign In
            </h2>

            <p className="login-subtitle">
              Sign in to manage your employees.
            </p>


            {/* LOGIN FORM */}
            <form onSubmit={handleLogin}>

              {/* EMAIL */}
              <div className="login-input-group">

                <label>
                  Email Address
                </label>

                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) =>
                    setEmail(e.target.value)
                  }
                  required
                />

              </div>


              {/* PASSWORD */}
              <div className="login-input-group">

                <label>
                  Password
                </label>

                <input
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) =>
                    setPassword(e.target.value)
                  }
                  required
                />

              </div>


              {/* SIGN IN */}
              <button
                type="submit"
                className="login-submit-btn"
                disabled={loading}
              >
                {loading
                  ? "SIGNING IN..."
                  : "SIGN IN →"
                }
              </button>

            </form>


            {/* FORGOT PASSWORD */}
            <button
              type="button"
              className="forgot-password-btn"
              onClick={handleForgotPassword}
            >
              Forgot Password?
            </button>


            {/* CREATE ACCOUNT */}
            <p className="login-register-text">

              Don't have an account?

              <button
                type="button"
                onClick={handleCreateAccount}
              >
                CREATE ACCOUNT
              </button>

            </p>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Sign;