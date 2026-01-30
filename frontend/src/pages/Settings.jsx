import { useState, useEffect } from "react";
import Layout from "../components/Layout";

export default function Settings() {
    const [user, setUser] = useState(null);

    useEffect(() => {
        const userData = JSON.parse(localStorage.getItem("user") || "{}");
        setUser(userData);
    }, []);

    return (
        <Layout>
            <div className="page-header">
                <h1 className="page-title">Settings</h1>
            </div>

            <div className="settings-container">
                <div className="settings-card">
                    <h2 className="settings-section-title">Profile Information</h2>

                    <div className="profile-info">
                        <div className="profile-avatar">
                            {user?.name?.charAt(0)?.toUpperCase() || "U"}
                        </div>
                        <div className="profile-details">
                            <div className="profile-field">
                                <label>Name</label>
                                <p>{user?.name || "N/A"}</p>
                            </div>
                            <div className="profile-field">
                                <label>Email</label>
                                <p>{user?.email || "N/A"}</p>
                            </div>
                            <div className="profile-field">
                                <label>Role</label>
                                <p className="role-badge">{user?.role?.toUpperCase() || "N/A"}</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="settings-card">
                    <h2 className="settings-section-title">Application Settings</h2>

                    <div className="settings-option">
                        <div className="settings-option-info">
                            <h3>Dark Mode</h3>
                            <p>Enable dark theme across the application</p>
                        </div>
                        <div className="toggle-switch active">
                            <div className="toggle-slider"></div>
                        </div>
                    </div>

                    <div className="settings-option">
                        <div className="settings-option-info">
                            <h3>Email Notifications</h3>
                            <p>Receive email notifications for task updates</p>
                        </div>
                        <div className="toggle-switch">
                            <div className="toggle-slider"></div>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
}
