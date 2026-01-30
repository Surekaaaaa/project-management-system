import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Tasks from "./pages/Tasks";
import CompletedTasks from "./pages/CompletedTasks";
import InProgressTasks from "./pages/InProgressTasks";
import TodoTasks from "./pages/TodoTasks";
import TeamMembers from "./pages/TeamMembers";
import Trash from "./pages/Trash";
import UserDashboard from "./pages/UserDashboard";
import Settings from "./pages/Settings";

const isAuthenticated = () => {
  return localStorage.getItem("token");
};

const isAdmin = () => {
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  return user.role === "admin";
};

// Protected Route wrapper
const ProtectedRoute = ({ children, adminOnly = false }) => {
  if (!isAuthenticated()) {
    return <Navigate to="/" />;
  }

  if (adminOnly && !isAdmin()) {
    return <Navigate to="/user" />;
  }

  return children;
};

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />

      {/* ADMIN ROUTES */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute adminOnly>
            <Navigate to="/admin/dashboard" />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/dashboard"
        element={
          <ProtectedRoute adminOnly>
            <Dashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/tasks"
        element={
          <ProtectedRoute adminOnly>
            <Tasks />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/completed"
        element={
          <ProtectedRoute adminOnly>
            <CompletedTasks />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/in-progress"
        element={
          <ProtectedRoute adminOnly>
            <InProgressTasks />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/todo"
        element={
          <ProtectedRoute adminOnly>
            <TodoTasks />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/team"
        element={
          <ProtectedRoute adminOnly>
            <TeamMembers />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/trash"
        element={
          <ProtectedRoute adminOnly>
            <Trash />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/settings"
        element={
          <ProtectedRoute adminOnly>
            <Settings />
          </ProtectedRoute>
        }
      />

      {/* USER ROUTE */}
      <Route
        path="/user"
        element={
          <ProtectedRoute>
            <UserDashboard />
          </ProtectedRoute>
        }
      />

      {/* Catch all - redirect to login */}
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}
