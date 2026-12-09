import React, { useEffect, useState } from "react";
import API from "../services/api";
import { Title, Muted, Grid, Card, StatNumber, ErrorText } from "../styles";

export default function Analytics() {
  const [data, setData] = useState({
    total: 0,
    pending: 0,
    inProgress: 0,
    completed: 0,
  });
  const [error, setError] = useState("");

  async function loadAnalytics() {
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
      console.error("Failed to load analytics:", error);
      setError(error.response?.data?.message || "Unable to load task stats");
    }
  }

  useEffect(() => {
    loadAnalytics();
  }, []);

  return (
    <>
      <Title>Analytics</Title>
      <Muted>Simple overview of task progress.</Muted>
      {error && <ErrorText>{error}</ErrorText>}
      <Grid style={{ marginTop: 20 }}>
        <Card>
          <Muted>Total</Muted>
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
    </>
  );
}
