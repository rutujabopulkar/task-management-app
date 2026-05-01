import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import useApi from "../hooks/useApi";
import { getTasks, updateTask, deleteTask } from "../services/taskService";
import axios from "axios";
import "./TaskBoard.css";

const columns = ["Todo", "InProgress", "Review", "Done"];

const TaskBoard = () => {
  const { projectId } = useParams();
  const navigate = useNavigate();

  const { data, loading, error, request } = useApi(getTasks);

  const [comments, setComments] = useState({});
  const [newComment, setNewComment] = useState({});

  useEffect(() => {
    request(projectId);
  }, [projectId]);

  const tasks = data || [];

  // GROUP TASKS
  const groupedTasks = columns.reduce((acc, status) => {
    acc[status] = tasks.filter((t) => t.status === status);
    return acc;
  }, {});

  // LOAD COMMENTS
  const loadComments = async (taskId) => {
    try {
      const res = await axios.get(
        `http://localhost:5213/api/comments/${taskId}`
      );
      setComments((prev) => ({ ...prev, [taskId]: res.data }));
    } catch (err) {
      console.log(err);
    }
  };

  // ADD COMMENT
  const handleAddComment = async (taskId) => {
    try {
      await axios.post(
        `http://localhost:5213/api/comments/${taskId}`,
        {
          text: newComment[taskId] || ""
        }
      );

      setNewComment((prev) => ({ ...prev, [taskId]: "" }),
      loadComments(taskId))
    } catch (err) {
      console.log(err);
    }
  };

  // STATUS CHANGE
  const handleStatusChange = async (task, newStatus) => {
    try {
      await updateTask(task.id, {
        ...task,
        status: newStatus,
      });

      request(projectId);
    } catch (err) {
      console.error(err);
    }
  };

  // DELETE TASK
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this task?")) return;

    try {
      await deleteTask(id);
      request(projectId);
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error loading tasks</p>;

  return (
    <div className="board-container">

      {/* HEADER */}
      <div className="board-header">
        <h1>Task Board</h1>

        <button
          className="create-task-btn"
          onClick={() => navigate(`/tasks/create`)}
        >
          + Create Task
        </button>
      </div>

      {/* BOARD */}
      <div className="board">
        {columns.map((status) => (
          <div key={status} className="column">
            <h2>{status}</h2>

            {groupedTasks[status].map((task) => (
              <div key={task.id} className="card">

                <h3>{task.title}</h3>
                <p>{task.description}</p>

                {/* STATUS */}
                <select
                  value={task.status}
                  onChange={(e) =>
                    handleStatusChange(task, e.target.value)
                  }
                >
                  {columns.map((col) => (
                    <option key={col}>{col}</option>
                  ))}
                </select>

                {/* FOOTER */}
                <div className="card-footer">
                  <span className={`priority ${task.priority}`}>
                    {task.priority}
                  </span>

                  <span>
                    {task.dueDate
                      ? new Date(task.dueDate).toLocaleDateString()
                      : "No date"}
                  </span>
                </div>

                {/* ACTIONS */}
                <div style={{ display: "flex", gap: "8px" }}>
                  <button
                    className="update-btn"
                    onClick={() => navigate(`/tasks/update/${task.id}`)}
                  >
                    Update
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(task.id)}
                  >
                    Delete
                  </button>
                </div>

                {/* ================= COMMENTS ================= */}

                <div className="comment-box">

                  {/* COMMENT LIST */}
                  {comments[task.id]?.map((c) => (
                    <p key={c.id}>• {c.text}</p>
                  ))}

                  {/* INPUT */}
                  <input
                    type="text"
                    placeholder="Add comment"
                    value={newComment[task.id] || ""}
                    onChange={(e) =>
                      setNewComment({
                        ...newComment,
                        [task.id]: e.target.value
                      })
                    }
                  />

                  {/* BUTTON ROW */}
                  <div className="button-row">
                    <button onClick={() => loadComments(task.id)}>
                      Show Comments
                    </button>

                    <button onClick={() => handleAddComment(task.id)}>
                      Add
                    </button>
                  </div>

                </div>

                {/* =========================================== */}

              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default TaskBoard;