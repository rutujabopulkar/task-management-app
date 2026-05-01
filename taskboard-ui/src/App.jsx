import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Projects from "./pages/Projects";
import CreateProject from "./pages/CreateProject";
import TaskBoard from "./pages/TaskBoard";
import TaskDetail from "./pages/TaskDetail";
import CreateTask from "./pages/CreateTask";
import UpdateTask from "./pages/UpdateTask";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/projects/create" element={<CreateProject />} />
        <Route path="/projects/:projectId" element={<TaskBoard />} />
        <Route path="/tasks/:taskId" element={<TaskDetail />} />
        <Route path="/tasks/create" element={<CreateTask />} />
        <Route path="/tasks/update/:id" element={<UpdateTask />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;