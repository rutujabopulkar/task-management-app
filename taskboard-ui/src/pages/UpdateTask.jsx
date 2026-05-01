import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import "./TaskForm.css";

const columns = ["Todo", "InProgress", "Review", "Done"];

const UpdateTask = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    projectId: 0,
    title: "",
    description: "",
    status: "Todo",
    priority: "Medium",
    dueDate: ""
  });

  useEffect(() => {
  const fetchTask = async () => {
    try {
      console.log("Fetching task id:", id);

      const res = await axios.get(
  `http://localhost:5213/api/Tasks?id=${id}`
);

      console.log("TASK RESPONSE:", res.data);

      const task = res.data;

      setFormData({
        projectId: task.projectId || 0,
        title: task.title || "",
        description: task.description || "",
        status: task.status || "Todo",
        priority: task.priority || "Medium",
        dueDate: task.dueDate ? task.dueDate.split("T")[0] : ""
      });

    } catch (err) {
      console.log("GET TASK ERROR:", err.response?.status);
      console.log("DETAIL:", err.response?.data);

      alert("Failed to load task - API endpoint mismatch");
    }
  };

  fetchTask();
}, [id]);

  // HANDLE INPUT CHANGE
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: name === "projectId" ? Number(value) : value
    });
  };

  //UPDATE TASK
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const payload = {
        projectId: Number(formData.projectId),
        title: formData.title,
        description: formData.description,
        status: formData.status,
        priority: formData.priority,
        dueDate: formData.dueDate
          ? new Date(formData.dueDate).toISOString()
          : null
      };

      console.log("UPDATE PAYLOAD:", payload);

      await axios.put(
        `http://localhost:5213/api/Tasks/${id}`,
        payload
      );

      alert("Task Updated Successfully");

      navigate(`/projects/${formData.projectId}`);
    } catch (err) {
      console.log("UPDATE ERROR:", err.response?.data || err.message);
      alert("Error updating task");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-wrapper">
      <form className="form-card" onSubmit={handleSubmit}>
        <h2 className="form-title">Update Task</h2>

        {/* Title */}
        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          className="field"
          placeholder="Task Title"
        />

        {/* Description */}
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          className="field"
          rows="4"
          placeholder="Task Description"
        />

        {/* Status */}
        <select
          name="status"
          value={formData.status}
          onChange={handleChange}
          className="field"
        >
          {columns.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>

        {/* Priority */}
        <select
          name="priority"
          value={formData.priority}
          onChange={handleChange}
          className="field"
        >
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
          <option value="Critical">Critical</option>
        </select>

        {/* Due Date */}
        <input
          type="date"
          name="dueDate"
          value={formData.dueDate}
          onChange={handleChange}
          className="field"
        />

        {/* BUTTON */}
        <button className="btn" disabled={loading}>
          {loading ? "Updating..." : "Update Task"}
        </button>
      </form>
    </div>
  );
};

export default UpdateTask;