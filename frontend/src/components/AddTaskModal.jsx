import { useState, useEffect, useRef } from "react";
import axios from "../api/axios";

export default function AddTaskModal({ isOpen, onClose, onSave, taskToEdit, users }) {
    const [formData, setFormData] = useState({
        title: "",
        assignedTo: "",
        status: "TODO",
        dueDate: "",
        priority: "NORMAL",
        description: ""
    });
    const [files, setFiles] = useState([]);
    const fileInputRef = useRef(null);

    useEffect(() => {
        if (taskToEdit) {
            setFormData({
                title: taskToEdit.title || "",
                assignedTo: taskToEdit.assignedTo?._id || taskToEdit.assignedTo || "",
                status: taskToEdit.status || "TODO",
                dueDate: taskToEdit.dueDate ? new Date(taskToEdit.dueDate).toISOString().split("T")[0] : "",
                priority: taskToEdit.priority || "NORMAL",
                description: taskToEdit.description || ""
            });
        } else {
            setFormData({
                title: "",
                assignedTo: "",
                status: "TODO",
                dueDate: "",
                priority: "NORMAL",
                description: ""
            });
            setFiles([]);
        }
    }, [taskToEdit, isOpen]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleFileChange = (e) => {
        const selectedFiles = Array.from(e.target.files);
        setFiles(prev => [...prev, ...selectedFiles]);
    };

    const removeFile = (index) => {
        setFiles(prev => prev.filter((_, i) => i !== index));
    };

    const handleAddAssets = () => {
        fileInputRef.current?.click();
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const payload = {
                ...formData,
                dueDate: formData.dueDate ? new Date(formData.dueDate) : null,
                assignedTo: formData.assignedTo || null
            };

            if (taskToEdit) {
                await axios.put(`/tasks/${taskToEdit._id}`, payload);
            } else {
                await axios.post("/tasks", payload);
            }

            // If there are files, you would upload them here
            // For now, we'll just log them
            if (files.length > 0) {
                console.log("Files to upload:", files);
            }

            onSave();
            onClose();
        } catch (error) {
            console.error("Error saving task:", error);
            alert("Error saving task. Please try again.");
        }
    };

    if (!isOpen) return null;

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal" onClick={e => e.stopPropagation()}>
                <div className="modal-header">
                    {taskToEdit ? "EDIT TASK" : "ADD TASK"}
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="modal-body">
                        <div className="form-group">
                            <label className="form-label">Task Title</label>
                            <input
                                type="text"
                                name="title"
                                className="form-input"
                                placeholder="Task Title"
                                value={formData.title}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label">Assign Task To</label>
                            <select
                                name="assignedTo"
                                className="form-input form-select"
                                value={formData.assignedTo}
                                onChange={handleChange}
                            >
                                <option value="">Select User</option>
                                {users.map(user => (
                                    <option key={user._id} value={user._id}>
                                        {user.name}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label className="form-label">Task Stage</label>
                                <select
                                    name="status"
                                    className="form-input form-select"
                                    value={formData.status}
                                    onChange={handleChange}
                                >
                                    <option value="TODO">TODO</option>
                                    <option value="IN-PROGRESS">IN-PROGRESS</option>
                                    <option value="COMPLETED">COMPLETED</option>
                                </select>
                            </div>

                            <div className="form-group">
                                <label className="form-label">Task Date</label>
                                <input
                                    type="date"
                                    name="dueDate"
                                    className="form-input"
                                    value={formData.dueDate}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>

                        <div className="form-group">
                            <label className="form-label">Priority Level</label>
                            <select
                                name="priority"
                                className="form-input form-select"
                                value={formData.priority}
                                onChange={handleChange}
                            >
                                <option value="NORMAL">NORMAL</option>
                                <option value="MEDIUM">MEDIUM</option>
                                <option value="HIGH">HIGH</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <input
                                type="file"
                                ref={fileInputRef}
                                onChange={handleFileChange}
                                multiple
                                style={{ display: 'none' }}
                                accept=".pdf,.doc,.docx,.txt,.png,.jpg,.jpeg,.gif"
                            />
                            <button type="button" className="assets-btn" onClick={handleAddAssets}>
                                📎 Add Assets
                            </button>

                            {files.length > 0 && (
                                <div className="file-list">
                                    {files.map((file, index) => (
                                        <div key={index} className="file-item">
                                            <span className="file-name">{file.name}</span>
                                            <button
                                                type="button"
                                                className="file-remove"
                                                onClick={() => removeFile(index)}
                                            >
                                                ✕
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="modal-footer">
                        <button type="button" className="btn btn-secondary" onClick={onClose}>
                            Cancel
                        </button>
                        <button type="submit" className="btn btn-primary">
                            Submit
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
