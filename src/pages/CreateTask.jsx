import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import {
  Title,
  Muted,
  Card,
  Form,
  Field,
  Input,
  Textarea,
  Select,
  Button,
  ErrorText,
} from "../styles";

export default function CreateTask() {
  const nav = useNavigate();
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({
    title: "",
    description: "",
    priority: "medium",
    assignedTo: "",
  });
  const [error, setError] = useState("");
  const [loadingUsers, setLoadingUsers] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  async function loadUsers() {
    setError("");
    setLoadingUsers(true);
    try {
      const response = await API.get("/api/v1/user/getAllUsers");
      setUsers(response.data.data.filter((user) => user.status !== false));
    } catch (error) {
      setError(
        error.response?.data?.message || "Unable to load users for assignment",
      );
    } finally {
      setLoadingUsers(false);
    }
  }

  useEffect(() => {
    loadUsers();
  }, []);

  function change(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function submit(event) {
    event.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      await API.post("/api/v1/task/createTask", {
        taskName: form.title,
        taskDescription: form.description,
        priority: form.priority,
        assignTo: form.assignedTo,
      });
      nav("/tasks");
    } catch (error) {
      setError(
        error.response?.data?.message || "Unable to create and assign task",
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <Title>Create Task</Title>
      <Muted>Assign a task to a user.</Muted>
      <Card style={{ marginTop: 20 }}>
        <Form onSubmit={submit}>
          <Field>
            Title
            <Input name="title" value={form.title} onChange={change} required />
          </Field>
          <Field>
            Description
            <Textarea
              name="description"
              value={form.description}
              onChange={change}
              required
            />
          </Field>
          <Field>
            Priority
            <Select name="priority" value={form.priority} onChange={change}>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </Select>
          </Field>
          <Field>
            Assign to
            <Select
              name="assignedTo"
              value={form.assignedTo}
              onChange={change}
              required
              disabled={loadingUsers || users.length === 0}
            >
              <option value="">
                {loadingUsers
                  ? "Loading users..."
                  : users.length === 0
                    ? "No active users available"
                    : "Select user"}
              </option>
              {users.map((user) => (
                <option key={user._id} value={user._id}>
                  {user.name} ({user.email})
                </option>
              ))}
            </Select>
          </Field>
          {error && <ErrorText>{error}</ErrorText>}
          <Button type="submit" disabled={loadingUsers || submitting}>
            {submitting ? "Creating..." : "Create & Assign Task"}
          </Button>
        </Form>
      </Card>
    </>
  );
}
