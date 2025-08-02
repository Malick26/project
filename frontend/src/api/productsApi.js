// src/api/productsApi.js
import axiosClient from "./axiosClient";

const productsApi = {
  /**
   * Récupère la liste de tous les produits.
   * @returns {Promise<Object[]>} - Une promesse qui résout avec la liste des produits.
   */
  getAllProducts: () => axiosClient.get("/products/"), // ✅ ton endpoint

  /**
   * Récupère un produit par son ID.
   * @param {number} id - L'ID du produit.
   * @returns {Promise<Object>} - Une promesse qui résout avec les données du produit.
   */
  getProductById: (id) => axiosClient.get(`/products/${id}/`),

  /**
   * Ajoute un nouveau produit.
   * @param {Object} data - Les données du nouveau produit (name, price, quantity).
   * @returns {Promise<Object>} - Une promesse qui résout avec le produit ajouté.
   */
  addProduct: (data) => axiosClient.post("/products/", data),

  /**
   * Met à jour un produit existant.
   * @param {number} id - L'ID du produit à mettre à jour.
   * @param {Object} data - Les nouvelles données du produit.
   * @returns {Promise<Object>} - Une promesse qui résout avec le produit mis à jour.
   */
  updateProduct: (id, data) => axiosClient.put(`/products/${id}/`, data),

  /**
   * Supprime un produit.
   * @param {number} id - L'ID du produit à supprimer.
   * @returns {Promise<void>} - Une promesse qui résout après la suppression.
   */
  deleteProduct: (id) => axiosClient.delete(`/products/${id}/`),
};

export default productsApi;
