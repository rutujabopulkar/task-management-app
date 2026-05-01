import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import useApi from "../hooks/useApi";
import { getProjects, deleteProject } from "../services/projectService";
import "./Projects.css";

const Projects = () => {
  const { data, loading, error, request } = useApi(getProjects);
  const navigate = useNavigate();

  useEffect(() => {
    request();
  }, []);

  // ✅ DELETE FUNCTION
  const handleDelete = async (id, e) => {
    e.stopPropagation(); // 🔥 prevents card click

    if (!window.confirm("Delete this project?")) return;

    try {
      await deleteProject(id);
      request(); // reload projects
    } catch (err) {
      console.log(err);
      alert("Error deleting project");
    }
  };

  if (loading) return <p className="loading">Loading projects...</p>;
  if (error) return <p className="error">Error: {JSON.stringify(error)}</p>;

  return (
    <div className="projects-container">
      <h1 className="projects-title">Projects</h1>

      {/* Create Project Button */}
      <button
        className="create-btn"
        onClick={() => navigate("/projects/create")}
      >
        + Create Project
      </button>

      {/* Project Grid */}
      <div className="projects-grid">
        {data?.map((project) => (
          <div
            key={project.id}
            className="project-card"
            onClick={() => navigate(`/projects/${project.id}`)}
          >
            <h3>{project.name}</h3>
            <p>{project.description}</p>

            {/* DELETE BUTTON */}
            <button
              className="delete-btn"
              onClick={(e) => handleDelete(project.id, e)}
            >
              Delete
            </button>

          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;