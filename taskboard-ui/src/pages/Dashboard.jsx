import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import useApi from "../hooks/useApi";
import { getDashboard } from "../services/dashboardService";
import "./Dashboard.css";

const Dashboard = () => {
  const { data, loading, error, request } = useApi(getDashboard);
  const navigate = useNavigate();

  useEffect(() => {
    request();
  }, []);

  if (loading) return <p className="center">Loading dashboard...</p>;
  if (error)
    return <p className="error">Error: {JSON.stringify(error)}</p>;

  //Correct mapping from your API
  const totalProjects = data?.totalProjects || 0;
  const totalTasks = data?.totalTasks || 0;
  const overdue = data?.overdueTasks || 0;
  const dueSoon = data?.dueSoon || 0;

  const todo = data?.tasksByStatus?.Todo || 0;
  const inProgress = data?.tasksByStatus?.InProgress || 0;
  const review = data?.tasksByStatus?.Review || 0;
  const done = data?.tasksByStatus?.Done || 0;

  return (
    <div className=".dashboard-container">
      <h1>Dashboard</h1>

      {/* Navigation */}
      <button
        className="nav-btn"
        onClick={() => navigate("/projects")}
      >
        Go to Projects
      </button>

      {/* 📊 Stats */}
      <div className="stats">
        <div className="card total">
          <h2>{totalProjects}</h2>
          <p>Total Projects</p>
        </div>

        <div className="card total">
          <h2>{totalTasks}</h2>
          <p>Total Tasks</p>
        </div>

        <div className="card todo">
          <h2>{todo}</h2>
          <p>Todo</p>
        </div>

        <div className="card progress">
          <h2>{inProgress}</h2>
          <p>In Progress</p>
        </div>

        <div className="card review">
          <h2>{review}</h2>
          <p>Review</p>
        </div>

        <div className="card done">
          <h2>{done}</h2>
          <p>Completed</p>
        </div>

        <div className="card review">
          <h2>{overdue}</h2>
          <p>Overdue</p>
        </div>

        <div className="card progress">
          <h2>{dueSoon}</h2>
          <p>Due Soon</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;