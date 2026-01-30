import { useState, useEffect } from "react";
import axios from "../api/axios";
import Layout from "../components/Layout";

export default function Trash() {
    const [tasks, setTasks] = useState([]);
    const [users, setUsers] = useState([]);
    const [activeTab, setActiveTab] = useState("tasks");

    const fetchTrashedTasks = async () => {
        try {
            const response = await axios.get("/tasks/trash");
            setTasks(response.data);
        } catch (error) {
            console.error("Error fetching trashed tasks:", error);
        }
    };

    const fetchTrashedUsers = async () => {
        try {
            const response = await axios.get("/admin/users/trash");
            setUsers(response.data);
        } catch (error) {
            console.error("Error fetching trashed users:", error);
        }
    };

    useEffect(() => {
        fetchTrashedTasks();
        fetchTrashedUsers();
    }, []);

    const handleRestoreTask = async (taskId) => {
        try {
            await axios.put(`/tasks/${taskId}/restore`);
            fetchTrashedTasks();
        } catch (error) {
            console.error("Error restoring task:", error);
        }
    };

    const handlePermanentDeleteTask = async (taskId) => {
        if (window.confirm("Are you sure you want to permanently delete this task? This action cannot be undone.")) {
            try {
                await axios.delete(`/tasks/${taskId}/permanent`);
                fetchTrashedTasks();
            } catch (error) {
                console.error("Error deleting task:", error);
            }
        }
    };

    const handleRestoreUser = async (userId) => {
        try {
            await axios.put(`/admin/users/${userId}/restore`);
            fetchTrashedUsers();
        } catch (error) {
            console.error("Error restoring user:", error);
        }
    };

    const handlePermanentDeleteUser = async (userId) => {
        if (window.confirm("Are you sure you want to permanently delete this user? This action cannot be undone.")) {
            try {
                await axios.delete(`/admin/users/${userId}/permanent`);
                fetchTrashedUsers();
            } catch (error) {
                console.error("Error deleting user:", error);
            }
        }
    };

    const formatDate = (date) => {
        if (!date) return "-";
        return new Date(date).toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });
    };

    return (
        <Layout>
            <div className="page-header">
                <h1 className="page-title">Trash</h1>
            </div>

            <div className="trash-tabs">
                <button
                    className={`tab-btn ${activeTab === "tasks" ? "active" : ""}`}
                    onClick={() => setActiveTab("tasks")}
                >
                    🗒️ Tasks ({tasks.length})
                </button>
                <button
                    className={`tab-btn ${activeTab === "users" ? "active" : ""}`}
                    onClick={() => setActiveTab("users")}
                >
                    👤 Users ({users.length})
                </button>
            </div>

            {activeTab === "tasks" && (
                <div className="team-table">
                    <table>
                        <thead>
                            <tr>
                                <th>Title</th>
                                <th>Priority</th>
                                <th>Status</th>
                                <th>Deleted At</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {tasks.length === 0 ? (
                                <tr>
                                    <td colSpan="5" style={{ textAlign: "center", padding: "40px", color: "#6b7280" }}>
                                        No deleted tasks
                                    </td>
                                </tr>
                            ) : (
                                tasks.map(task => (
                                    <tr key={task._id}>
                                        <td>{task.title}</td>
                                        <td>
                                            <span className={`task-priority ${task.priority?.toLowerCase() || "normal"}`}>
                                                {task.priority || "NORMAL"}
                                            </span>
                                        </td>
                                        <td>{task.status}</td>
                                        <td>{formatDate(task.updatedAt)}</td>
                                        <td>
                                            <span className="action-link" onClick={() => handleRestoreTask(task._id)}>Restore</span>
                                            <span className="action-link delete" onClick={() => handlePermanentDeleteTask(task._id)}>Delete Forever</span>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            )}

            {activeTab === "users" && (
                <div className="team-table">
                    <table>
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Role</th>
                                <th>Deleted At</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.length === 0 ? (
                                <tr>
                                    <td colSpan="5" style={{ textAlign: "center", padding: "40px", color: "#6b7280" }}>
                                        No deleted users
                                    </td>
                                </tr>
                            ) : (
                                users.map(user => (
                                    <tr key={user._id}>
                                        <td>{user.name}</td>
                                        <td>{user.email}</td>
                                        <td>{user.role === "admin" ? "Administrator" : "User"}</td>
                                        <td>{formatDate(user.deletedAt)}</td>
                                        <td>
                                            <span className="action-link" onClick={() => handleRestoreUser(user._id)}>Restore</span>
                                            <span className="action-link delete" onClick={() => handlePermanentDeleteUser(user._id)}>Delete Forever</span>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            )}
        </Layout>
    );
}
