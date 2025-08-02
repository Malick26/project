import React, { useEffect, useState } from "react";
import { Typography, Card, Row, Col, Statistic, message } from "antd";
import {
  DashboardOutlined,
  DollarOutlined,
  TagsOutlined,
  FileTextOutlined,
} from "@ant-design/icons";
import AppLayout from "../components/Layout";
import useAuth from "../hooks/useAuth";

import clientsApi from "../api/clientsApi";
import productsApi from "../api/productsApi";
import invoiceApi from "../api/invoiceApi";

const { Title } = Typography;

const HomePage = () => {
  const { user } = useAuth();
  const firstName = user?.first_name || user?.email.split("@")[0];

  const [clientsCount, setClientsCount] = useState(0);
  const [productsCount, setProductsCount] = useState(0);
  const [invoicesCount, setInvoicesCount] = useState(0);
  const [totalRevenue, setTotalRevenue] = useState(0);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [clientsRes, productsRes, invoicesRes] = await Promise.all([
          clientsApi.getAllClients(),
          productsApi.getAllProducts(),
          invoiceApi.getAllInvoices(),
        ]);

        setClientsCount(clientsRes.data.length);
        setProductsCount(productsRes.data.length);
        setInvoicesCount(invoicesRes.data.length);

        // Calculer le total des factures
        const total = invoicesRes.data.reduce(
          (acc, invoice) => acc + parseFloat(invoice.total || 0),
          0
        );
        setTotalRevenue(total);
      } catch (error) {
        message.error("Erreur lors du chargement des statistiques.");
      }
    };

    fetchStats();
  }, []);

  return (
    <AppLayout>
      <Title level={2}>Tableau de bord</Title>
      <p>Bienvenue sur votre tableau de bord, {firstName}.</p>

      <Row gutter={[16, 16]} className="mt-4">
        {/* Clients actifs */}
        <Col xs={24} sm={12} lg={6}>
          <Card bordered={false} className="shadow-md rounded-lg">
            <Statistic
              title="Clients actifs"
              value={clientsCount}
              prefix={<TagsOutlined />}
              valueStyle={{ color: "#eb2f96" }}
            />
          </Card>
        </Col>

        {/* Produits en stock */}
        <Col xs={24} sm={12} lg={6}>
          <Card bordered={false} className="shadow-md rounded-lg">
            <Statistic
              title="Produits en stock"
              value={productsCount}
              prefix={<DashboardOutlined />}
              valueStyle={{ color: "#096dd9" }}
            />
          </Card>
        </Col>

        {/* Factures émises */}
        <Col xs={24} sm={12} lg={6}>
          <Card bordered={false} className="shadow-md rounded-lg">
            <Statistic
              title="Factures émises"
              value={invoicesCount}
              prefix={<FileTextOutlined />}
              valueStyle={{ color: "#fa8c16" }}
            />
          </Card>
        </Col>

        {/* Chiffre d'affaires */}
        <Col xs={24} sm={12} lg={6}>
          <Card bordered={false} className="shadow-md rounded-lg">
            <Statistic
              title="Chiffre d'affaires (FCFA)"
              value={totalRevenue}
              precision={0}
              prefix={<DollarOutlined />}
              valueStyle={{ color: "#3f8600" }}
            />
          </Card>
        </Col>
      </Row>
    </AppLayout>
  );
};

export default HomePage;
