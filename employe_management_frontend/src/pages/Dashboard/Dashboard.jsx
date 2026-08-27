import {
  Users,
  UserCheck,
  UserX,
  Building2,
  ArrowUpRight,
  Activity,
  UserPlus,
  Briefcase,
  Clock3,
  UserRound,
  Trash2,
} from "lucide-react";

import {
  useEffect,
  useState,
} from "react";

import { useNavigate } from "react-router-dom";

import "./Dashboard.css";

function Dashboard() {

  const navigate = useNavigate();


  // =========================
  // STATISTICS
  // =========================

  const [totalEmployees, setTotalEmployees] = useState(0);

  const [activeEmployees, setActiveEmployees] = useState(0);

  const [inactiveEmployees, setInactiveEmployees] = useState(0);

  const [departments, setDepartments] = useState(0);


  // =========================
  // RECENT EMPLOYEES
  // =========================

  const [recentEmployes, setRecentEmployes] = useState([]);


  // =========================
  // ACTIVITIES
  // =========================

  const [activities, setActivities] = useState([]);


  // =========================
  // LOADING
  // =========================

  const [loading, setLoading] = useState(true);


  // =========================
  // ERROR
  // =========================

  const [error, setError] = useState("");


  // =========================
  // GET EMPLOYEE NAME
  // =========================

  const getEmployeeName = (employe) => {

    const firstName = employe.firstName || "";

    const lastName = employe.lastName || "";

    const fullName = `${firstName} ${lastName}`.trim();

    return (
      fullName ||
      employe.name ||
      employe.fullName ||
      employe.employeeName ||
      "Employee"
    );

  };


  // =========================
  // GET EMPLOYEE ROLE
  // =========================

  const getEmployeeRole = (employe) => {

    return (
      employe.position ||
      employe.designation ||
      employe.role ||
      "Employee"
    );

  };


  // =========================
  // FORMAT DATE
  // =========================

  const formatDate = (date) => {

    if (!date) {
      return "Recently joined";
    }

    try {

      return new Date(date).toLocaleDateString(
        "en-GB",
        {
          day: "2-digit",
          month: "short",
          year: "numeric",
        }
      );

    } catch {

      return "Recently joined";

    }

  };


  // =========================
  // FORMAT ACTIVITY DATE
  // =========================

  const formatActivityDate = (date) => {

    if (!date) {
      return "Recently";
    }

    try {

      const activityDate = new Date(date);

      const today = new Date();

      const difference =
        today.getTime() -
        activityDate.getTime();

      const days =
        Math.floor(
          difference / (1000 * 60 * 60 * 24)
        );

      if (days === 0) {
        return "Today";
      }

      if (days === 1) {
        return "Yesterday";
      }

      return activityDate.toLocaleDateString(
        "en-GB",
        {
          day: "2-digit",
          month: "short",
        }
      );

    } catch {

      return "Recently";

    }

  };


  // =========================
  // GET ACTIVITY DOT COLOR
  // =========================

  const getActivityDotColor = (index) => {

    const colors = [
      "blue-dot",
      "green-dot",
      "orange-dot",
    ];

    return colors[index % colors.length];

  };


  // =========================
  // FETCH ACTIVITIES
  // =========================

  const fetchActivities = async (headers) => {

    try {

      const activityResponse = await fetch(
        "http://localhost:8080/api/activities",
        {
          method: "GET",
          headers,
        }
      );

      if (!activityResponse.ok) {

        console.error(
          "Unable to load activities:",
          activityResponse.status
        );

        setActivities([]);

        return;

      }

      const activityData =
        await activityResponse.json();

      console.log(
        "Activities:",
        activityData
      );

      if (Array.isArray(activityData)) {

        setActivities(
          activityData.slice(0, 5)
        );

      } else if (
        Array.isArray(activityData.content)
      ) {

        setActivities(
          activityData.content.slice(0, 5)
        );

      } else {

        setActivities([]);

      }

    } catch (activityError) {

      console.error(
        "Activity Error:",
        activityError
      );

      setActivities([]);

    }

  };


  // =========================
  // DELETE ACTIVITY
  // =========================

  const deleteActivity = async (activityId) => {

    if (!activityId) {
      return;
    }

    const confirmDelete =
      window.confirm(
        "Are you sure you want to delete this activity?"
      );

    if (!confirmDelete) {
      return;
    }

    try {

      const token =
        localStorage.getItem("token");

      const headers = {
        "Content-Type":
          "application/json",
      };

      if (token) {

        headers.Authorization =
          `Bearer ${token}`;

      }

      const response = await fetch(
        `http://localhost:8080/api/activities/${activityId}`,
        {
          method: "DELETE",
          headers,
        }
      );

      if (!response.ok) {

        throw new Error(
          "Unable to delete activity"
        );

      }

      setActivities((previousActivities) =>
        previousActivities.filter(
          (activity) =>
            activity.id !== activityId
        )
      );

    } catch (deleteError) {

      console.error(
        "Delete Activity Error:",
        deleteError
      );

      alert(
        "Unable to delete activity"
      );

    }

  };


  // =========================
  // FETCH DASHBOARD DATA
  // =========================

  useEffect(() => {

    const fetchDashboardData = async () => {

      try {

        setLoading(true);

        setError("");


        // =========================
        // TOKEN
        // =========================

        const token =
          localStorage.getItem("token");


        // =========================
        // HEADERS
        // =========================

        const headers = {
          "Content-Type":
            "application/json",
        };

        if (token) {

          headers.Authorization =
            `Bearer ${token}`;

        }


        // =========================
        // GET ALL EMPLOYEES
        // =========================

        const employeesResponse =
          await fetch(
            "http://localhost:8080/api/employes",
            {
              method: "GET",
              headers,
            }
          );


        if (!employeesResponse.ok) {

          throw new Error(
            `Unable to load employees: ${employeesResponse.status}`
          );

        }


        const employeesData =
          await employeesResponse.json();


        console.log(
          "All Employees:",
          employeesData
        );


        const employees =
          Array.isArray(employeesData)
            ? employeesData
            : Array.isArray(
                employeesData.content
              )
            ? employeesData.content
            : [];


        // =========================
        // TOTAL EMPLOYEES
        // =========================

        setTotalEmployees(
          employees.length
        );


        // =========================
        // ACTIVE EMPLOYEES
        // =========================

        const activeCount =
          employees.filter((employe) => {

            const status =
              employe.status
                ?.toString()
                .trim()
                .toLowerCase();

            return status === "active";

          }).length;


        setActiveEmployees(
          activeCount
        );


        // =========================
        // INACTIVE EMPLOYEES
        // =========================

        const inactiveCount =
          employees.filter((employe) => {

            const status =
              employe.status
                ?.toString()
                .trim()
                .toLowerCase();

            return status === "inactive";

          }).length;


        setInactiveEmployees(
          inactiveCount
        );


        // =========================
        // DEPARTMENTS COUNT
        // =========================

        const uniqueDepartments =
          new Set(

            employees
              .map(
                (employe) =>
                  employe.department
              )
              .filter(
                (department) =>
                  department &&
                  department
                    .toString()
                    .trim() !== ""
              )

          );


        setDepartments(
          uniqueDepartments.size
        );


        // =========================
        // GET RECENT EMPLOYEES
        // =========================

        try {

          const recentResponse =
            await fetch(
              "http://localhost:8080/api/employes/recent",
              {
                method: "GET",
                headers,
              }
            );


          if (recentResponse.ok) {

            const recentData =
              await recentResponse.json();


            console.log(
              "Recent Employees:",
              recentData
            );


            if (
              Array.isArray(recentData)
            ) {

              setRecentEmployes(
                recentData
              );

            } else {

              setRecentEmployes([]);

            }

          } else {

            const fallbackEmployees =
              [...employees]
                .sort(
                  (a, b) =>
                    (b.id || 0) -
                    (a.id || 0)
                )
                .slice(0, 3);


            setRecentEmployes(
              fallbackEmployees
            );

          }

        } catch (recentError) {

          console.error(
            "Recent Employees Error:",
            recentError
          );


          const fallbackEmployees =
            [...employees]
              .sort(
                (a, b) =>
                  (b.id || 0) -
                  (a.id || 0)
              )
              .slice(0, 3);


          setRecentEmployes(
            fallbackEmployees
          );

        }


        // =========================
        // GET ACTIVITIES
        // =========================

        await fetchActivities(headers);


      } catch (error) {

        console.error(
          "Dashboard Error:",
          error
        );


        setError(
          "Unable to load dashboard data. Please check your backend."
        );


        setTotalEmployees(0);

        setActiveEmployees(0);

        setInactiveEmployees(0);

        setDepartments(0);

        setRecentEmployes([]);

        setActivities([]);

      } finally {

        setLoading(false);

      }

    };


    fetchDashboardData();

  }, []);


  // =========================
  // LOADING
  // =========================

  if (loading) {

    return (

      <div className="dashboard">

        <h2>
          Loading dashboard...
        </h2>

      </div>

    );

  }


  // =========================
  // RETURN
  // =========================

  return (

    <div className="dashboard">


      {/* =========================
          DASHBOARD HEADER
      ========================= */}

      <div className="dashboard-header">

        <h1>
          Dashboard
        </h1>

        <p>
          Welcome back! Here's what's happening today.
        </p>

      </div>


      {/* =========================
          ERROR
      ========================= */}

      {error && (

        <p
          style={{
            color: "#dc2626",
            marginBottom: "20px",
          }}
        >
          {error}
        </p>

      )}


      {/* =========================
          STATISTICS CARDS
      ========================= */}

      <div className="stats-grid">


        {/* TOTAL EMPLOYEES */}

        <div className="stat-card">

          <div className="stat-icon total-icon">

            <Users size={28} />

          </div>

          <div>

            <p>
              Total Employees
            </p>

            <h2>
              {totalEmployees}
            </h2>

            <span>
              All employees
            </span>

          </div>

        </div>


        {/* ACTIVE EMPLOYEES */}

        <div className="stat-card">

          <div className="stat-icon active-icon">

            <UserCheck size={28} />

          </div>

          <div>

            <p>
              Active Employees
            </p>

            <h2>
              {activeEmployees}
            </h2>

            <span>
              Currently active
            </span>

          </div>

        </div>


        {/* INACTIVE EMPLOYEES */}

        <div className="stat-card">

          <div className="stat-icon leave-icon">

            <UserX size={28} />

          </div>

          <div>

            <p>
              Inactive Employees
            </p>

            <h2>
              {inactiveEmployees}
            </h2>

            <span>
              Currently inactive
            </span>

          </div>

        </div>


        {/* DEPARTMENTS */}

        <div className="stat-card">

          <div className="stat-icon department-icon">

            <Building2 size={28} />

          </div>

          <div>

            <p>
              Departments
            </p>

            <h2>
              {departments}
            </h2>

            <span>
              Available teams
            </span>

          </div>

        </div>

      </div>


      {/* =========================
          RECENT ACTIVITY
          + QUICK ACTIONS
      ========================= */}

      <div className="dashboard-bottom">


        {/* =========================
            RECENT ACTIVITY
        ========================= */}

        <div className="recent-activity-card">

          <div className="activity-header">

            <div>

              <h2>
                Recent Activity
              </h2>

              <p>
                Latest updates from your organization
              </p>

            </div>

            <Activity size={24} />

          </div>


          <div className="activity-list">

            {activities.length === 0 ? (

              <p className="no-employes">
                No recent activity found
              </p>

            ) : (

              activities.map(
                (activity, index) => (

                  <div
                    className="activity-item"
                    key={activity.id || index}
                  >

                    <div
                      className={`activity-dot ${getActivityDotColor(index)}`}
                    />


                    <div className="activity-content">

                      <h4>

                        {activity.title ||
                          activity.activityType ||
                          "Activity"}

                      </h4>


                      <p>

                        {activity.description ||
                          activity.message ||
                          "Organization activity"}

                      </p>

                    </div>


                    <span>

                      {formatActivityDate(
                        activity.createdAt ||
                        activity.date ||
                        activity.activityDate
                      )}

                    </span>


                    <button
                      type="button"
                      className="delete-activity-btn"
                      onClick={() =>
                        deleteActivity(
                          activity.id
                        )
                      }
                      title="Delete activity"
                    >

                      <Trash2 size={17} />

                    </button>

                  </div>

                )
              )

            )}

          </div>

        </div>


        {/* =========================
            QUICK ACTIONS
        ========================= */}

        <div className="quick-actions-card">

          <div className="quick-actions-header">

            <h2>
              Quick Actions
            </h2>

            <p>
              Frequently used actions
            </p>

          </div>


          <div className="quick-actions-list">


            {/* ADD EMPLOYEE */}

            <button
              type="button"
              className="quick-action"
              onClick={() =>
                navigate(
                  "/employees",
                  {
                    state: {
                      openAddEmployee: true,
                    },
                  }
                )
              }
            >

              <div className="quick-action-icon add-action">

                <UserPlus size={25} />

              </div>


              <div>

                <h3>
                  Add Employee
                </h3>

                <span>
                  Add a new employee
                </span>

              </div>


              <ArrowUpRight size={20} />

            </button>


            {/* VIEW EMPLOYEES */}

            <button
              type="button"
              className="quick-action"
              onClick={() =>
                navigate("/employees")
              }
            >

              <div className="quick-action-icon attendance-action">

                <Users size={25} />

              </div>


              <div>

                <h3>
                  View Employees
                </h3>

                <span>
                  Manage all employees
                </span>

              </div>


              <ArrowUpRight size={20} />

            </button>


            {/* PROJECTS */}

            <button
              type="button"
              className="quick-action"
              onClick={() =>
                navigate("/projects")
              }
            >

              <div className="quick-action-icon project-action">

                <Briefcase size={25} />

              </div>


              <div>

                <h3>
                  Projects
                </h3>

                <span>
                  View organization projects
                </span>

              </div>


              <ArrowUpRight size={20} />

            </button>

          </div>

        </div>

      </div>


      {/* =========================
          RECENT JOINED EMPLOYEES
      ========================= */}

      <div className="activity-card recent-joined-card">

        <div className="activity-header">

          <div>

            <h2>
              Recent Joined Employees
            </h2>

            <p>
              Latest employees who joined the organization
            </p>

          </div>

          <UserRound size={24} />

        </div>


        <div className="recent-employes-list">

          {recentEmployes.length === 0 ? (

            <p className="no-employes">
              No recent employees found
            </p>

          ) : (

            recentEmployes.map(
              (employe) => {

                const employeeName =
                  getEmployeeName(employe);

                const employeeRole =
                  getEmployeeRole(employe);


                return (

                  <div
                    className="recent-employe"
                    key={employe.id}
                  >

                    <div className="recent-avatar">

                      {employeeName
                        .charAt(0)
                        .toUpperCase()}

                    </div>


                    <div className="recent-employe-info">

                      <h3>
                        {employeeName}
                      </h3>

                      <p>

                        {employeeRole}

                        {" • "}

                        {employe.department ||
                          "No Department"}

                      </p>

                    </div>


                    <div className="recent-date">

                      <Clock3
                        size={16}
                        style={{
                          marginRight: "6px",
                          verticalAlign:
                            "middle",
                        }}
                      />

                      {formatDate(
                        employe.joinDate ||
                        employe.createdAt
                      )}

                    </div>

                  </div>

                );

              }
            )

          )}

        </div>

      </div>

    </div>

  );

}

export default Dashboard;