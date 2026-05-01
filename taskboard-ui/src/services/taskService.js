import axios from "axios";

const BASE_URL = "http://localhost:5213/api";

export const getTasks = (projectId) => {
  return axios.get(`${BASE_URL}/Tasks?projectId=${projectId}`);
};

export const getTaskById = (id) => {
  return axios.get(`${BASE_URL}/Tasks/${id}`);
};

export const createTask = (data) => {
  return axios.post(`${BASE_URL}/Tasks`, data);
};

export const updateTask = (id, data) => {
  return axios.put(`${BASE_URL}/Tasks/${id}`, data);
};

export const deleteTask = (id) => {
  return axios.delete(`${BASE_URL}/Tasks/${id}`);
};