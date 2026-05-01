import apiClient from "./apiClient";

export const getDashboard = () => {
  return apiClient.get("/dashboard");
};