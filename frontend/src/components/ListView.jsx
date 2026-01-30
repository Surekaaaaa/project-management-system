export default function ListView({ tasks, onTaskClick, onDeleteTask }) {
    const formatDate = (date) => {
        if (!date) return "-";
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

    return (
        <div className="team-table">
            <table>
                <thead>
                    <tr>
                        <th>Title</th>
                        <th>Priority</th>
                        <th>Status</th>
                        <th>Due Date</th>
                        <th>Assigned To</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {tasks.map(task => (
                        <tr key={task._id}>
                            <td>
                                <span style={{ cursor: "pointer" }} onClick={() => onTaskClick(task)}>
                                    {task.title}
                                </span>
                            </td>
                            <td>
                                <span className={`task-priority ${getPriorityClass(task.priority)}`}>
                                    {task.priority || "NORMAL"}
                                </span>
                            </td>
                            <td>{task.status}</td>
                            <td>{formatDate(task.dueDate)}</td>
                            <td>{task.assignedTo?.name || "-"}</td>
                            <td>
                                <span className="action-link" onClick={() => onTaskClick(task)}>Edit</span>
                                <span className="action-link delete" onClick={() => onDeleteTask(task._id)}>Delete</span>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
