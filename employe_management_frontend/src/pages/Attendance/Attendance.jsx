import { useEffect, useState } from "react";
import "./Attendace.css";

import {
  CalendarDays,
  Search,
  Check,
  Palmtree,
  Save,
  LoaderCircle,
} from "lucide-react";

function Attendance() {
  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split("T")[0]
  );

  const [searchTerm, setSearchTerm] = useState("");

  const [employes, setEmployes] = useState([]);

  const [attendance, setAttendance] = useState({});

  const [loading, setLoading] = useState(true);

  const [saving, setSaving] = useState(false);

  // =========================
  // FETCH EMPLOYEES
  // =========================

  useEffect(() => {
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

        setEmployes(
          Array.isArray(data) ? data : []
        );
      } catch (error) {
        console.error(
          "Error fetching employees:",
          error
        );

        setEmployes([]);
      } finally {
        setLoading(false);
      }
    };

    fetchEmployes();
  }, []);

  // =========================
  // CHANGE ATTENDANCE STATUS
  // =========================

  const handleStatusChange = (id, status) => {
    setAttendance((previous) => ({
      ...previous,
      [id]: status,
    }));
  };

  // =========================
  // FILTER EMPLOYEES
  // =========================

  const filteredEmployes = employes.filter(
    (employe) => {
      const fullName =
        `${employe.firstName || ""} ${
          employe.lastName || ""
        }`.toLowerCase();

      return fullName.includes(
        searchTerm.toLowerCase()
      );
    }
  );

  // =========================
  // SAVE ATTENDANCE
  // =========================

  const handleSave = async () => {
    try {
      setSaving(true);

      const attendanceData = employes.map(
        (employe) => ({
          employeeId: employe.id,
          date: selectedDate,
          status:
            attendance[employe.id] || "Present",
        })
      );

      console.log(
        "Attendance Data:",
        attendanceData
      );

      const token = localStorage.getItem("token");

      const response = await fetch(
        "http://localhost:8080/api/attendance",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",

            ...(token && {
              Authorization: `Bearer ${token}`,
            }),
          },

          body: JSON.stringify(attendanceData),
        }
      );

      if (!response.ok) {
        throw new Error(
          "Failed to save attendance"
        );
      }

      alert("Attendance saved successfully!");

    } catch (error) {
      console.error(
        "Error saving attendance:",
        error
      );

      alert("Failed to save attendance");

    } finally {
      setSaving(false);
    }
  };

  // =========================
  // UI
  // =========================

  return (
    <div className="attendance-page">

      {/* HEADER */}

      <div className="attendance-header">

        <div>
          <h1>Attendance</h1>

          <p>
            Mark and manage daily employee attendance
          </p>
        </div>


        {/* DATE SELECTOR */}

        <div className="date-selector">

          <CalendarDays size={18} />

          <input
            type="date"
            value={selectedDate}
            onChange={(e) =>
              setSelectedDate(e.target.value)
            }
          />

        </div>

      </div>


      {/* TOOLBAR */}

      <div className="attendance-toolbar">

        {/* SEARCH */}

        <div className="attendance-search">

          <Search size={18} />

          <input
            type="text"
            placeholder="Search employee..."
            value={searchTerm}
            onChange={(e) =>
              setSearchTerm(e.target.value)
            }
          />

        </div>


        {/* EMPLOYEE COUNT */}

        <div className="employee-count">

          {filteredEmployes.length} Employees

        </div>

      </div>


      {/* ATTENDANCE TABLE */}

      <div className="attendance-card">

        {/* TABLE HEADER */}

        <div className="attendance-table-header">

          <span>Employee</span>

          <span>Department</span>

          <span>Position</span>

          <span>Status</span>

        </div>


        {/* TABLE CONTENT */}

        <div className="attendance-list">

          {/* LOADING */}

          {loading ? (

            <div className="attendance-loading">

              <LoaderCircle
                size={24}
                className="spinner"
              />

              <p>
                Loading employees...
              </p>

            </div>

          ) : filteredEmployes.length > 0 ? (

            filteredEmployes.map((employe) => (

              <div
                className="attendance-row"
                key={employe.id}
              >

                {/* EMPLOYEE */}

                <div className="attendance-employe">

                  <div className="attendance-avatar">

                    {employe.firstName
                      ?.charAt(0)
                      .toUpperCase()}

                  </div>


                  <div>

                    <h3>

                      {employe.firstName}{" "}
                      {employe.lastName}

                    </h3>


                    <p>

                      EMP
                      {String(
                        employe.id
                      ).padStart(3, "0")}

                    </p>

                  </div>

                </div>


                {/* DEPARTMENT */}

                <div className="attendance-department">

                  {employe.department || "-"}

                </div>


                {/* POSITION */}

                <div className="attendance-position">

                  {employe.position ||
                    employe.jobTitle ||
                    "-"}

                </div>


                {/* STATUS */}

                <div className="attendance-status">


                  {/* PRESENT */}

                  <button
                    type="button"
                    className={`status-option present ${
                      (
                        attendance[employe.id] ||
                        "Present"
                      ) === "Present"
                        ? "selected"
                        : ""
                    }`}
                    onClick={() =>
                      handleStatusChange(
                        employe.id,
                        "Present"
                      )
                    }
                  >

                    <Check size={16} />

                    Present

                  </button>


                  {/* LEAVE */}

                  <button
                    type="button"
                    className={`status-option leave ${
                      attendance[employe.id] ===
                      "Leave"
                        ? "selected"
                        : ""
                    }`}
                    onClick={() =>
                      handleStatusChange(
                        employe.id,
                        "Leave"
                      )
                    }
                  >

                    <Palmtree size={16} />

                    Leave

                  </button>


                </div>

              </div>

            ))

          ) : (

            <div className="no-attendance-employes">

              No employees found

            </div>

          )}

        </div>

      </div>


      {/* SAVE BUTTON */}

      <div className="attendance-actions">

        <button
          type="button"
          className="save-attendance-btn"
          onClick={handleSave}
          disabled={saving || loading}
        >

          {saving ? (

            <>

              <LoaderCircle
                size={18}
                className="spinner"
              />

              Saving...

            </>

          ) : (

            <>

              <Save size={18} />

              Save Attendance

            </>

          )}

        </button>

      </div>

    </div>
  );
}

export default Attendance;