// src/pages/ProductsPage.jsx
import React, { useEffect, useState } from "react";
import { Table, Button, Modal, Form, Input, Space, Popconfirm, message, Typography } from "antd";
import { PlusOutlined, EditOutlined, DeleteOutlined } from "@ant-design/icons";
import AppLayout from "../components/Layout";
import productsApi from "../api/productsApi";

const { Title } = Typography;

const ProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [form] = Form.useForm();

  // Fonction pour charger la liste des produits depuis l'API
  const fetchProducts = async () => {
    setLoading(true);
    try {
      const response = await productsApi.getAllProducts();
      setProducts(response.data);
    } catch (error) {
      console.error("Erreur lors de la récupération des produits:", error);
      message.error("Erreur lors de la récupération des produits.");
    } finally {
      setLoading(false);
    }
  };

  // Charger les produits au premier rendu du composant
  useEffect(() => {
    fetchProducts();
  }, []);

  // Ouvre la modale pour l'ajout d'un produit
  const handleAddProduct = () => {
    setIsEditing(false);
    setEditingProduct(null);
    form.resetFields();
    setIsModalOpen(true);
  };

  // Ouvre la modale pour la modification d'un produit et pré-remplit le formulaire
  const handleEditProduct = (product) => {
    setIsEditing(true);
    setEditingProduct(product);
    form.setFieldsValue(product);
    setIsModalOpen(true);
  };

  // Gère la soumission du formulaire (ajout ou mise à jour)
  const handleFormSubmit = async (values) => {
    setLoading(true);
    try {
      if (isEditing) {
        await productsApi.updateProduct(editingProduct.id, values);
        message.success("Produit mis à jour avec succès !");
      } else {
        await productsApi.addProduct(values);
        message.success("Produit ajouté avec succès !");
      }
      fetchProducts();
      setIsModalOpen(false);
      form.resetFields();
    } catch (error) {
      console.error("Erreur lors de la soumission du formulaire:", error);
      message.error("Erreur lors de l'opération.");
    } finally {
      setLoading(false);
    }
  };

  // Gère la suppression d'un produit
  const handleDeleteProduct = async (id) => {
    try {
      await productsApi.deleteProduct(id);
      message.success("Produit supprimé avec succès !");
      fetchProducts();
    } catch (error) {
      console.error("Erreur lors de la suppression du produit:", error);
      message.error("Erreur lors de la suppression du produit.");
    }
  };

  // Définition des colonnes pour le tableau Ant Design
  const columns = [
    { title: "Nom", dataIndex: "name", key: "name" },
    { title: "Prix", dataIndex: "price", key: "price" },
    { title: "Quantité", dataIndex: "quantity", key: "quantity" },
    {
      title: "Actions",
      key: "actions",
      render: (_, record) => (
        <Space>
          <Button icon={<EditOutlined />} onClick={() => handleEditProduct(record)} />
          <Popconfirm
            title="Supprimer ce produit ?"
            onConfirm={() => handleDeleteProduct(record.id)}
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
        <Title level={3} className="m-0">Gestion des produits</Title>
        <Button type="primary" icon={<PlusOutlined />} onClick={handleAddProduct}>
          Ajouter un produit
        </Button>
      </div>

      <Table
        columns={columns}
        dataSource={products}
        rowKey="id"
        loading={loading}
      />

      <Modal
        title={isEditing ? "Modifier le produit" : "Ajouter un produit"}
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        footer={null}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleFormSubmit}
          initialValues={editingProduct}
        >
          <Form.Item label="Nom" name="name" rules={[{ required: true, message: "Nom requis" }]}>
            <Input />
          </Form.Item>
          <Form.Item label="Prix" name="price" rules={[{ required: true, message: "Prix requis" }]}>
            <Input type="number" min={0} />
          </Form.Item>
          <Form.Item label="Quantité" name="quantity" rules={[{ required: true, message: "Quantité requise" }]}>
            <Input type="number" min={0} />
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

export default ProductsPage;
