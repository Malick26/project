// src/pages/ClientsPage.jsx
import React, { useEffect, useState } from "react";
import { Table, Button, Modal, Form, Input, Space, Popconfirm, message, Typography } from "antd";
import { PlusOutlined, EditOutlined, DeleteOutlined } from "@ant-design/icons";
import AppLayout from "../components/Layout";
import clientsApi from "../api/clientsApi";

const { Title } = Typography;

const ClientsPage = () => {
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editingClient, setEditingClient] = useState(null);
  const [form] = Form.useForm();

  // Fonction pour charger la liste des clients depuis l'API
  const fetchClients = async () => {
    setLoading(true);
    try {
      const response = await clientsApi.getAllClients();
      setClients(response.data);
    } catch (error) {
      console.error("Erreur lors de la récupération des clients:", error);
      message.error("Erreur lors de la récupération des clients.");
    } finally {
      setLoading(false);
    }
  };

  // Charger les clients au premier rendu du composant
  useEffect(() => {
    fetchClients();
  }, []);

  // Ouvre la modale pour l'ajout d'un client
  const handleAddClient = () => {
    setIsEditing(false);
    setEditingClient(null);
    form.resetFields();
    setIsModalOpen(true);
  };

  // Ouvre la modale pour la modification d'un client et pré-remplit le formulaire
  const handleEditClient = (client) => {
    setIsEditing(true);
    setEditingClient(client);
    form.setFieldsValue(client);
    setIsModalOpen(true);
  };

  // Gère la soumission du formulaire (ajout ou mise à jour)
  const handleFormSubmit = async (values) => {
    setLoading(true);
    try {
      if (isEditing) {
        // Logique de mise à jour si on est en mode édition
        await clientsApi.updateClient(editingClient.id, values);
        message.success("Client mis à jour avec succès !");
      } else {
        // Logique d'ajout si on est en mode création
        await clientsApi.addClient(values);
        message.success("Client ajouté avec succès !");
      }
      fetchClients(); // Recharger la liste après l'opération
      setIsModalOpen(false); // Fermer la modale
      form.resetFields(); // Réinitialiser le formulaire
    } catch (error) {
      console.error("Erreur lors de la soumission du formulaire:", error);
      message.error("Erreur lors de l'opération.");
    } finally {
      setLoading(false);
    }
  };

  // Gère la suppression d'un client
  const handleDeleteClient = async (id) => {
    try {
      await clientsApi.deleteClient(id);
      message.success("Client supprimé avec succès !");
      fetchClients(); // Recharger la liste
    } catch (error) {
      console.error("Erreur lors de la suppression du client:", error);
      message.error("Erreur lors de la suppression du client.");
    }
  };

  // Définition des colonnes pour le tableau Ant Design
  const columns = [
    { title: "Nom", dataIndex: "name", key: "name" },
    { title: "Email", dataIndex: "email", key: "email" },
    { title: "Téléphone", dataIndex: "phone", key: "phone" },
    {
      title: "Actions",
      key: "actions",
      render: (_, record) => (
        <Space>
          <Button icon={<EditOutlined />} onClick={() => handleEditClient(record)} />
          <Popconfirm
            title="Supprimer ce client ?"
            onConfirm={() => handleDeleteClient(record.id)}
            okText="Oui"
            cancelText="Non"
          >
            <Button icon={<DeleteOutlined />} danger />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <AppLayout>
      <div className="flex justify-between items-center mb-4">
        <Title level={3} className="m-0">Gestion des clients</Title>
        <Button type="primary" icon={<PlusOutlined />} onClick={handleAddClient}>
          Ajouter un client
        </Button>
      </div>

      <Table
        columns={columns}
        dataSource={clients}
        rowKey="id"
        loading={loading}
      />

      <Modal
        title={isEditing ? "Modifier le client" : "Ajouter un client"}
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        footer={null} // Pas de boutons par défaut dans le pied de page
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleFormSubmit}
          initialValues={editingClient}
        >
          <Form.Item label="Nom" name="name" rules={[{ required: true, message: "Nom requis" }]}>
            <Input />
          </Form.Item>
          <Form.Item label="Email" name="email" rules={[{ required: true, type: "email", message: "Email valide requis" }]}>
            <Input />
          </Form.Item>
          <Form.Item label="Téléphone" name="phone" rules={[{ required: true, message: "Téléphone requis" }]}>
            <Input />
          </Form.Item>
          <Form.Item>
            <Button type="primary" htmlType="submit" loading={loading} className="w-full">
              {isEditing ? "Modifier" : "Ajouter"}
            </Button>
          </Form.Item>
        </Form>
      </Modal>
    </AppLayout>
  );
};

export default ClientsPage;
