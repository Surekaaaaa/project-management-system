import { useState, useEffect } from "react";
import axios from "../api/axios";

export default function AddUserModal({ isOpen, onClose, onSave, userToEdit }) {
    const [formData, setFormData] = useState({
        name: "",
        title: "",
        email: "",
        role: "user",
        password: ""
    });

    useEffect(() => {
        if (userToEdit) {
            setFormData({
                name: userToEdit.name || "",
                title: userToEdit.title || "",
                email: userToEdit.email || "",
                role: userToEdit.role || "user",
                password: ""
            });
        } else {
            setFormData({
                name: "",
                title: "",
                email: "",
                role: "user",
                password: ""
            });
        }
    }, [userToEdit, isOpen]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            if (userToEdit) {
                // Update existing user (don't send password if empty)
                const updateData = { ...formData };
                if (!updateData.password) {
                    delete updateData.password;
                }
                await axios.put(`/admin/users/${userToEdit._id}`, updateData);
            } else {
                // Create new user
                if (!formData.password) {
                    alert("Password is required for new users");
                    return;
                }
                await axios.post("/admin/create-user", formData);
            }

            onSave();
            onClose();
        } catch (error) {
            console.error("Error saving user:", error);
            alert(error.response?.data?.message || "Error saving user. Please try again.");
        }
    };

    if (!isOpen) return null;

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal" onClick={e => e.stopPropagation()}>
                <div className="modal-header">
                    {userToEdit ? "EDIT USER" : "ADD NEW USER"}
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="modal-body">
                        <div className="form-group">
                            <label className="form-label">Full Name</label>
                            <input
                                type="text"
                                name="name"
                                className="form-input"
                                placeholder="Full Name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label">Title</label>
                            <input
                                type="text"
                                name="title"
                                className="form-input"
                                placeholder="Title"
                                value={formData.title}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label">Email Address</label>
                            <input
                                type="email"
                                name="email"
                                className="form-input"
                                placeholder="Email Address"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label">Role</label>
                            <select
                                name="role"
                                className="form-input form-select"
                                value={formData.role}
                                onChange={handleChange}
                            >
                                <option value="user">User</option>
                                <option value="admin">Administrator</option>
                            </select>
                        </div>

                        {!userToEdit && (
                            <div className="form-group">
                                <label className="form-label">Password</label>
                                <input
                                    type="password"
                                    name="password"
                                    className="form-input"
                                    placeholder="Password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    required={!userToEdit}
                                />
                            </div>
                        )}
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
