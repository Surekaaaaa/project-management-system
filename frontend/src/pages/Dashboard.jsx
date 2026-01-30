import { useState, useEffect } from "react";
import axios from "../api/axios";
import Layout from "../components/Layout";

export default function Dashboard() {
  const [stats, setStats] = useState({
    total: 0,
    todo: 0,
    inProgress: 0,
    completed: 0,
    teamSize: 0
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [tasksRes, usersRes] = await Promise.all([
          axios.get("/tasks"),
          axios.get("/admin/users")
        ]);

        const tasks = tasksRes.data;
        setStats({
          total: tasks.length,
          todo: tasks.filter(t => t.status === "TODO").length,
          inProgress: tasks.filter(t => t.status === "IN-PROGRESS").length,
          completed: tasks.filter(t => t.status === "COMPLETED").length,
          teamSize: usersRes.data.length
        });
      } catch (error) {
        console.error("Error fetching stats:", error);
      }
    };

    fetchStats();
  }, []);

  return (
    <Layout>
      <div className="page-header">
        <h1 className="page-title">Dashboard</h1>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <h3 className="stat-label">Total Tasks</h3>
          <p className="stat-value stat-total">{stats.total}</p>
        </div>

        <div className="stat-card stat-todo">
          <h3 className="stat-label">To Do</h3>
          <p className="stat-value" style={{ color: "#3b82f6" }}>{stats.todo}</p>
        </div>

        <div className="stat-card stat-progress">
          <h3 className="stat-label">In Progress</h3>
          <p className="stat-value" style={{ color: "#f59e0b" }}>{stats.inProgress}</p>
        </div>

        <div className="stat-card stat-completed">
          <h3 className="stat-label">Completed</h3>
          <p className="stat-value" style={{ color: "#10b981" }}>{stats.completed}</p>
        </div>

        <div className="stat-card stat-team">
          <h3 className="stat-label">Team Members</h3>
          <p className="stat-value" style={{ color: "#8b5cf6" }}>{stats.teamSize}</p>
        </div>
      </div>
    </Layout>
  );
}
