import React, { useState } from "react";
import { Layout, Menu, Avatar, Dropdown, Button, Typography, Space } from "antd";
import {
  UserOutlined,
  HomeOutlined,
  TeamOutlined,
  ShoppingOutlined,
  FileTextOutlined,
  LogoutOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
} from "@ant-design/icons";
import { useNavigate, useLocation } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import "antd/dist/reset.css"; // Import des styles Ant Design

const { Header, Sider, Content, Footer } = Layout;
const { Title } = Typography;

const AppLayout = ({ children }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);

  // ✅ Navigation dynamique avec les clés du menu
  const handleMenuClick = ({ key }) => {
    navigate(key);
  };

  // Menu du dropdown utilisateur
  const userMenu = (
    <Menu>
      <Menu.Item key="logout" icon={<LogoutOutlined />} onClick={logout}>
        Déconnexion
      </Menu.Item>
    </Menu>
  );

  return (
    <Layout style={{ minHeight: "100vh" }}>
      {/* Barre latérale (Sidebar) */}
      <Sider
        collapsible
        collapsed={collapsed}
        onCollapse={setCollapsed}
        theme="dark"
      >
        <div className="text-white text-center my-4">
          <Title level={4} style={{ color: "white", margin: 0 }}>
            {!collapsed ? "G-Stock" : "GS"}
          </Title>
        </div>
        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[location.pathname]} // ✅ correspond aux clés ci-dessous
          onClick={handleMenuClick}
          items={[
            {
              key: "/home",
              icon: <HomeOutlined />,
              label: "Accueil",
            },
            {
              key: "/clients",
              icon: <TeamOutlined />,
              label: "Clients",
            },
            {
              key: "/products",
              icon: <ShoppingOutlined />,
              label: "Produits",
            },
            {
              key: "/invoices",
              icon: <FileTextOutlined />,
              label: "Factures",
            },
          ]}
        />
      </Sider>

      {/* Contenu principal et En-tête */}
      <Layout>
        {/* En-tête (Header) */}
        <Header className="bg-blue-600 flex justify-between items-center px-4 shadow-md">
          <Button
            type="text"
            icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            onClick={() => setCollapsed(!collapsed)}
            className="text-white"
          />
          <Dropdown overlay={userMenu} placement="bottomRight">
            <Space className="cursor-pointer text-white">
              <Avatar icon={<UserOutlined />} />
              <span className="font-semibold">{user?.email || "Utilisateur"}</span>
            </Space>
          </Dropdown>
        </Header>

        {/* Contenu de la page */}
        <Content style={{ margin: "16px", padding: "16px", background: "#f0f2f5" }}>
          {children}
        </Content>

        {/* Pied de page */}
        <Footer style={{ textAlign: "center", backgroundColor: "#fff" }}>
          G-Stock ©2024 Created by You
        </Footer>
      </Layout>
    </Layout>
  );
};

export default AppLayout;
