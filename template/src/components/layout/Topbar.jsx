import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Bell,
  ChevronRight,
  LogOut,
  Menu,
  Moon,
  Search,
  Settings,
  SlidersHorizontal,
  Sun,
  User,
  Palette,
  MessageSquare,
  ShieldCheck,
} from "lucide-react";
import { useTheme } from "../../context/ThemeContext";
import { getBreadcrumbs } from "../../data/navigation";
import { showToast } from "../../utils/toast";
import Dropdown from "../ui/Dropdown";

const notificationsSeed = [
  {
    id: 1,
    title: "New order #NX-4821 received",
    time: "2 minutes ago",
    read: false,
    icon: Bell,
  },
  {
    id: 2,
    title: "Invoice INV-2049 was paid",
    time: "24 minutes ago",
    read: false,
    icon: ShieldCheck,
  },
  {
    id: 3,
    title: "Olivia left a message in #design",
    time: "1 hour ago",
    read: true,
    icon: MessageSquare,
  },
];

export default function Topbar({ onOpenMobile, onOpenSearch, onOpenCustomizer }) {
  const { resolvedTheme, toggleTheme } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState(notificationsSeed);
  const crumbs = getBreadcrumbs(location.pathname);
  const unread = notifications.filter((item) => !item.read).length;

  return (
    <header className="topbar">
      <div className="topbar-left">
        <button
          type="button"
          className="btn-icon sm"
          onClick={onOpenMobile}
          aria-label="Open navigation"
        >
          <Menu size={18} />
        </button>
        <nav className="topbar-breadcrumbs" aria-label="Breadcrumb">
          {crumbs.slice(-4).map((crumb, index) => {
            const last = index === crumbs.slice(-4).length - 1;
            return (
              <span key={crumb.path + crumb.label} className="inline-flex items-center gap-6">
                {index > 0 ? <ChevronRight size={12} className="sep" /> : null}
                {last ? (
                  <span className="current">{crumb.label}</span>
                ) : (
                  <Link to={crumb.path}>{crumb.label}</Link>
                )}
              </span>
            );
          })}
        </nav>
      </div>

      <div className="topbar-search">
        <button
          type="button"
          className="search-box"
          onClick={onOpenSearch}
          style={{ width: "100%" }}
          aria-label="Open global search"
        >
          <Search size={16} />
          <span className="input" style={{ display: "flex", alignItems: "center" }}>
            Search pages, actions…
          </span>
          <kbd>⌘K</kbd>
        </button>
      </div>

      <div className="topbar-actions">
        <button
          type="button"
          className="btn-icon"
          onClick={toggleTheme}
          aria-label={`Switch to ${resolvedTheme === "dark" ? "light" : "dark"} mode`}
          title="Toggle theme"
        >
          {resolvedTheme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        <button
          type="button"
          className="btn-icon hide-mobile"
          onClick={onOpenCustomizer}
          aria-label="Open theme customizer"
          title="Theme customizer"
        >
          <SlidersHorizontal size={18} />
        </button>

        <Dropdown
          trigger={
            <button
              type="button"
              className="btn-icon"
              aria-label="Notifications"
              style={{ position: "relative" }}
            >
              <Bell size={18} />
              {unread > 0 ? <span className="notif-dot" /> : null}
            </button>
          }
        >
          <div className="panel-dropdown">
            <div className="panel-dropdown-head">
              <strong>Notifications</strong>
              <button
                type="button"
                className="text-xs fw-700"
                style={{ background: "none", border: 0, color: "var(--primary)" }}
                onClick={() =>
                  setNotifications((current) =>
                    current.map((item) => ({ ...item, read: true })),
                  )
                }
              >
                Mark all read
              </button>
            </div>
            <div className="panel-dropdown-body">
              {notifications.map((item) => {
                const Icon = item.icon;
                return (
                  <div className="panel-notif" key={item.id}>
                    <span className="panel-notif-icon">
                      <Icon size={15} />
                    </span>
                    <div>
                      <p>
                        {item.read ? item.title : <strong>{item.title}</strong>}
                      </p>
                      <span>{item.time}</span>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="panel-dropdown-foot">
              <Link to="/notifications">View notification center</Link>
            </div>
          </div>
        </Dropdown>

        <button
          type="button"
          className="btn-icon hide-mobile"
          onClick={() => {
            showToast.info("Messages", {
              description: "The team inbox is all caught up.",
            });
          }}
          aria-label="Messages"
          title="Messages"
        >
          <MessageSquare size={18} />
        </button>

        <span className="topbar-divider" />

        <Dropdown
          className="profile-menu"
          trigger={
            <button type="button" className="topbar-profile">
              <span className="avatar avatar-sm">MM</span>
              <span className="topbar-profile-text">
                <strong>Manish Maurya</strong>
                <small>Administrator</small>
              </span>
              <ChevronRight size={14} style={{ transform: "rotate(90deg)", color: "var(--muted)" }} />
            </button>
          }
        >
          <div className="dropdown-menu-head" style={{ padding: "10px 12px 8px" }}>
            <strong className="text-sm">Manish Maurya</strong>
            <div className="text-xs muted">manish@nexora.io</div>
          </div>
          <div className="dropdown-divider" />
          <Link to="/profile" className="dropdown-item">
            <User size={15} /> My profile
          </Link>
          <Link to="/settings" className="dropdown-item">
            <Settings size={15} /> Account settings
          </Link>
          <button
            type="button"
            className="dropdown-item"
            onClick={onOpenCustomizer}
          >
            <Palette size={15} /> Theme customizer
          </button>
          <div className="dropdown-divider" />
          <button
            type="button"
            className="dropdown-item danger"
            onClick={() => {
              showToast.success("Signed out", {
                description: "This is a demo — no session was changed.",
              });
              navigate("/login");
            }}
          >
            <LogOut size={15} /> Sign out
          </button>
        </Dropdown>
      </div>
    </header>
  );
}
