import Sidebar from "./Sidebar";
import Header from "./Header";
import "../styles/dashboard.css";

export default function Layout({ children }) {
    return (
        <div className="dashboard-wrapper">
            <Sidebar />
            <main className="main-content">
                <Header />
                <div className="page-container">
                    {children}
                </div>
            </main>
        </div>
    );
}
