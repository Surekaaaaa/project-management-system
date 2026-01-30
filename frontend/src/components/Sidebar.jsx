import { Link, useLocation, useNavigate } from "react-router-dom";

export default function Sidebar() {
    const location = useLocation();
    const navigate = useNavigate();

    const navItems = [
        { path: "/admin/dashboard", label: "Dashboard", icon: "📊" },
        { path: "/admin/tasks", label: "Tasks", icon: "📋" },
        { path: "/admin/completed", label: "Completed", icon: "✅" },
        { path: "/admin/in-progress", label: "In Progress", icon: "🔄" },
        { path: "/admin/todo", label: "To Do", icon: "📝" },
        { path: "/admin/team", label: "Team", icon: "👥" },
        { path: "/admin/trash", label: "Trash", icon: "🗑️" },
    ];

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/");
    };

    return (
        <aside className="sidebar">
            <div className="sidebar-logo">
                <div className="logo-icon">T</div>
                <h2>TaskMe</h2>
            </div>

            <nav className="sidebar-nav">
                {navItems.map((item) => (
                    <Link
                        key={item.path}
                        to={item.path}
                        className={`nav-item ${location.pathname === item.path ? "active" : ""}`}
                    >
                        <span className="icon">{item.icon}</span>
                        <span>{item.label}</span>
                    </Link>
                ))}
            </nav>

            <div className="sidebar-footer">
                <Link to="/admin/settings" className="nav-item">
                    <span className="icon">⚙️</span>
                    <span>Settings</span>
                </Link>
            </div>
        </aside>
    );
}
