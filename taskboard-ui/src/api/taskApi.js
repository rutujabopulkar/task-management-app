import axios from "axios";

const API_URL = "http://localhost:5213/api/Tasks";

const api = axios.create({
  baseURL: "http://localhost:5213/api",
});

export default api;

//GET ALL TASKS
export const getTasks = (projectId, filters) => {
  return axios.get(`${API_URL}/project/${projectId}`, {
    params: filters,
  });
};

//GET TASK BY ID
export const getTaskById = (id) => {
  return axios.get(`${API_URL}/${id}`);
};

//CREATE TASK
export const createTask = (data) => {
  return axios.post(API_URL, data);
};

//UPDATE TASK (status, edit etc.)
export const updateTask = (id, data) => {
  return axios.put(`${API_URL}/${id}`, data);
};

//DELETE TASK
export const deleteTask = (id) => {
  return axios.delete(`${API_URL}/${id}`);
};