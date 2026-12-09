import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import {
  HeaderRow,
  Title,
  Muted,
  Grid,
  Card,
  StatNumber,
  Button,
  ErrorText,
} from "../styles";

export default function Dashboard() {
  const currentUser = JSON.parse(localStorage.getItem("user") || "null");
  const isAdmin = currentUser?.role === "admin";
  const [data, setData] = useState({
    total: 0,
    pending: 0,
    inProgress: 0,
    completed: 0,
  });
  const [error, setError] = useState("");
  const nav = useNavigate();

  async function loadDashboard() {
    try {
      const response = await API.get("/api/v1/task/getAllTaskStats");
      const stats = response.data.data;
      setData({
        total: stats.totalTasks,
        pending: stats.totalPendingTasks,
        inProgress: stats.totalInProgressTasks,
        completed: stats.totalCompletedTasks,
      });
    } catch (error) {
      console.error("Failed to load dashboard stats:", error);
      setError(error.response?.data?.message || "Unable to load task stats");
    }
  }

  useEffect(() => {
    loadDashboard();
  }, []);

  return (
    <>
      <HeaderRow>
        <div>
          <Title>Dashboard</Title>
          <Muted>Simple task management for your workspace.</Muted>
        </div>
        {isAdmin && (
          <Button onClick={() => nav("/tasks/create")}>+ Create Task</Button>
        )}
      </HeaderRow>
      {error && <ErrorText>{error}</ErrorText>}
      <Grid>
        <Card>
          <Muted>Total Tasks</Muted>
          <StatNumber>{data.total}</StatNumber>
        </Card>
        <Card>
          <Muted>Pending</Muted>
          <StatNumber>{data.pending}</StatNumber>
        </Card>
        <Card>
          <Muted>In Progress</Muted>
          <StatNumber>{data.inProgress}</StatNumber>
        </Card>
        <Card>
          <Muted>Completed</Muted>
          <StatNumber>{data.completed}</StatNumber>
        </Card>
      </Grid>
      <Card>
        <h3>Quick overview</h3>
        <p>Use Tasks to manage work in your workspace.</p>
      </Card>
    </>
  );
}
