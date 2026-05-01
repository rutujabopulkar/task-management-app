import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./TaskForm.css";

const CreateTask = () => {
  const navigate = useNavigate();

  const [projects, setProjects] = useState([]);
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
    axios
      .get("http://localhost:5213/api/Projects")
      .then((res) => setProjects(res.data))
      .catch((err) => console.log(err));
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: name === "projectId" ? Number(value) : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.projectId === 0) {
      alert("Please select project");
      return;
    }

    setLoading(true);

    try {
      await axios.post("http://localhost:5213/api/Tasks", {
        projectId: Number(formData.projectId),
        title: formData.title.trim(),
        description: formData.description,
        status: formData.status,
        priority: formData.priority,
        dueDate: formData.dueDate || null
      });

      alert("Task Created Successfully");
      navigate(`/projects/${formData.projectId}`);
    } catch (err) {
      console.log("ERROR:", err.response?.data);
      alert("Error creating task");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-wrapper">
      <div className="form-card">
        <h2 className="form-title">Create Task</h2>

        <form onSubmit={handleSubmit}>
          <select
            name="projectId"
            value={formData.projectId}
            onChange={handleChange}
            className="field"
          >
            <option value={0}>Select Project</option>
            {projects.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>

          <input
            type="text"
            name="title"
            placeholder="Task Title"
            value={formData.title}
            onChange={handleChange}
            className="field"
          />

          <textarea
            name="description"
            placeholder="Task Description"
            value={formData.description}
            onChange={handleChange}
            className="field"
            rows="4"
          />

          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="field"
          >
            <option value="Todo">Todo</option>
            <option value="InProgress">InProgress</option>
            <option value="Review">Review</option>
            <option value="Done">Done</option>
          </select>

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

          <input
            type="date"
            name="dueDate"
            value={formData.dueDate}
            onChange={handleChange}
            className="field"
          />

          <button className="btn" disabled={loading}>
            {loading ? "Creating..." : "Create Task"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateTask;