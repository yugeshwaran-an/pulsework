import React, { useEffect, useState } from "react";
import API from "../services/api";
import {
  Title,
  Muted,
  Card,
  Form,
  Field,
  Input,
  Button,
  Table,
  TableRow,
  DangerButton,
  SecondaryButton,
  ErrorText,
} from "../styles";

export default function Users() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");

  async function load() {

    try {

        const response = await API.get(
            "/api/v1/user/getAllUsers"
        );

        setUsers(response.data.data);

    } catch (error) {

        setError(
            error.response?.data?.message ||
            "Unable to fetch users"
        );

    }

}

  useEffect(() => {
    load();
  }, []);

  function change(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  // TODO: Create a user and refresh the users list.
  async function add(event) {

    event.preventDefault();

    setError("");

    try {

        const response = await API.post(
            "/api/v1/user/createUser",
            {
                name: form.name,
                email: form.email,
                password: form.password
            }
        );

        if (response.data.success) {

            setForm({
                name: "",
                email: "",
                password: ""
            });

            load();

        }

    } catch (error) {

        setError(
            error.response?.data?.message ||
            "Unable to create user"
        );

    }

}
  async function block(id, blocked) {

    if (blocked) {
        setError("Unblocking is not supported by the current backend API.");
        return;
    }

    try {

        await API.post(
            "/api/v1/user/blockUser",
            { id: id }
        );

        load();

    } catch (error) {

        setError(
            error.response?.data?.message ||
            "Unable to block user"
        );

    }

}

 async function del(id) {

    const confirmDelete = window.confirm(
        "Are you sure you want to delete this user?"
    );

    if (!confirmDelete) return;

    try {

        await API.delete(
            "/api/v1/user/deleteUser",
            {
                data: { id: id }
            }
        );

        load();

    } catch (error) {

        setError(
            error.response?.data?.message ||
            "Unable to delete user"
        );

    }

}

  return (
    <>
      <Title>Users</Title>
      <Muted>Create and manage workspace users.</Muted>
      <Card style={{ margin: "20px 0" }}>
        <h3>Add User</h3>
        <Form onSubmit={add}>
          <Field>
            Name
            <Input name="name" value={form.name} onChange={change} required />
          </Field>
          <Field>
            Email
            <Input name="email" type="email" value={form.email} onChange={change} required />
          </Field>
          <Field>
            Temporary Password
            <Input name="password" type="password" value={form.password} onChange={change} required />
          </Field>
          {error && <ErrorText>{error}</ErrorText>}
          <Button>Add User</Button>
        </Form>
      </Card>
      <Table>
        <TableRow style={{ fontWeight: 800 }}>
          <div>Name</div><div>Email</div><div>Role</div><div>Status</div><div>Actions</div>
        </TableRow>
        {users.map((user) => (
          <TableRow key={user._id}>
            <div>{user.name}</div>
            <div>{user.email}</div>
            <div>{user.role}</div>
            <div>{user.status ? "Active" : "Blocked"}</div>
            <div>
              {user.role !== "admin" && (
                <>
                  <SecondaryButton onClick={() => block(user._id, !user.blocked)}>
                    {user.status ? "Block" : "Blocked"}
                  </SecondaryButton>{" "}
                  <DangerButton onClick={() => del(user._id)}>Delete</DangerButton>
                </>
              )}
            </div>
          </TableRow>
        ))}
      </Table>
    </>
  );
}
