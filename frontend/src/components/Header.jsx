import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useSearch } from "../context/SearchContext";

export default function Header() {
    const { searchQuery, setSearchQuery } = useSearch();
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/");
    };

    const [showNotifications, setShowNotifications] = useState(false);
    const [notifications, setNotifications] = useState([
        { id: 1, text: "New task assigned: Homepage Redesign", time: "2 mins ago", unread: true },
        { id: 2, text: "Meeting with team at 10:00 AM", time: "1 hour ago", unread: false },
        { id: 3, text: "Project 'Alpha' status updated", time: "3 hours ago", unread: false },
        { id: 4, text: "Weekly report is due tomorrow", time: "5 hours ago", unread: false }
    ]);

    const [showWelcomeToast, setShowWelcomeToast] = useState(false);

    useEffect(() => {
        const justLoggedIn = localStorage.getItem("justLoggedIn");
        if (justLoggedIn) {
            setShowWelcomeToast(true);

            // Clear the flag so it doesn't show on reload
            localStorage.removeItem("justLoggedIn");

            // Auto-hide after 4 seconds
            setTimeout(() => setShowWelcomeToast(false), 4000);
        }
    }, []);

    const toggleNotifications = (e) => {
        e.stopPropagation();
        setShowNotifications(!showNotifications);
    };

    // Close notifications when clicking outside
    useEffect(() => {
        const handleClickOutside = () => setShowNotifications(false);
        document.addEventListener('click', handleClickOutside);
        return () => document.removeEventListener('click', handleClickOutside);
    }, []);

    return (
        <header className="header">
            <div className="search-box">
                <span className="search-icon">🔍</span>
                <input
                    type="text"
                    placeholder="Search tasks..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
                {searchQuery && (
                    <button
                        className="search-clear"
                        onClick={() => setSearchQuery("")}
                        aria-label="Clear search"
                    >
                        ✕
                    </button>
                )}
            </div>

            <div className="header-actions">
                <div className="notification-wrapper">
                    <div className="notification-bell" onClick={toggleNotifications}>
                        🔔
                        <span className="notification-badge">3</span>
                    </div>

                    <div className={`notification-dropdown ${showNotifications ? 'show' : ''}`} onClick={e => e.stopPropagation()}>
                        <div className="notification-header">
                            <h3>Notifications</h3>
                            <span className="mark-read">Mark all as read</span>
                        </div>
                        <div className="notification-list">
                            {notifications.map(notif => (
                                <div key={notif.id} className={`notification-item ${notif.unread ? 'unread' : ''}`}>
                                    <div className="notification-icon">📝</div>
                                    <div className="notification-content">
                                        <p>{notif.text}</p>
                                        <span>{notif.time}</span>
                                    </div>
                                    {notif.unread && <span className="notification-dot"></span>}
                                </div>
                            ))}
                        </div>
                        <div className="notification-footer">
                            View All Notifications
                        </div>
                    </div>
                </div>

                <div className="logout-btn" onClick={handleLogout} title="Click to logout">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                        <polyline points="16 17 21 12 16 7"></polyline>
                        <line x1="21" y1="12" x2="9" y2="12"></line>
                    </svg>
                </div>
            </div>
            {showWelcomeToast && (
                <div className="toast-notification">
                    <div className="toast-icon">👋</div>
                    <div className="toast-content">
                        <h4>Welcome Back!</h4>
                        <p>Login successful. Ready to manage tasks?</p>
                    </div>
                    <button className="toast-close" onClick={() => setShowWelcomeToast(false)}>×</button>
                </div>
            )}
        </header>
    );
}
