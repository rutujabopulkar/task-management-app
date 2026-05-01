import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import useApi from "../hooks/useApi";
import { getTaskById } from "../services/taskService";
import { getComments, addComment } from "../services/commentService";

const TaskDetail = () => {
  const { taskId } = useParams();

  const { data: task, request: loadTask } = useApi(getTaskById);
  const { data: comments, request: loadComments } = useApi(getComments);

  const [form, setForm] = useState({ author: "", body: "" });

  useEffect(() => {
    loadTask(taskId);
    loadComments(taskId);
  }, [taskId]);

  const handleSubmit = async () => {
    await addComment(taskId, form);
    setForm({ author: "", body: "" });
    loadComments(taskId);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>{task?.title}</h2>
      <p>{task?.description}</p>

      <hr />

      <h3>Comments</h3>

      {comments?.map((c) => (
        <div key={c.id} style={{ border: "1px solid #ccc", margin: 5, padding: 5 }}>
          <b>{c.author}</b>
          <p>{c.body}</p>
        </div>
      ))}

      <h4>Add Comment</h4>

      <input
        placeholder="Author"
        value={form.author}
        onChange={(e) => setForm({ ...form, author: e.target.value })}
      />

      <textarea
        placeholder="Comment"
        value={form.body}
        onChange={(e) => setForm({ ...form, body: e.target.value })}
      />

      <button onClick={handleSubmit}>Submit</button>
    </div>
  );
};

export default TaskDetail;