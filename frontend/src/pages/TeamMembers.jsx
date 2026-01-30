import { useState, useEffect } from "react";
import axios from "../api/axios";
import Layout from "../components/Layout";
import AddUserModal from "../components/AddUserModal";

export default function TeamMembers() {
    const [users, setUsers] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [userToEdit, setUserToEdit] = useState(null);

    const fetchUsers = async () => {
        try {
            const response = await axios.get("/admin/users");
            setUsers(response.data);
        } catch (error) {
            console.error("Error fetching users:", error);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const handleAddUser = () => {
        setUserToEdit(null);
        setIsModalOpen(true);
    };

    const handleEditUser = (user) => {
        setUserToEdit(user);
        setIsModalOpen(true);
    };

    const handleDeleteUser = async (userId) => {
        if (window.confirm("Are you sure you want to delete this user?")) {
            try {
                await axios.delete(`/admin/users/${userId}`);
                fetchUsers();
            } catch (error) {
                console.error("Error deleting user:", error);
                alert("Error deleting user. Please try again.");
            }
        }
    };

    const handleModalSave = () => {
        fetchUsers();
    };

    const getUserInitials = (name) => {
        return name
            .split(" ")
            .map(n => n[0])
            .join("")
            .toUpperCase()
            .slice(0, 2);
    };

    return (
        <Layout>
            <div className="page-header">
                <h1 className="page-title">Team Members</h1>
                <button className="btn-create" onClick={handleAddUser}>
                    + Add New User
                </button>
            </div>

            <div className="team-table">
                <table>
                    <thead>
                        <tr>
                            <th>Full Name</th>
                            <th>Title</th>
                            <th>Email</th>
                            <th>Role</th>
                            <th>Active</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map(user => (
                            <tr key={user._id}>
                                <td>
                                    <div className="user-info">
                                        <div className="user-avatar-small">
                                            {getUserInitials(user.name)}
                                        </div>
                                        <span>{user.name}</span>
                                    </div>
                                </td>
                                <td>{user.title || "-"}</td>
                                <td>{user.email}</td>
                                <td>{user.role === "admin" ? "Administrator" : "User"}</td>
                                <td>
                                    <span className={`status-badge ${user.isActive !== false ? "active" : "inactive"}`}>
                                        {user.isActive !== false ? "Active" : "Inactive"}
                                    </span>
                                </td>
                                <td>
                                    <span className="action-link" onClick={() => handleEditUser(user)}>Edit</span>
                                    <span className="action-link delete" onClick={() => handleDeleteUser(user._id)}>Delete</span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <AddUserModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSave={handleModalSave}
                userToEdit={userToEdit}
            />
        </Layout>
    );
}
