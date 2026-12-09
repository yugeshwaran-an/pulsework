import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import {
  HeaderRow,
  Title,
  Muted,
  Button,
  TaskGrid,
  Card,
  Badge,
  Row,
  SecondaryButton,
  Empty,
  ErrorText,
} from "../styles";

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [role, setRole] = useState("member");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const nav = useNavigate();

  async function load() {
    setError("");
    setLoading(true);
    try {
      const currentUser = JSON.parse(localStorage.getItem("user") || "null");
      setRole(currentUser?.role === "admin" ? "admin" : "member");
      const response = await API.get("/api/v1/task/getAllTasks");
      setTasks(response.data.data);
    } catch (error) {
      console.error("Failed to load tasks:", error);
      setError(error.response?.data?.message || "Unable to load tasks");
    } finally {
      setLoading(false);
    }
  }

  async function remove(id) {
    if (!window.confirm("Are you sure you want to delete this task?")) return;

    setError("");
    try {
      await API.delete("/api/v1/task/deleteTask", { data: { id } });
      setTasks((currentTasks) =>
        currentTasks.filter((task) => task._id !== id),
      );
    } catch (error) {
      console.error("Failed to delete task:", error);
      setError(error.response?.data?.message || "Unable to delete task");
    }
  }

  useEffect(() => {
    load();
  }, []);

  return (
    <>
      <HeaderRow>
        <div>
          <Title>{role === "admin" ? "All Tasks" : "My Tasks"}</Title>
          <Muted>View and manage task progress.</Muted>
        </div>
        {role === "admin" && (
          <Button onClick={() => nav("/tasks/create")}>+ Create Task</Button>
        )}
      </HeaderRow>
      {error && <ErrorText>{error}</ErrorText>}
      {loading ? (
        <Empty>Loading tasks...</Empty>
      ) : tasks.length === 0 ? (
        <Empty>No tasks found.</Empty>
      ) : (
        <TaskGrid>
          {tasks.map((task) => (
            <Card key={task._id}>
              <Row>
                <Badge $type={task.priority}>
                  {task.priority?.toUpperCase()}
                </Badge>
                <Badge>
                  {task.status?.replace(/[-_]/g, " ").toUpperCase()}
                </Badge>
              </Row>
              <h3>{task.title}</h3>
              <p>{task.description}</p>
              <Muted>Assigned to: {task.assignedTo?.name || "—"}</Muted>
              {role === "admin" ? (
                <Row style={{ marginTop: 14 }}>
                  <SecondaryButton onClick={() => remove(task._id)}>
                    Delete
                  </SecondaryButton>
                </Row>
              ) : (
                <Muted>Assigned to: {task.assignedTo?.name || "you"}</Muted>
              )}
            </Card>
          ))}
        </TaskGrid>
      )}
    </>
  );
}
