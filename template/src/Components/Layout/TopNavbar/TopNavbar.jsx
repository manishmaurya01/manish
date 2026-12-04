import React from "react";
import "../Css/Layout.css";

function TopNavbar() {
  return (
    <header className="top-navbar">
      <div className="navbar-search">
        <span>⌕</span>
        <input type="text" placeholder="Search anything..." />
        <kbd>⌘ K</kbd>
      </div>

      <div className="navbar-right">
        <button className="navbar-icon" title="Notifications">
          ♧<span className="notification-dot"></span>
        </button>

        <div className="navbar-divider"></div>

        <div className="navbar-profile">
          <div className="navbar-avatar">M</div>
          <div className="navbar-user-info">
            <strong>Manish Maurya</strong>
            <small>Administrator</small>
          </div>
          <span className="profile-arrow">⌄</span>
        </div>
      </div>
    </header>
  );
}

export default React.memo(TopNavbar);
