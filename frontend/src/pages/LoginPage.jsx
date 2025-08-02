import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from 'react-hot-toast';
import { Button, Form, Input, Card, Typography } from 'antd';
import { MailOutlined, LockOutlined } from '@ant-design/icons';
import useAuth from "../hooks/useAuth";

const { Title } = Typography;

const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const onFinish = async (values) => {
    setLoading(true);
    try {
      await login(values);
      toast.success("Connexion réussie !");
      navigate("/home");
    } catch (error) {
      toast.error("Échec de la connexion. Veuillez vérifier vos identifiants.");
      console.error("Login error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <Card title={<Title level={3} className="text-center m-0">Connexion</Title>} className="w-full max-w-sm rounded-lg shadow-xl">
        <Form
          name="login_form"
          initialValues={{ remember: true }}
          onFinish={onFinish}
          autoComplete="off"
          layout="vertical"
        >
         <Form.Item
    name="username"
    rules={[{ required: true, message: "Veuillez entrer votre nom d'utilisateur !" }]}
>
    <Input prefix={<MailOutlined />} placeholder="Nom d'utilisateur" />
</Form.Item>


          <Form.Item
            name="password"
            rules={[{ required: true, message: "Veuillez entrer votre mot de passe !" }]}
          >
            <Input.Password prefix={<LockOutlined />} placeholder="Mot de passe" />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" className="w-full" loading={loading}>
              Se connecter
            </Button>
          </Form.Item>
          <div className="text-center text-sm">
            Pas encore de compte ? <a href="/register" className="text-blue-500 hover:underline">Inscrivez-vous</a>
          </div>
        </Form>
      </Card>
    </div>
  );
};

export default LoginPage;
