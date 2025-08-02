// src/api/invoiceApi.js
import axiosClient from "./axiosClient";

const invoiceApi = {
  // Récupère toutes les factures
  getAllInvoices: () => axiosClient.get("/invoices/"),

  // Récupère une facture par ID
  getInvoiceById: (id) => axiosClient.get(`/invoices/${id}/`),

  // Crée une nouvelle facture (client, created_by)
  createInvoice: (data) => axiosClient.post("/invoices/", data),

  // Ajoute un produit à une facture
  addInvoiceItem: (data) => axiosClient.post("/invoice-items/", data),

  // Supprime une facture
  deleteInvoice: (id) => axiosClient.delete(`/invoices/${id}/`),
};

export default invoiceApi;
