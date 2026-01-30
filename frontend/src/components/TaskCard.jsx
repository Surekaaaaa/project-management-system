import { useState } from "react";

export default function TaskCard({ task, onClick }) {
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);

    const formatDate = (date) => {
        if (!date) return "";
        const d = new Date(date);
        return d.toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });
    };

    const getPriorityClass = (priority) => {
        switch (priority?.toUpperCase()) {
            case "HIGH": return "high";
            case "MEDIUM": return "medium";
            default: return "normal";
        }
    };

    const getStatusClass = (status) => {
        switch (status) {
            case "IN-PROGRESS": return "in-progress";
            case "COMPLETED": return "completed";
            default: return "todo";
        }
    };

    const toggleDropdown = (e) => {
        e.stopPropagation();
        setIsDropdownOpen(!isDropdownOpen);
    };

    const handleEdit = (e) => {
        e.stopPropagation();
        onClick && onClick(task);
        setIsDropdownOpen(false);
    };

    const handleDelete = (e) => {
        e.stopPropagation();
        if (window.confirm("Are you sure you want to delete this task?")) {
            // Handle delete
        }
        setIsDropdownOpen(false);
    };

    return (
        <div
            className="task-card"
            onClick={() => onClick && onClick(task)}
        >
            <div className="task-menu" onClick={toggleDropdown}>
                ⋮
            </div>

            <div className={`dropdown-menu ${isDropdownOpen ? 'open' : ''}`}>
                <div className="dropdown-item" onClick={handleEdit}>Edit</div>
                <div className="dropdown-item" onClick={handleDelete}>Delete</div>
            </div>

            <span className={`task-priority ${getPriorityClass(task.priority)}`}>
                {task.priority?.toUpperCase() || "NORMAL"} PRIORITY
            </span>

            <div className="task-title-row">
                <span className={`task-indicator ${getStatusClass(task.status)}`}></span>
                <span className="task-title">{task.title}</span>
            </div>

            {task.dueDate && (
                <div className="task-date">{formatDate(task.dueDate)}</div>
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
    );
}
