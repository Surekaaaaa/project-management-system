import { useState, useEffect } from "react";
import axios from "../api/axios";
import Layout from "../components/Layout";
import BoardView from "../components/BoardView";
import ListView from "../components/ListView";
import AddTaskModal from "../components/AddTaskModal";

export default function CompletedTasks() {
    const [tasks, setTasks] = useState([]);
    const [users, setUsers] = useState([]);
    const [viewMode, setViewMode] = useState("board");
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [taskToEdit, setTaskToEdit] = useState(null);

    const fetchTasks = async () => {
        try {
            const response = await axios.get("/tasks?status=COMPLETED");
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
                <h1 className="page-title">Completed Tasks</h1>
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
                                <span className="column-dot completed"></span>
                                <span>Completed</span>
                            </div>
                        </div>
                        {tasks.map(task => (
                            <div key={task._id} className="task-card" onClick={() => handleEditTask(task)}>
                                <span className={`task-priority ${task.priority?.toLowerCase() || "normal"}`}>
                                    {task.priority || "NORMAL"} PRIORITY
                                </span>
                                <div className="task-title-row">
                                    <span className="task-indicator completed"></span>
                                    <span className="task-title">{task.title}</span>
                                </div>
                                {task.dueDate && (
                                    <div className="task-date">
                                        {new Date(task.dueDate).toLocaleDateString("en-GB")}
                                    </div>
                                )}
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
