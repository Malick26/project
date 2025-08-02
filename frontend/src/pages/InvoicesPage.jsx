import React, { useEffect, useState } from "react";
import { Table, Button, Modal, Form, InputNumber, Select, message, Drawer } from "antd";
import invoiceApi from "../api/invoiceApi";
import clientsApi from "../api/clientsApi";
import productsApi from "../api/productsApi";
import useAuth from "../hooks/useAuth";

const { Option } = Select;

const InvoicesPage = () => {
  const { user } = useAuth();

  const [invoices, setInvoices] = useState([]);
  const [clients, setClients] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  // --- Modals & Drawers ---
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  // --- Formulaires ---
  const [selectedInvoice, setSelectedInvoice] = useState(null);
  const [formInvoice] = Form.useForm();
  const [formItem] = Form.useForm();

  // 🔹 Récupération nom client
  const getClientName = (clientId) => {
    const client = clients.find((c) => c.id === clientId);
    return client ? client.name : `Client #${clientId}`;
  };

  // 🔹 Récupération nom produit
  const getProductName = (productId) => {
    const product = products.find((p) => p.id === productId);
    return product ? product.name : `Produit #${productId}`;
  };

  // Chargement initial
  const fetchData = async () => {
    try {
      setLoading(true);
      const [invRes, cliRes, prodRes] = await Promise.all([
        invoiceApi.getAllInvoices(),
        clientsApi.getAllClients(),
        productsApi.getAllProducts(),
      ]);
      setInvoices(invRes.data);
      setClients(cliRes.data);
      setProducts(prodRes.data);
    } catch (error) {
      message.error("Erreur lors du chargement des données.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Création facture
  const handleCreateInvoice = async (values) => {
    try {
      const res = await invoiceApi.createInvoice({
        ...values,
        created_by: user?.id,
      });
      message.success("Facture créée !");
      setSelectedInvoice(res.data);
      setIsModalOpen(false);
      setIsDrawerOpen(true);
      fetchData();
    } catch (error) {
      message.error("Erreur lors de la création de la facture.");
    }
  };

  // Ajout item
  const handleAddItem = async (values) => {
    try {
      await invoiceApi.addInvoiceItem({
        invoice: selectedInvoice.id,
        ...values,
      });
      message.success("Produit ajouté !");
      const updatedInvoice = await invoiceApi.getInvoiceById(selectedInvoice.id);
      setSelectedInvoice(updatedInvoice.data);
      formItem.resetFields();
      fetchData();
    } catch (error) {
      message.error("Erreur lors de l'ajout du produit.");
    }
  };

  // Colonnes tableau factures
  const columns = [
    { title: "ID", dataIndex: "id", key: "id" },
    { title: "Client", dataIndex: "client", key: "client", render: (clientId) => getClientName(clientId) },
    { title: "Total", dataIndex: "total", key: "total" },
    { title: "Date", dataIndex: "date", key: "date" },
    {
      title: "Actions",
      key: "actions",
      render: (_, record) => (
        <Button
          onClick={async () => {
            const res = await invoiceApi.getInvoiceById(record.id);
            setSelectedInvoice(res.data);
            setIsDrawerOpen(true);
          }}
        >
          Voir
        </Button>
      ),
    },
  ];

  return (
    <div>
      <Button type="primary" onClick={() => setIsModalOpen(true)} style={{ marginBottom: 16 }}>
        Nouvelle Facture
      </Button>

      {/* Table des factures */}
      <Table
        columns={columns}
        dataSource={invoices}
        rowKey="id"
        loading={loading}
      />

      {/* Modal création facture */}
      <Modal
        title="Créer une facture"
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        onOk={() => formInvoice.submit()}
      >
        <Form form={formInvoice} layout="vertical" onFinish={handleCreateInvoice}>
          <Form.Item label="Client" name="client" rules={[{ required: true }]}>
            <Select placeholder="Choisir un client">
              {clients.map((c) => (
                <Option key={c.id} value={c.id}>
                  {c.name}
                </Option>
              ))}
            </Select>
          </Form.Item>
        </Form>
      </Modal>

      {/* Drawer détails facture */}
      <Drawer
        title={`Facture #${selectedInvoice?.id}`}
        open={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        width={520}
      >
        {selectedInvoice && (
          <>
            <p><b>Client :</b> {getClientName(selectedInvoice.client)}</p>
            <p><b>Total :</b> {selectedInvoice.total} FCFA</p>
            <p><b>Date :</b> {new Date(selectedInvoice.date).toLocaleString()}</p>

            <h4>Produits</h4>
            <Table
              dataSource={selectedInvoice.items}
              rowKey="id"
              pagination={false}
              columns={[
                { title: "Produit", dataIndex: "product", render: (id) => getProductName(id) },
                { title: "Quantité", dataIndex: "quantity" },
                { title: "Prix Unitaire", dataIndex: "price" },
                { title: "Total", dataIndex: "total" },
              ]}
              style={{ marginBottom: 16 }}
            />

            <Form
              form={formItem}
              layout="vertical"
              onFinish={handleAddItem}
            >
              <Form.Item label="Produit" name="product" rules={[{ required: true }]}>
                <Select
                  placeholder="Choisir un produit"
                  onChange={(productId) => {
                    const selected = products.find((p) => p.id === productId);
                    if (selected) {
                      formItem.setFieldsValue({ price: parseFloat(selected.price) });
                    }
                  }}
                >
                  {products.map((p) => (
                    <Option key={p.id} value={p.id}>
                      {p.name}
                    </Option>
                  ))}
                </Select>
              </Form.Item>
              <Form.Item label="Quantité" name="quantity" rules={[{ required: true }]}>
                <InputNumber min={1} style={{ width: "100%" }} />
              </Form.Item>
              <Form.Item label="Prix unitaire" name="price" rules={[{ required: true }]}>
                <InputNumber min={1} style={{ width: "100%" }} />
              </Form.Item>
              <Button type="primary" htmlType="submit" block>
                ➕ Ajouter produit
              </Button>
            </Form>
          </>
        )}
      </Drawer>
    </div>
  );
};

export default InvoicesPage;
