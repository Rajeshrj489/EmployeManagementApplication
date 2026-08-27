import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  User,
  Settings,
  LogOut,
} from "lucide-react";

import "./Header.css";

function Header() {
  const navigate = useNavigate();

  const [profileOpen, setProfileOpen] = useState(false);

  const [user, setUser] = useState({
    username: "",
    email: "",
    role: "",
  });

  const profileRef = useRef(null);


  // =========================
  // GET LOGGED-IN USER DATA
  // =========================
  const fetchUserProfile = async () => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        return;
      }

      const response = await fetch(
        "http://localhost:8080/api/auth/profile",
        {
          method: "GET",

          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      if (!response.ok) {
        throw new Error("Unable to load user profile");
      }

      const data = await response.json();

      console.log("Header User Data:", data);

      setUser({
        username: data.username || "",
        email: data.email || "",
        role: data.role || "",
      });

    } catch (error) {
      console.error("Header Profile Error:", error);
    }
  };


  // =========================
  // LOAD PROFILE
  // =========================
  useEffect(() => {
    fetchUserProfile();
  }, []);


  // =========================
  // UPDATE HEADER WHEN PROFILE
  // IS UPDATED
  // =========================
  useEffect(() => {
    const handleProfileUpdated = () => {
      fetchUserProfile();
    };

    window.addEventListener(
      "profileUpdated",
      handleProfileUpdated
    );

    return () => {
      window.removeEventListener(
        "profileUpdated",
        handleProfileUpdated
      );
    };
  }, []);


  // =========================
  // CLOSE DROPDOWN OUTSIDE
  // =========================
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        profileRef.current &&
        !profileRef.current.contains(event.target)
      ) {
        setProfileOpen(false);
      }
    };

    document.addEventListener(
      "mousedown",
      handleClickOutside
    );

    return () => {
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
    };
  }, []);


  // =========================
  // LOGOUT
  // =========================
  const handleLogout = () => {
    const confirmLogout = window.confirm(
      "Are you sure you want to logout?"
    );

    if (!confirmLogout) {
      return;
    }

    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login");
  };


  // =========================
  // PROFILE
  // =========================
  const handleProfile = () => {
    setProfileOpen(false);

    navigate("/profile");
  };


  // =========================
  // SETTINGS
  // =========================
  const handleSettings = () => {
    setProfileOpen(false);

    navigate("/settings");
  };


  return (
    <header className="main-header">

      {/* WELCOME SECTION */}
      <div className="header-welcome">

        <h2>
          Welcome back, {user.username || "User"} 👋
        </h2>

        <p>
          Here's what's happening today.
        </p>

      </div>


      {/* HEADER ACTIONS */}
      <div className="header-actions">

        <div
          className="profile-wrapper"
          ref={profileRef}
        >

          {/* PROFILE BUTTON */}
          <button
            type="button"
            className={`profile-button ${
              profileOpen ? "active" : ""
            }`}
            onClick={() =>
              setProfileOpen((prev) => !prev)
            }
          >
            {user.username
              ? user.username.charAt(0).toUpperCase()
              : "U"}
          </button>


          {/* PROFILE DROPDOWN */}
          {profileOpen && (

            <div className="profile-dropdown">

              {/* USER PROFILE INFO */}
              <div className="profile-info">

                <div className="profile-avatar">

                  {user.username
                    ? user.username.charAt(0).toUpperCase()
                    : "U"}

                </div>


                <div>

                  <h3>
                    {user.username || "User"}
                  </h3>

                  <p>
                    {user.email || ""}
                  </p>

                </div>

              </div>


              <div className="dropdown-line" />


              {/* MY PROFILE */}
              <button
                type="button"
                className="dropdown-item"
                onClick={handleProfile}
              >
                <User size={20} />

                <span>
                  My Profile
                </span>

              </button>


              {/* SETTINGS */}
              <button
                type="button"
                className="dropdown-item"
                onClick={handleSettings}
              >
                <Settings size={20} />

                <span>
                  Settings
                </span>

              </button>


              <div className="dropdown-line" />


              {/* LOGOUT */}
              <button
                type="button"
                className="dropdown-item logout-item"
                onClick={handleLogout}
              >
                <LogOut size={20} />

                <span>
                  Logout
                </span>

              </button>

            </div>

          )}

        </div>

      </div>

    </header>
  );
}

export default Header;