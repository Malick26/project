import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import { Button, Form, Input, Card, Typography } from "antd";
import { MailOutlined, LockOutlined, UserOutlined } from "@ant-design/icons";
import authApi from "../api/authApi";

const { Title } = Typography;

const RegisterPage = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const onFinish = async (values) => {
    setLoading(true);
    try {
      await authApi.register(values);
      toast.success("Compte créé avec succès !");
      navigate("/login");
    } catch (error) {
      toast.error("Échec de l'inscription. Vérifiez vos informations.");
      console.error("Register error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <Card
        title={<Title level={3} className="text-center m-0">Inscription</Title>}
        className="w-full max-w-sm rounded-lg shadow-xl"
      >
        <Form
          name="register_form"
          initialValues={{ remember: true }}
          onFinish={onFinish}
          autoComplete="off"
          layout="vertical"
        >
          <Form.Item
            name="username"
            rules={[{ required: true, message: "Veuillez entrer votre nom d'utilisateur !" }]}
          >
            <Input prefix={<UserOutlined />} placeholder="Nom d'utilisateur" />
          </Form.Item>

          <Form.Item
            name="email"
            rules={[
              { required: true, message: "Veuillez entrer votre email !" },
              { type: "email", message: "Veuillez entrer un email valide !" }
            ]}
          >
            <Input prefix={<MailOutlined />} placeholder="Email" />
          </Form.Item>

          <Form.Item
            name="password"
            rules={[{ required: true, message: "Veuillez entrer votre mot de passe !" }]}
          >
            <Input.Password prefix={<LockOutlined />} placeholder="Mot de passe" />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" className="w-full" loading={loading}>
              S'inscrire
            </Button>
          </Form.Item>
          <div className="text-center text-sm">
            Déjà un compte ? <a href="/login" className="text-blue-500 hover:underline">Connectez-vous</a>
          </div>
        </Form>
      </Card>
    </div>
  );
};

export default RegisterPage;
