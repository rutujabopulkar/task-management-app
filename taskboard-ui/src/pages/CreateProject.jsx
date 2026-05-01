import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./ProjectForm.css";

const CreateProject = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    description: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:5213/api/Projects", form);
      alert("Project Created Successfully");
      navigate("/projects");
    } catch (err) {
      console.log(err);
      alert("Error creating project");
    }
  };

  return (
    <div className="page-wrapper">
      <form className="form-card" onSubmit={handleSubmit}>
        <h2 className="form-title">Create Project</h2>

        <input
          type="text"
          name="name"
          placeholder="Project Name"
          value={form.name}
          onChange={handleChange}
          className="field"
        />

        <textarea
          name="description"
          placeholder="Project Description"
          value={form.description}
          onChange={handleChange}
          className="field"
          rows="4"
        />

        <button className="btn" type="submit">
          Create
        </button>
      </form>
    </div>
  );
};

export default CreateProject;