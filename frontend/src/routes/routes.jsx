// src/routes/routes.jsx
import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Spin } from 'antd';
import LoginPage from '../pages/LoginPage';
import RegisterPage from '../pages/RegisterPage';
import HomePage from '../pages/HomePage';
import ClientsPage from '../pages/ClientsPage'; 
import useAuth from '../hooks/useAuth';
import AppLayout from '../components/Layout';
import ProductsPage from "../pages/ProductsPage";
import InvoicesPage from "../pages/InvoicesPage";



// Ce composant gère les routes de l'application
const AppRoutes = () => {
  const { user, loading } = useAuth();

  // Affiche un indicateur de chargement pendant la vérification de l'authentification
  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <Spin size="large" />
      </div>
    );
  }

  // Si l'utilisateur n'est pas connecté, il ne peut accéder qu'aux pages publiques
  if (!user) {
    return (
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    );
  }

  // Si l'utilisateur est connecté, il peut accéder aux pages privées via AppLayout
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/home" />} />
      <Route path="/login" element={<Navigate to="/home" />} />
      <Route path="/register" element={<Navigate to="/home" />} />
    <Route path="/products" element={<ProductsPage />} />
     <Route path="/clients" element={<ClientsPage />} />

<Route path="/invoices" element={<InvoicesPage />} />

      {/* Les routes privées sont imbriquées dans AppLayout */}
      <Route element={<AppLayout />}>
      </Route>
        <Route path="/home" element={<HomePage />} />

      
      {/* Gère les URL non reconnues pour les utilisateurs connectés */}
      <Route path="*" element={<Navigate to="/home" />} />
    </Routes>
  );
};

export default AppRoutes;
