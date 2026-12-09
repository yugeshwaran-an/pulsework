import React from "react";
import { Routes, Route, Navigate, useNavigate, useLocation } from "react-router-dom";
import {
  GlobalStyle,
  Shell,
  Topbar,
  Brand,
  Layout,
  Sidebar,
  Nav,
  NavItem,
  Main,
} from "./styles";
import {
  LayoutDashboard,
  ListTodo,
  Users as UsersIcon,
  BarChart3,
  Settings as SettingsIcon,
} from "lucide-react";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Tasks from "./pages/Tasks";
import CreateTask from "./pages/CreateTask";
import Users from "./pages/Users";
import Analytics from "./pages/Analytics";
import SettingsPage from "./pages/Settings";

function getStoredUser() {
  const storedUser = localStorage.getItem("user");
  if (!storedUser) return null;

  try {
    const user = JSON.parse(storedUser);
    return user && typeof user === "object" ? user : null;
  } catch {
    return null;
  }
}

function LayoutShell({ children, user }) {
  const nav = useNavigate();
  const location = useLocation();
  const links = [
    ["/dashboard", "Dashboard", LayoutDashboard],
    ["/tasks", "Tasks", ListTodo],
    ...(user.role === "admin"
      ? [
          ["/users", "Users", UsersIcon],
          ["/analytics", "Analytics", BarChart3],
        ]
      : []),
    ["/settings", "Settings", SettingsIcon],
  ];

 function logout() {

    localStorage.removeItem("token");

    localStorage.removeItem("user");

    window.location.href = "/login";

}

  return (
    <Shell>
      <Topbar>
        <Brand>
          Pulse<span>Works</span>
        </Brand>
        <div>
          {user.role === "admin" ? "Admin Workspace" : "Student Workspace"}
          <button onClick={logout} style={{ marginLeft: 12 }}>
            Logout
          </button>
        </div>
      </Topbar>
      <Layout>
        <Sidebar>
          <Nav>
            {links.map(([path, label, Icon]) => (
              <NavItem
                key={path}
                className={location.pathname === path ? "active" : ""}
                onClick={() => nav(path)}
              >
                <Icon size={18} />
                <span className="label">{label}</span>
              </NavItem>
            ))}
          </Nav>
        </Sidebar>
        <Main>{children}</Main>
      </Layout>
    </Shell>
  );
}

function WorkspacePage({ children, adminOnly = false }) {
  const user = getStoredUser();

  if (!localStorage.getItem("token") || !user) {
    return <Navigate to="/login" replace />;
  }
  if (adminOnly && user.role !== "admin") {
    return <Navigate to="/dashboard" replace />;
  }

  return <LayoutShell user={user}>{children}</LayoutShell>;
}

export default function App() {
  return (
    <>
      <GlobalStyle />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<WorkspacePage><Dashboard /></WorkspacePage>} />
        <Route path="/tasks" element={<WorkspacePage><Tasks /></WorkspacePage>} />
        <Route path="/tasks/create" element={<WorkspacePage adminOnly><CreateTask /></WorkspacePage>} />
        <Route path="/users" element={<WorkspacePage adminOnly><Users /></WorkspacePage>} />
        <Route path="/analytics" element={<WorkspacePage adminOnly><Analytics /></WorkspacePage>} />
        <Route path="/settings" element={<WorkspacePage><SettingsPage /></WorkspacePage>} />
      </Routes>
    </>
  );
}
