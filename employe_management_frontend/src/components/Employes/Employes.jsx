import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

import {
  Plus,
  Pencil,
  Trash2,
  X,
} from "lucide-react";

import "./Employes.css";

function Employes() {
  const location = useLocation();

  const [employes, setEmployes] = useState([]);
  const [loading, setLoading] = useState(true);

  const [showForm, setShowForm] = useState(false);
  const [editingEmploye, setEditingEmploye] = useState(null);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    department: "",
    position: "",
    status: "Active",
  });

  // ================================
  // FETCH EMPLOYEES
  // ================================

  const fetchEmployes = async () => {
    try {
      setLoading(true);

      const token = localStorage.getItem("token");

      const response = await fetch(
        "http://localhost:8080/api/employes",
        {
          method: "GET",

          headers: {
            "Content-Type": "application/json",

            ...(token && {
              Authorization: `Bearer ${token}`,
            }),
          },
        }
      );

      if (!response.ok) {
        throw new Error("Failed to fetch employees");
      }

      const data = await response.json();

      if (Array.isArray(data)) {
        setEmployes(data);
      } else if (Array.isArray(data.content)) {
        setEmployes(data.content);
      } else {
        setEmployes([]);
      }

    } catch (error) {
      console.error("Employee fetch error:", error);

      setEmployes([]);

    } finally {
      setLoading(false);
    }
  };


  // ================================
  // FETCH EMPLOYEES ON PAGE LOAD
  // ================================

  useEffect(() => {
    fetchEmployes();
  }, []);


  // ================================
  // OPEN ADD FORM FROM DASHBOARD
  // ================================

  useEffect(() => {

    if (location.state?.openAddEmployee) {

      setEditingEmploye(null);

      setFormData({
        firstName: "",
        lastName: "",
        department: "",
        position: "",
        status: "Active",
      });

      setShowForm(true);

      // Remove navigation state
      // so the form doesn't reopen unnecessarily
      window.history.replaceState(
        {},
        document.title
      );
    }

  }, [location.state]);


  // ================================
  // OPEN ADD FORM
  // ================================

  const handleAddEmploye = () => {

    setEditingEmploye(null);

    setFormData({
      firstName: "",
      lastName: "",
      department: "",
      position: "",
      status: "Active",
    });

    setShowForm(true);
  };


  // ================================
  // OPEN EDIT FORM
  // ================================

  const handleEditEmploye = (employe) => {

    setEditingEmploye(employe);

    setFormData({
      firstName: employe.firstName || "",
      lastName: employe.lastName || "",
      department: employe.department || "",

      position:
        employe.position ||
        employe.jobTitle ||
        "",

      status: employe.status || "Active",
    });

    setShowForm(true);
  };


  // ================================
  // HANDLE INPUT
  // ================================

  const handleChange = (event) => {

    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };


  // ================================
  // SUBMIT ADD / EDIT
  // ================================

  const handleSubmit = async (event) => {

    event.preventDefault();

    try {

      const token = localStorage.getItem("token");

      const isEditing =
        editingEmploye !== null;

      const url = isEditing
        ? `http://localhost:8080/api/employes/${editingEmploye.id}`
        : "http://localhost:8080/api/employes";

      const method = isEditing
        ? "PUT"
        : "POST";

      const response = await fetch(url, {

        method,

        headers: {
          "Content-Type": "application/json",

          ...(token && {
            Authorization: `Bearer ${token}`,
          }),
        },

        body: JSON.stringify(formData),
      });

      if (!response.ok) {

        throw new Error(
          `Failed to ${
            isEditing
              ? "update"
              : "create"
          } employee`
        );
      }


      // CLOSE FORM
      setShowForm(false);


      // RESET EDITING STATE
      setEditingEmploye(null);


      // REFRESH EMPLOYEES
      fetchEmployes();

    } catch (error) {

      console.error(error);

      alert(
        editingEmploye
          ? "Failed to update employee"
          : "Failed to add employee"
      );
    }
  };


  // ================================
  // DELETE EMPLOYEE
  // ================================

  const handleDeleteEmploye = async (
    employeId
  ) => {

    const confirmed = window.confirm(
      "Are you sure you want to delete this employee?"
    );

    if (!confirmed) {
      return;
    }

    try {

      const token =
        localStorage.getItem("token");

      const response = await fetch(
        `http://localhost:8080/api/employes/${employeId}`,
        {

          method: "DELETE",

          headers: {

            ...(token && {
              Authorization: `Bearer ${token}`,
            }),

          },

        }
      );

      if (!response.ok) {

        throw new Error(
          "Failed to delete employee"
        );
      }


      // REFRESH EMPLOYEES
      fetchEmployes();

    } catch (error) {

      console.error(error);

      alert(
        "Failed to delete employee"
      );
    }
  };


  // ================================
  // GET EMPLOYEE INITIAL
  // ================================

  const getInitial = (employe) => {

    return (
      employe.firstName?.charAt(0) ||
      "?"
    ).toUpperCase();
  };


  return (

    <div className="employees-page">


      {/* ================================
          HEADER
      ================================= */}

      <div className="employees-header">

        <div>

          <h1>
            Employees
          </h1>

          <p>
            Manage and view all employees
            in your organization.
          </p>

        </div>


        <button
          className="add-employee-btn"
          onClick={handleAddEmploye}
        >

          <Plus size={20} />

          Add Employee

        </button>

      </div>


      {/* ================================
          EMPLOYEE TABLE
      ================================= */}

      <div className="employees-card">


        {loading ? (

          <p className="loading-message">
            Loading employees...
          </p>

        ) : employes.length === 0 ? (

          <p className="empty-message">
            No employees found
          </p>

        ) : (

          <div className="table-container">

            <table className="employees-table">


              <thead>

                <tr>

                  <th>ID</th>

                  <th>
                    Employee
                  </th>

                  <th>
                    Department
                  </th>

                  <th>
                    Position
                  </th>

                  <th>
                    Status
                  </th>

                  <th>
                    Actions
                  </th>

                </tr>

              </thead>


              <tbody>

                {employes.map(
                  (employe) => (

                    <tr
                      key={employe.id}
                    >

                      <td>
                        {employe.id}
                      </td>


                      <td>

                        <div className="employee-name">

                          <div className="employee-avatar">

                            {getInitial(
                              employe
                            )}

                          </div>


                          <span>

                            {employe.firstName}{" "}

                            {employe.lastName}

                          </span>

                        </div>

                      </td>


                      <td>

                        {employe.department ||
                          "N/A"}

                      </td>


                      <td>

                        {employe.position ||
                          employe.jobTitle ||
                          "N/A"}

                      </td>


                      <td>

                        <span
                          className={`status-badge ${
                            employe.status
                              ?.toLowerCase()
                              .trim()
                              .replace(
                                /\s+/g,
                                "-"
                              ) ||
                            "unknown"
                          }`}
                        >

                          {employe.status ||
                            "Unknown"}

                        </span>

                      </td>


                      {/* ACTIONS */}

                      <td>

                        <div className="employee-actions">


                          <button
                            className="edit-btn"
                            onClick={() =>
                              handleEditEmploye(
                                employe
                              )
                            }
                          >

                            <Pencil size={18} />

                          </button>


                          <button
                            className="delete-btn"
                            onClick={() =>
                              handleDeleteEmploye(
                                employe.id
                              )
                            }
                          >

                            <Trash2 size={18} />

                          </button>


                        </div>

                      </td>

                    </tr>

                  )
                )}

              </tbody>

            </table>

          </div>

        )}

      </div>


      {/* ================================
          ADD / EDIT MODAL
      ================================= */}

      {showForm && (

        <div className="modal-overlay">

          <div className="employee-modal">


            {/* MODAL HEADER */}

            <div className="modal-header">

              <div>

                <h2>

                  {editingEmploye
                    ? "Edit Employee"
                    : "Add Employee"}

                </h2>


                <p>

                  {editingEmploye
                    ? "Update employee information."
                    : "Create a new employee profile."}

                </p>

              </div>


              <button
                className="close-modal-btn"
                onClick={() =>
                  setShowForm(false)
                }
              >

                <X size={22} />

              </button>

            </div>


            {/* FORM */}

            <form
              className="employee-form"
              onSubmit={handleSubmit}
            >

              <div className="form-grid">


                {/* FIRST NAME */}

                <div className="form-group">

                  <label>
                    First Name
                  </label>

                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                  />

                </div>


                {/* LAST NAME */}

                <div className="form-group">

                  <label>
                    Last Name
                  </label>

                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    required
                  />

                </div>


                {/* DEPARTMENT */}

                <div className="form-group">

                  <label>
                    Department
                  </label>

                  <input
                    type="text"
                    name="department"
                    value={formData.department}
                    onChange={handleChange}
                    required
                  />

                </div>


                {/* POSITION */}

                <div className="form-group">

                  <label>
                    Position
                  </label>

                  <input
                    type="text"
                    name="position"
                    value={formData.position}
                    onChange={handleChange}
                    required
                  />

                </div>


                {/* STATUS */}

                <div className="form-group form-full">

                  <label>
                    Status
                  </label>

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

              </div>


              {/* FORM BUTTONS */}

              <div className="form-actions">


                <button
                  type="button"
                  className="cancel-btn"
                  onClick={() =>
                    setShowForm(false)
                  }
                >

                  Cancel

                </button>


                <button
                  type="submit"
                  className="save-btn"
                >

                  {editingEmploye
                    ? "Update Employee"
                    : "Add Employee"}

                </button>


              </div>

            </form>

          </div>

        </div>

      )}

    </div>

  );
}

export default Employes;