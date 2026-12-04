import { useEffect, useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { ChevronDown, Crown, Sparkles } from "lucide-react";
import { navigationGroups } from "../../data/navigation";
import { cx } from "../../utils/cx";
import Button from "../ui/Button";

export default function Sidebar({ mobileOpen, onNavigate }) {
  const [openGroups, setOpenGroups] = useState(["dashboards", "applications"]);

  useEffect(() => {
    function syncOpenGroup() {
      const active = navigationGroups.find((group) =>
        group.items.some(
          (item) =>
            window.location.pathname === item.path ||
            window.location.pathname.startsWith(`${item.path}/`),
        ),
      );
      if (active) {
        setOpenGroups((current) =>
          current.includes(active.id) ? current : [...current, active.id],
        );
      }
    }
    syncOpenGroup();
  }, []);

  function toggleGroup(id) {
    setOpenGroups((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    );
  }

  return (
    <aside className={cx("sidebar", mobileOpen && "mobile-open")}>
      <Link to="/" className="sb-brand" aria-label="Nexora home">
        <span className="sb-logo">N</span>
        <span className="sb-brand-text">
          <strong>NEXORA</strong>
          <span>ADMIN SYSTEM</span>
        </span>
      </Link>

      <button type="button" className="sb-workspace">
        <span className="sb-workspace-avatar">NS</span>
        <span className="sb-workspace-text">
          <strong>Nexora Studio</strong>
          <small>Premium workspace</small>
        </span>
        <ChevronDown size={14} />
      </button>

      <nav className="sb-nav" aria-label="Main navigation">
        {navigationGroups.map((group) => {
          const GroupIcon = group.icon;
          const isOpen = openGroups.includes(group.id);
          return (
            <div
              key={group.id}
              className={cx("sb-group", isOpen && "open")}
            >
              <button
                type="button"
                className="sb-group-label"
                onClick={() => toggleGroup(group.id)}
                aria-expanded={isOpen}
                title={group.label}
              >
                <GroupIcon
                  size={13}
                  className="sb-group-icon"
                  aria-hidden="true"
                />
                <span>{group.label}</span>
                <ChevronDown size={12} />
              </button>
              <div className="sb-group-list">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  return (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      end
                      className={({ isActive }) =>
                        cx("sb-link", isActive && "active")
                      }
                      onClick={onNavigate}
                      title={item.label}
                    >
                      <Icon size={16} />
                      <span>{item.label}</span>
                      {item.badge ? (
                        <span className="sb-badge">{item.badge}</span>
                      ) : null}
                    </NavLink>
                  );
                })}
              </div>
            </div>
          );
        })}
      </nav>

      <div className="sb-footer">
        <div className="sb-upgrade">
          <strong>Go unlimited</strong>
          <p>Unlock every dashboard, page and component.</p>
          <Button to="/pricing" size="sm" icon={Crown}>
            View Pro
          </Button>
        </div>
        <div className="sb-user">
          <span className="avatar avatar-sm">MM</span>
          <span className="sb-user-text">
            <strong>Manish Maurya</strong>
            <small>Workspace owner</small>
          </span>
          <Sparkles size={14} />
        </div>
      </div>
    </aside>
  );
}
