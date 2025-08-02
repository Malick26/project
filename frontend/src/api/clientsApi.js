// src/api/clientsApi.js
import axiosClient from "./axiosClient";

const clientsApi = {
  getAllClients: () => axiosClient.get("/clients/"),  // ✅ ton endpoint
  getClientById: (id) => axiosClient.get(`/clients/${id}/`),
  addClient: (data) => axiosClient.post("/clients/", data),
  updateClient: (id, data) => axiosClient.put(`/clients/${id}/`, data),
  deleteClient: (id) => axiosClient.delete(`/clients/${id}/`),
};

export default clientsApi;
