import { useState, useEffect } from "react";
import axios from "../api/axios";
import Layout from "../components/Layout";
import BoardView from "../components/BoardView";
import ListView from "../components/ListView";
import AddTaskModal from "../components/AddTaskModal";
import { useSearch } from "../context/SearchContext";

export default function Tasks() {
    const [tasks, setTasks] = useState([]);
    const [users, setUsers] = useState([]);
    const [viewMode, setViewMode] = useState("board");
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [taskToEdit, setTaskToEdit] = useState(null);
    const [defaultStatus, setDefaultStatus] = useState("TODO");
    const { searchQuery } = useSearch();

    const fetchTasks = async () => {
        try {
            const response = await axios.get("/tasks");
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

    // Filter tasks based on search query
    const filteredTasks = tasks.filter(task => {
        if (!searchQuery) return true;
        const query = searchQuery.toLowerCase();
        return (
            task.title?.toLowerCase().includes(query) ||
            task.description?.toLowerCase().includes(query)
        );
    });

    const handleCreateTask = (status = "TODO") => {
        setDefaultStatus(status);
        setTaskToEdit(null);
        setIsModalOpen(true);
    };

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

    const handleStatusChange = async (taskId, newStatus) => {
        try {
            await axios.put(`/tasks/${taskId}`, { status: newStatus });
            fetchTasks();
        } catch (error) {
            console.error("Error updating task status:", error);
        }
    };

    const handleModalSave = () => {
        fetchTasks();
    };

    return (
        <Layout>
            <div className="page-header">
                <h1 className="page-title">Tasks</h1>
                <button className="btn-create" onClick={() => handleCreateTask()}>
                    + Create Task
                </button>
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
                <BoardView
                    tasks={filteredTasks}
                    onTaskClick={handleEditTask}
                    onAddTask={handleCreateTask}
                    onStatusChange={handleStatusChange}
                />
            ) : (
                <ListView
                    tasks={filteredTasks}
                    onTaskClick={handleEditTask}
                    onDeleteTask={handleDeleteTask}
                />
            )}

            <AddTaskModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSave={handleModalSave}
                taskToEdit={taskToEdit}
                users={users}
                defaultStatus={defaultStatus}
            />
        </Layout>
    );
}
