import React, { useState } from "react";
import API from "../services/api";
import {
  LoginPage,
  LoginCard,
  Brand,
  Form,
  Field,
  Input,
  Button,
  ErrorText,
  Muted,
} from "../styles";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function submit(event) {
    event.preventDefault();
    setError("");

    try {
      const response = await API.post("/api/v1/auth/login", {
        email,
        password,
      });

      const token = response.data?.data?.token;

      if (!token) {
        setError("Login successful but token was not received");
        return;
      }

      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(response.data.data.user));
      window.location.href = "/dashboard";
    } catch (error) {
      const message =
        error.response?.data?.message ||
        (error.request
          ? "Cannot reach the API. Start the backend or set VITE_API_URL to its address."
          : error.message) ||
        "Login failed";
      setError(message);
    }
  }
  return (
    <LoginPage>
      <LoginCard>
        <Brand>
          Pulse<span>Works</span>
        </Brand>
        <h2>Welcome back</h2>
        <Muted>Sign in to manage your workspace.</Muted>
        <Form onSubmit={submit}>
          <Field>
            Email
            <Input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </Field>
          <Field>
            Password
            <Input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </Field>
          {error && <ErrorText>{error}</ErrorText>}
          <Button>Login</Button>
        </Form>
      </LoginCard>
    </LoginPage>
  );
}
