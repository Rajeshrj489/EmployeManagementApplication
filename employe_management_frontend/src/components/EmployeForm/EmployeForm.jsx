import { useEffect, useState } from "react";
import "./EmployeForm.css";

import {
  createEmploye,
  updateEmploye,
} from "../../services/EmployeService";

function EmployeForm({
  onClose,
  onEmployeAdded,
  selectedEmploye,
}) {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    department: "",
    position: "",
    status: "Active",
    joinDate: "",
  });

  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (selectedEmploye) {
      setFormData({
        firstName: selectedEmploye.firstName || "",
        lastName: selectedEmploye.lastName || "",
        email: selectedEmploye.email || "",
        department: selectedEmploye.department || "",
        position: selectedEmploye.position || "",
        status: selectedEmploye.status || "Active",
        joinDate: selectedEmploye.joinDate || "",
      });
    } else {
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        department: "",
        position: "",
        status: "Active",
        joinDate: "",
      });
    }
  }, [selectedEmploye]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setIsSaving(true);

    try {
      console.log("Sending data:", formData);

      if (selectedEmploye) {
        await updateEmploye(selectedEmploye.id, formData);
      } else {
        await createEmploye(formData);
      }

      await onEmployeAdded();

      onClose();

    } catch (error) {
      console.error("Error saving employe:", error);

      alert(
        error.response?.data?.message ||
        "Failed to save employee. Check console."
      );

    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="form-overlay">
      <div className="employe-form-container">

        <div className="form-header">
          <div>
            <h2>
              {selectedEmploye
                ? "Update Employe"
                : "Add New Employe"}
            </h2>

            <p>
              {selectedEmploye
                ? "Update the employe details below"
                : "Enter the employe details below"}
            </p>
          </div>

          <button
            type="button"
            className="close-btn"
            onClick={onClose}
          >
            ×
          </button>
        </div>

        <form
          className="employe-form"
          onSubmit={handleSubmit}
        >

          <div className="form-row">

            <div className="form-group">
              <label>First Name</label>

              <input
                type="text"
                name="firstName"
                placeholder="Enter first name"
                value={formData.firstName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Last Name</label>

              <input
                type="text"
                name="lastName"
                placeholder="Enter last name"
                value={formData.lastName}
                onChange={handleChange}
                required
              />
            </div>

          </div>

          <div className="form-group">
            <label>Email Address</label>

            <input
              type="email"
              name="email"
              placeholder="Enter email address"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-row">

            <div className="form-group">
              <label>Department</label>

              <select
                name="department"
                value={formData.department}
                onChange={handleChange}
                required
              >
                <option value="">
                  Select Department
                </option>

                <option value="Engineering">
                  Software
                </option>

                <option value="Sales">
                  Sales
                </option>

                <option value="Marketing">
                  Designer
                </option>

                <option value="Human Resources">
                  Human Resources
                </option>

                <option value="Finance">
                  Eletronics
                </option>
              </select>
            </div>

            <div className="form-group">
              <label>Position</label>

              <input
                type="text"
                name="position"
                placeholder="Enter position"
                value={formData.position}
                onChange={handleChange}
                required
              />
            </div>

          </div>

          <div className="form-row">

            <div className="form-group">
              <label>Status</label>

              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
                <option value="Active">
                  Active
                </option>

                <option value="Inactive">
                  Inactive
                </option>

                <option value="On Leave">
                  On Leave
                </option>
              </select>
            </div>

            <div className="form-group">
              <label>Join Date</label>

              <input
                type="date"
                name="joinDate"
                value={formData.joinDate}
                onChange={handleChange}
                required
              />
            </div>

          </div>

          <div className="form-actions">

            <button
              type="button"
              className="cancel-btn"
              onClick={onClose}
              disabled={isSaving}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="submit-btn"
              disabled={isSaving}
            >
              {isSaving
                ? "Saving..."
                : selectedEmploye
                  ? "Update Employe"
                  : "Add Employe"}
            </button>

          </div>

        </form>

      </div>
    </div>
  );
}

export default EmployeForm;