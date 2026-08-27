import { useEffect, useState } from "react";
import "../projects/Projects.css";

import {
  Plus,
  Users,
  CalendarDays,
  Pencil,
  Trash2,
} from "lucide-react";

const API_URL = "http://localhost:8080/api/projects";

function Projects() {
  const [projects, setProjects] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [loading, setLoading] = useState(true);

  // ================================
  // GET ALL PROJECTS
  // ================================

  const fetchProjects = async () => {
    try {
      setLoading(true);

      const token = localStorage.getItem("token");

      const response = await fetch(API_URL, {
        headers: {
          "Content-Type": "application/json",

          ...(token && {
            Authorization: `Bearer ${token}`,
          }),
        },
      });

      if (!response.ok) {
        throw new Error("Failed to fetch projects");
      }

      const data = await response.json();

      setProjects(data);
    } catch (error) {
      console.error("Error fetching projects:", error);
      alert("Unable to load projects");
    } finally {
      setLoading(false);
    }
  };


  // LOAD PROJECTS WHEN PAGE OPENS

  useEffect(() => {
    fetchProjects();
  }, []);


  // ================================
  // ADD PROJECT
  // ================================

  const handleAddProject = () => {
    setSelectedProject(null);
    setShowForm(true);
  };


  // ================================
  // EDIT PROJECT
  // ================================

  const handleEdit = (project) => {
    setSelectedProject(project);
    setShowForm(true);
  };


  // ================================
  // DELETE PROJECT
  // ================================

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this project?"
    );

    if (!confirmDelete) {
      return;
    }

    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        `${API_URL}/${id}`,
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
        throw new Error("Failed to delete project");
      }

      await fetchProjects();

      alert("Project deleted successfully");

    } catch (error) {
      console.error("Error deleting project:", error);

      alert("Unable to delete project");
    }
  };


  // ================================
  // ADD OR UPDATE PROJECT
  // ================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);

    const projectData = {
      name: formData.get("name"),

      description: formData.get("description"),

      employees: Number(
        formData.get("employees")
      ),

      startDate: formData.get("startDate"),

      endDate: formData.get("endDate"),

      progress: Number(
        formData.get("progress")
      ),

      status: formData.get("status"),
    };


    try {
      const token = localStorage.getItem("token");

      let url = API_URL;

      let method = "POST";


      // UPDATE PROJECT

      if (selectedProject) {
        url = `${API_URL}/${selectedProject.id}`;

        method = "PUT";
      }


      const response = await fetch(
        url,
        {
          method,

          headers: {
            "Content-Type": "application/json",

            ...(token && {
              Authorization: `Bearer ${token}`,
            }),
          },

          body: JSON.stringify(projectData),
        }
      );


      if (!response.ok) {
        throw new Error(
          selectedProject
            ? "Failed to update project"
            : "Failed to create project"
        );
      }


      await fetchProjects();


      setShowForm(false);

      setSelectedProject(null);


      alert(
        selectedProject
          ? "Project updated successfully"
          : "Project added successfully"
      );

    } catch (error) {
      console.error("Error saving project:", error);

      alert("Unable to save project");
    }
  };


  // ================================
  // FORMAT DATE
  // ================================

  const formatDate = (date) => {
    if (!date) return "-";

    return new Date(date).toLocaleDateString(
      "en-GB",
      {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }
    );
  };


  // ================================
  // CLOSE FORM
  // ================================

  const closeForm = () => {
    setShowForm(false);

    setSelectedProject(null);
  };


  return (
    <div className="projects-page">

      {/* PAGE HEADER */}

      <div className="projects-header">

        <div>

          <h1>
            Projects
          </h1>

          <p>
            Manage and track all organization projects
          </p>

        </div>


        <button
          className="add-project-btn"
          onClick={handleAddProject}
        >

          <Plus size={18} />

          Add Project

        </button>

      </div>


      {/* PROJECT LIST */}

      <div className="projects-list">

        {loading ? (

          <div className="no-projects">

            <h3>
              Loading Projects...
            </h3>

          </div>

        ) : projects.length > 0 ? (

          projects.map((project) => (

            <div
              className="project-card"
              key={project.id}
            >


              {/* TOP SECTION */}

              <div className="project-card-header">

                <div className="project-title">

                  <h2>
                    {project.name}
                  </h2>

                  <p>
                    {project.description}
                  </p>

                </div>


                <span
                  className={`project-status ${project.status
                    .toLowerCase()
                    .replace(/\s/g, "-")}`}
                >

                  {project.status}

                </span>

              </div>


              {/* PROJECT DETAILS */}

              <div className="project-details">


                {/* ASSIGNED EMPLOYEES */}

                <div className="project-detail">

                  <Users size={18} />

                  <div>

                    <span>
                      Assigned Employees
                    </span>

                    <strong>
                      {project.employees} Members
                    </strong>

                  </div>

                </div>


                {/* START DATE */}

                <div className="project-detail">

                  <CalendarDays size={18} />

                  <div>

                    <span>
                      Start Date
                    </span>

                    <strong>
                      {formatDate(project.startDate)}
                    </strong>

                  </div>

                </div>


                {/* END DATE */}

                <div className="project-detail">

                  <CalendarDays size={18} />

                  <div>

                    <span>
                      End Date
                    </span>

                    <strong>
                      {formatDate(project.endDate)}
                    </strong>

                  </div>

                </div>

              </div>


              {/* PROGRESS */}

              <div className="project-progress">

                <div className="progress-header">

                  <span>
                    Progress
                  </span>

                  <strong>
                    {project.progress}%
                  </strong>

                </div>


                <div className="progress-bar">

                  <div
                    className="progress-fill"
                    style={{
                      width: `${project.progress}%`,
                    }}
                  />

                </div>

              </div>


              {/* ACTIONS */}

              <div className="project-actions">

                <button
                  className="project-edit-btn"
                  onClick={() =>
                    handleEdit(project)
                  }
                >

                  <Pencil size={17} />

                  Edit

                </button>


                <button
                  className="project-delete-btn"
                  onClick={() =>
                    handleDelete(project.id)
                  }
                >

                  <Trash2 size={17} />

                  Delete

                </button>

              </div>

            </div>

          ))

        ) : (

          <div className="no-projects">

            <h3>
              No Projects Found
            </h3>

            <p>
              Create your first project to get started.
            </p>

          </div>

        )}

      </div>


      {/* ADD / EDIT PROJECT FORM */}

      {showForm && (

        <div className="project-form-overlay">

          <div className="project-form-container">


            {/* FORM HEADER */}

            <div className="project-form-header">

              <div>

                <h2>

                  {selectedProject
                    ? "Update Project"
                    : "Add New Project"}

                </h2>


                <p>

                  {selectedProject
                    ? "Update the project details below"
                    : "Enter the project details below"}

                </p>

              </div>


              <button
                className="project-close-btn"
                onClick={closeForm}
              >
                ×
              </button>

            </div>


            {/* FORM */}

            <form
              onSubmit={handleSubmit}
              className="project-form"
            >


              {/* PROJECT NAME */}

              <div className="project-form-group">

                <label>
                  Project Name
                </label>

                <input
                  type="text"
                  name="name"
                  placeholder="Enter project name"
                  defaultValue={
                    selectedProject?.name || ""
                  }
                  required
                />

              </div>


              {/* DESCRIPTION */}

              <div className="project-form-group">

                <label>
                  Description
                </label>

                <textarea
                  name="description"
                  placeholder="Enter project description"
                  defaultValue={
                    selectedProject?.description || ""
                  }
                  required
                />

              </div>


              <div className="project-form-row">


                {/* EMPLOYEES */}

                <div className="project-form-group">

                  <label>
                    Assigned Employees
                  </label>

                  <input
                    type="number"
                    name="employees"
                    min="1"
                    placeholder="Number of employees"
                    defaultValue={
                      selectedProject?.employees || ""
                    }
                    required
                  />

                </div>


                {/* STATUS */}

                <div className="project-form-group">

                  <label>
                    Status
                  </label>

                  <select
                    name="status"
                    defaultValue={
                      selectedProject?.status ||
                      "Not Started"
                    }
                  >

                    <option value="Not Started">
                      Not Started
                    </option>

                    <option value="In Progress">
                      In Progress
                    </option>

                    <option value="Completed">
                      Completed
                    </option>

                  </select>

                </div>

              </div>


              {/* DATES */}

              <div className="project-form-row">


                {/* START DATE */}

                <div className="project-form-group">

                  <label>
                    Start Date
                  </label>

                  <input
                    type="date"
                    name="startDate"
                    defaultValue={
                      selectedProject?.startDate || ""
                    }
                    required
                  />

                </div>


                {/* END DATE */}

                <div className="project-form-group">

                  <label>
                    End Date
                  </label>

                  <input
                    type="date"
                    name="endDate"
                    defaultValue={
                      selectedProject?.endDate || ""
                    }
                    required
                  />

                </div>

              </div>


              {/* PROGRESS */}

              <div className="project-form-group">

                <label>
                  Progress (%)
                </label>

                <input
                  type="number"
                  name="progress"
                  min="0"
                  max="100"
                  placeholder="Enter progress percentage"
                  defaultValue={
                    selectedProject?.progress ?? 0
                  }
                  required
                />

              </div>


              {/* BUTTONS */}

              <div className="project-form-actions">

                <button
                  type="button"
                  className="project-cancel-btn"
                  onClick={closeForm}
                >

                  Cancel

                </button>


                <button
                  type="submit"
                  className="project-submit-btn"
                >

                  {selectedProject
                    ? "Update Project"
                    : "Add Project"}

                </button>

              </div>

            </form>

          </div>

        </div>

      )}

    </div>
  );
}

export default Projects;