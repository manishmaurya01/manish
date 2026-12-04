import React from "react";
import { NavLink } from "react-router-dom";
import "../Css/Layout.css";

function Sidebar() {
  const menuItems = [
    { name: "Dashboard", path: "/dashboard", icon: "▦" },
    { name: "Transactions", path: "/transactions", icon: "↔" },
    { name: "My Cards", path: "/cards", icon: "▤" },
    { name: "Analytics", path: "/analytics", icon: "▥" },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <h2>
          Nixa<span>Fin</span>
        </h2>
        <p>FINANCE OPERATIONS</p>
      </div>

      <div className="sidebar-menu">
        <p className="sidebar-label">MENU</p>

        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `sidebar-link ${isActive ? "active" : ""}`
            }
          >
            <span className="sidebar-icon">{item.icon}</span>
            <span>{item.name}</span>
          </NavLink>
        ))}
      </div>

      <div className="sidebar-bottom">
        <p className="sidebar-label">PREFERENCES</p>

        <NavLink to="/settings" className="sidebar-link">
          <span className="sidebar-icon">⚙</span>
          <span>Settings</span>
        </NavLink>

        <NavLink to="/help" className="sidebar-link">
          <span className="sidebar-icon">?</span>
          <span>Help & Support</span>
        </NavLink>
      </div>

      <div className="sidebar-footer">
        <div className="sidebar-avatar">M</div>
        <div>
          <strong>Manish Maurya</strong>
          <small>Personal Account</small>
        </div>
      </div>
    </aside>
  );
}

export default React.memo(Sidebar);
