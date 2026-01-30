import { useState, useEffect } from "react";
import axios from "../api/axios";
import Layout from "../components/Layout";
import BoardView from "../components/BoardView";
import ListView from "../components/ListView";
import AddTaskModal from "../components/AddTaskModal";

export default function InProgressTasks() {
    const [tasks, setTasks] = useState([]);
    const [users, setUsers] = useState([]);
    const [viewMode, setViewMode] = useState("board");
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [taskToEdit, setTaskToEdit] = useState(null);

    const fetchTasks = async () => {
        try {
            const response = await axios.get("/tasks?status=IN-PROGRESS");
            setTasks(response.data);
        } catch (error) {
            console.error("Error fetching tasks:", error);
        }
    };

    const fetchUsers = async () => {
        try {
            const response = await axios.get("/admin/users");
            setUsers(response.data);
        } catch (error) {
            console.error("Error fetching users:", error);
        }
    };

    useEffect(() => {
        fetchTasks();
        fetchUsers();
    }, []);

    const handleEditTask = (task) => {
        setTaskToEdit(task);
        setIsModalOpen(true);
    };

    const handleDeleteTask = async (taskId) => {
        if (window.confirm("Are you sure you want to move this task to trash?")) {
            try {
                await axios.delete(`/tasks/${taskId}`);
                fetchTasks();
            } catch (error) {
                console.error("Error deleting task:", error);
            }
        }
    };

    return (
        <Layout>
            <div className="page-header">
                <h1 className="page-title">In Progress Tasks</h1>
            </div>

            <div className="view-toggle">
                <button
                    className={viewMode === "board" ? "active" : ""}
                    onClick={() => setViewMode("board")}
                >
                    📊 Board View
                </button>
                <button
                    className={viewMode === "list" ? "active" : ""}
                    onClick={() => setViewMode("list")}
                >
                    📋 List View
                </button>
            </div>

            {viewMode === "board" ? (
                <div className="kanban-board" style={{ gridTemplateColumns: "1fr" }}>
                    <div className="kanban-column">
                        <div className="column-header">
                            <div className="column-title">
                                <span className="column-dot in-progress"></span>
                                <span>In Progress</span>
                            </div>
                        </div>
                        {tasks.map(task => (
                            <div key={task._id} className="task-card" onClick={() => handleEditTask(task)}>
                                <span className={`task-priority ${task.priority?.toLowerCase() || "normal"}`}>
                                    {task.priority || "NORMAL"} PRIORITY
                                </span>
                                <div className="task-title-row">
                                    <span className="task-indicator in-progress"></span>
                                    <span className="task-title">{task.title}</span>
                                </div>
                                {task.dueDate && (
                                    <div className="task-date">
                                        {new Date(task.dueDate).toLocaleDateString("en-GB")}
                                    </div>
                                )}
                                <div className="task-icons">
                                    <span className="task-icon-item">💬 1</span>
                                    <span className="task-icon-item">📎 0</span>
                                    <span className="task-icon-item">📋 0/0</span>
                                </div>
                                <div className="task-subtask-info">No Sub Task</div>
                                <div className="add-subtask">
                                    <span>+</span>
                                    <span>ADD SUBTASK</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            ) : (
                <ListView
                    tasks={tasks}
                    onTaskClick={handleEditTask}
                    onDeleteTask={handleDeleteTask}
                />
            )}

            <AddTaskModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSave={fetchTasks}
                taskToEdit={taskToEdit}
                users={users}
            />
        </Layout>
    );
}
