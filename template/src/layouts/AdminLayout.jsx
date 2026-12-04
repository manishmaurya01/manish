import { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "../components/layout/Sidebar";
import Topbar from "../components/layout/Topbar";
import ThemeCustomizer from "../components/layout/ThemeCustomizer";
import CommandPalette from "../components/layout/CommandPalette";
import { useTheme } from "../context/ThemeContext";

export default function AdminLayout() {
  const { settings, customizerOpen, setCustomizerOpen } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    function onKey(event) {
      if (!(event.metaKey || event.ctrlKey)) return;
      const key = event.key.toLowerCase();
      if (key === "k") {
        event.preventDefault();
        setSearchOpen((value) => !value);
      }
      if (key === "j") {
        event.preventDefault();
        setCustomizerOpen((value) => !value);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setCustomizerOpen]);

  useEffect(() => {
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [location.pathname]);

  return (
    <div
      className="admin-shell"
      data-collapsed={settings.sidebarCollapsed ? "true" : "false"}
      data-sidebar={settings.sidebarPosition}
      data-width={settings.width}
    >
      <Sidebar
        mobileOpen={mobileOpen}
        onNavigate={() => setMobileOpen(false)}
      />

      {mobileOpen ? (
        <button
          type="button"
          className="sidebar-overlay"
          aria-label="Close navigation"
          onClick={() => setMobileOpen(false)}
        />
      ) : null}

      <div className="admin-main">
        <Topbar
          onOpenMobile={() => setMobileOpen(true)}
          onOpenSearch={() => setSearchOpen(true)}
          onOpenCustomizer={() => setCustomizerOpen(true)}
        />

        <main className="admin-content">
          <div className="page-enter" key={location.pathname}>
            <Outlet />
          </div>
        </main>

        <footer className="admin-footer">
          <span>© 2026 NEXORA. Crafted for modern product teams.</span>
          <span className="flex gap-16">
            <a href="/#documentation">Documentation</a>
            <a href="/#faq">FAQ</a>
            <a href="/#pricing">License</a>
          </span>
        </footer>
      </div>

      <ThemeCustomizer
        open={customizerOpen}
        onClose={() => setCustomizerOpen(false)}
      />
      <CommandPalette open={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
}
