import {
  User,
  Mail,
  Pencil,
  Shield,
} from "lucide-react";

import { useEffect, useState } from "react";

import "./Profile.css";

function Profile() {
  const [isEditing, setIsEditing] =
    useState(false);

  const [profile, setProfile] =
    useState({
      name: "",
      email: "",
      role: "",
    });

  const [formData, setFormData] =
    useState({
      name: "",
      email: "",
      role: "",
    });

  const [loading, setLoading] =
    useState(true);

  const [saving, setSaving] =
    useState(false);

  const [error, setError] =
    useState("");

  useEffect(() => {
    fetchProfile();
  }, []);


  // =========================
  // LOAD PROFILE
  // =========================

  const fetchProfile = async () => {
    try {
      setLoading(true);
      setError("");

      const token =
        localStorage.getItem("token");

      if (!token) {
        throw new Error(
          "Authentication token not found"
        );
      }

      const response =
        await fetch(
          "http://localhost:8080/api/auth/profile",
          {
            method: "GET",

            headers: {
              Authorization:
                `Bearer ${token}`,

              "Content-Type":
                "application/json",
            },
          }
        );

      if (!response.ok) {
        throw new Error(
          "Unable to load profile"
        );
      }

      const data =
        await response.json();

      console.log(
        "Profile Data:",
        data
      );

      const userData = {
        name:
          data.username || "",

        email:
          data.email || "",

        role:
          data.role || "EMPLOYEE",
      };

      setProfile(userData);

      setFormData({
        name: userData.name,
        email: userData.email,
        role: userData.role,
      });

      // Save current name for header
      localStorage.setItem(
        "username",
        userData.name
      );

      // Notify header
      window.dispatchEvent(
        new Event("profileUpdated")
      );

    } catch (error) {

      console.error(
        "Profile Error:",
        error
      );

      setError(error.message);

    } finally {

      setLoading(false);
    }
  };


  // =========================
  // HANDLE INPUT CHANGE
  // =========================

  const handleChange = (e) => {
    const {
      name,
      value,
    } = e.target;

    setFormData(
      (previousData) => ({
        ...previousData,
        [name]: value,
      })
    );
  };


  // =========================
  // UPDATE PROFILE
  // =========================

  const handleSave = async () => {
    try {

      setSaving(true);
      setError("");

      const token =
        localStorage.getItem("token");

      if (!token) {
        throw new Error(
          "Authentication token not found"
        );
      }

      // Only send editable data
      const updateData = {
        username:
          formData.name,

        role:
          formData.role,
      };

      const response =
        await fetch(
          "http://localhost:8080/api/auth/profile",
          {
            method: "PUT",

            headers: {
              Authorization:
                `Bearer ${token}`,

              "Content-Type":
                "application/json",
            },

            body:
              JSON.stringify(
                updateData
              ),
          }
        );

      if (!response.ok) {

        const errorData =
          await response.json()
            .catch(() => null);

        throw new Error(
          errorData?.message ||
          "Unable to update profile"
        );
      }

      const updatedData =
        await response.json();

      const updatedProfile = {
        name:
          updatedData.username ||
          formData.name,

        // Email remains permanent
        email:
          profile.email,

        role:
          updatedData.role ||
          formData.role,
      };

      setProfile(updatedProfile);

      setFormData({
        name:
          updatedProfile.name,

        email:
          updatedProfile.email,

        role:
          updatedProfile.role,
      });


      // =========================
      // UPDATE HEADER NAME
      // =========================

      localStorage.setItem(
        "username",
        updatedProfile.name
      );

      localStorage.setItem(
        "role",
        updatedProfile.role
      );


      // Notify Header component
      window.dispatchEvent(
        new Event("profileUpdated")
      );


      setIsEditing(false);

    } catch (error) {

      console.error(
        "Update Error:",
        error
      );

      setError(
        error.message
      );

    } finally {

      setSaving(false);
    }
  };


  // =========================
  // CANCEL EDITING
  // =========================

  const handleCancel = () => {

    setFormData({
      name:
        profile.name,

      email:
        profile.email,

      role:
        profile.role,
    });

    setIsEditing(false);

    setError("");
  };


  // =========================
  // LOADING
  // =========================

  if (loading) {
    return (
      <div className="profile-page">

        <h2>
          Loading profile...
        </h2>

      </div>
    );
  }


  return (
    <div className="profile-page">


      {/* PAGE HEADER */}

      <div className="profile-heading">

        <div>

          <h1>
            My Profile
          </h1>

          <p>
            Manage your personal information
          </p>

        </div>

      </div>


      {/* ERROR MESSAGE */}

      {error && (

        <div className="profile-error">

          {error}

        </div>

      )}


      {/* PROFILE OVERVIEW */}

      <div className="profile-card profile-overview-card">

        <div className="profile-cover" />

        <div className="profile-overview-content">


          {/* AVATAR */}

          <div className="profile-avatar-wrapper">

            <div className="profile-avatar-large">

              {profile.name
                ? profile.name
                    .charAt(0)
                    .toUpperCase()
                : "U"}

            </div>

          </div>


          {/* PROFILE INFORMATION */}

          <div className="profile-main-info">

            <h2>
              {profile.name || "User"}
            </h2>

            <p>
              {profile.role || "Employee"}
            </p>

            <span>
              {profile.email}
            </span>

          </div>


          {/* EDIT BUTTON */}

          <button
            type="button"
            className="edit-profile-button"
            onClick={() => {

              setFormData({
                name:
                  profile.name,

                email:
                  profile.email,

                role:
                  profile.role,
              });

              setError("");

              setIsEditing(true);

            }}
          >

            <Pencil size={16} />

            Edit Profile

          </button>

        </div>

      </div>


      {/* PERSONAL INFORMATION */}

      <div className="profile-card">

        <div className="profile-section-header">

          <div className="profile-section-icon">

            <User size={21} />

          </div>

          <div>

            <h3>
              Personal Information
            </h3>

            <p>
              Your account details from the system
            </p>

          </div>

        </div>


        <div className="profile-details">


          {/* FULL NAME */}

          <div className="profile-detail">

            <div className="detail-icon">

              <User size={18} />

            </div>

            <div>

              <span>
                Full Name
              </span>

              <strong>
                {profile.name ||
                  "Not available"}
              </strong>

            </div>

          </div>


          {/* EMAIL */}

          <div className="profile-detail">

            <div className="detail-icon">

              <Mail size={18} />

            </div>

            <div>

              <span>
                Email Address
              </span>

              <strong>
                {profile.email ||
                  "Not available"}
              </strong>

            </div>

          </div>


          {/* ROLE */}

          <div className="profile-detail">

            <div className="detail-icon">

              <Shield size={18} />

            </div>

            <div>

              <span>
                Role
              </span>

              <strong>
                {profile.role ||
                  "Employee"}
              </strong>

            </div>

          </div>

        </div>

      </div>


      {/* EDIT PROFILE MODAL */}

      {isEditing && (

        <div className="profile-modal-overlay">

          <div className="profile-modal">


            {/* MODAL HEADER */}

            <div className="modal-header">

              <div>

                <h2>
                  Edit Profile
                </h2>

                <p>
                  Update your personal information
                </p>

              </div>


              <button
                type="button"
                className="modal-close"
                onClick={handleCancel}
                disabled={saving}
              >
                ×
              </button>

            </div>


            {/* PROFILE FORM */}

            <div className="profile-form">


              {/* FULL NAME */}

              <div className="form-group">

                <label>
                  Full Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  disabled={saving}
                />

              </div>


              {/* EMAIL - PERMANENT */}

              <div className="form-group">

                <label>
                  Email Address
                </label>

                <input
                  type="email"
                  value={formData.email}
                  disabled
                  className="permanent-email"
                />

                <small className="email-permanent">

                  Email address cannot be changed

                </small>

              </div>


              {/* ROLE */}

              <div className="form-group">

                <label>
                  Role
                </label>

                <select
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  disabled={saving}
                >

                  <option value="USER">
                    User
                  </option>

                  <option value="EMPLOYEE">
                    Employee
                  </option>

                  <option value="MANAGER">
                    Manager
                  </option>

                  <option value="ADMIN">
                    Admin
                  </option>

                </select>

              </div>


            </div>


            {/* MODAL ACTIONS */}

            <div className="modal-actions">

              <button
                type="button"
                className="cancel-button"
                onClick={handleCancel}
                disabled={saving}
              >
                Cancel
              </button>


              <button
                type="button"
                className="save-profile-button"
                onClick={handleSave}
                disabled={saving}
              >

                {saving
                  ? "Saving..."
                  : "Save Changes"}

              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}

export default Profile;