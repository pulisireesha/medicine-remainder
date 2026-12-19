import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { HeartPulseLogo } from "./Artwork";
import Modal from "./Modal";
import ThemeToggle from "./ThemeToggle";
import { clearSession, getUser } from "../utils/api";

export default function Layout({ children }) {
  const navigate = useNavigate();
  const user = getUser();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const handleConfirmLogout = () => {
    clearSession();
    setShowLogoutModal(false);
    navigate("/login", { replace: true });
  };

  const navItems = [
    {
      to: "/dashboard",
      label: "Dashboard",
      icon: (
        <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 3l9 8h-3v9h-5v-6h-2v6H6v-9H3l9-8z" />
        </svg>
      ),
    },
    {
      to: "/add-medicine",
      label: "Add Medicine",
      icon: (
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M12 8v8M8 12h8" />
        </svg>
      ),
    },
    {
      to: "/medicines",
      label: "My Medicines",
      icon: (
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
          <path d="M8 6h13M8 12h13M8 18h13" />
          <circle cx="4" cy="6" r="1.2" fill="currentColor" />
          <circle cx="4" cy="12" r="1.2" fill="currentColor" />
          <circle cx="4" cy="18" r="1.2" fill="currentColor" />
        </svg>
      ),
    },
  ];

  const userInitial = user?.name ? user.name.charAt(0).toUpperCase() : "U";

  return (
    <div className="app-shell">
      <div
        className={`sidebar-overlay ${sidebarOpen ? "open" : ""}`}
        onClick={() => setSidebarOpen(false)}
      />

      <aside className={`sidebar ${sidebarOpen ? "open" : ""}`}>
        <div className="sidebar-brand">
          <div className="brand-logo-wrap">
            <HeartPulseLogo size={34} variant="light" />
          </div>
          <div className="brand-text">
            <span>Medicine</span>
            <span>Reminder</span>
          </div>
        </div>

        <p className="sidebar-section-label">Menu</p>

        <nav className="sidebar-nav">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
            >
              <span className="nav-item-icon">{item.icon}</span>
              <span>{item.label}</span>
            </NavLink>
          ))}

          <button
            type="button"
            className="nav-item nav-logout"
            onClick={() => {
              setSidebarOpen(false);
              setShowLogoutModal(true);
            }}
          >
            <span className="nav-item-icon">
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                <polyline points="16 17 21 12 16 7" />
                <line x1="21" y1="12" x2="9" y2="12" />
              </svg>
            </span>
            <span>Logout</span>
          </button>
        </nav>

        <div className="sidebar-footer">
          <span className="footer-dot" aria-hidden="true" />
          <p>Stay Healthy, Stay Happy!</p>
        </div>
      </aside>

      <div className="main-area">
        <header className="topbar">
          <button
            type="button"
            className="menu-toggle"
            aria-label="Toggle navigation"
            onClick={() => setSidebarOpen((prev) => !prev)}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>

          <div className="topbar-actions">
            <ThemeToggle />
            <div className="topbar-user">
              <div className="user-avatar" aria-hidden="true">
                {userInitial}
              </div>
              <span className="greeting">
                Hello, <strong>{user?.name || "User"}</strong>
              </span>
            </div>
          </div>
        </header>

        <main className="page-content">{children}</main>
      </div>

      <Modal
        isOpen={showLogoutModal}
        title="Are you sure you want to logout?"
        message="Take care! Be healthy and happy!"
        confirmText="Logout"
        cancelText="Cancel"
        onConfirm={handleConfirmLogout}
        onCancel={() => setShowLogoutModal(false)}
        icon={
          <div className="logout-icon-badge">
            <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16 17 21 12 16 7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>
          </div>
        }
      />
    </div>
  );
}
