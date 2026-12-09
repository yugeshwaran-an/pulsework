import React, { useState } from "react";
import styled from "styled-components";
import { Eye, EyeOff } from "lucide-react";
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

const PasswordInputWrap = styled.div`
  position: relative;
`;

const PasswordInput = styled(Input)`
  width: 100%;
  box-sizing: border-box;
  padding-right: 42px;
`;

const PasswordVisibilityButton = styled.button`
  position: absolute;
  top: 50%;
  right: 10px;
  display: grid;
  place-items: center;
  padding: 4px;
  border: 0;
  background: transparent;
  color: #777;
  cursor: pointer;
  transform: translateY(-50%);

  &:focus-visible {
    outline: 2px solid #f4c400;
    outline-offset: 2px;
    border-radius: 4px;
  }
`;

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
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
          <Field as="div">
            <label htmlFor="login-password">Password</label>
            <PasswordInputWrap>
              <PasswordInput
                id="login-password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              />
              <PasswordVisibilityButton
                type="button"
                aria-label={showPassword ? "Hide password" : "Show password"}
                aria-pressed={showPassword}
                onClick={() => setShowPassword((visible) => !visible)}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </PasswordVisibilityButton>
            </PasswordInputWrap>
          </Field>
          {error && <ErrorText>{error}</ErrorText>}
          <Button>Login</Button>
        </Form>
      </LoginCard>
    </LoginPage>
  );
}
