import "../Css/Layout.css";
import { useCallback, useTransition } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import Sidebar from "../Sidebar/Sidebar";
import TopNavbar from "../TopNavbar/TopNavbar";

function MainLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const [isPending, startTransition] = useTransition();

  /**
   * Let React Router's <Link>/<NavLink> keep handling clicks normally, but run
   * the actual navigation inside a transition so React can keep the current
   * page responsive while the next one is prepared.
   */
  const handleLinkClick = useCallback(
    (event) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
        return;
      }

      const target = event.target;
      const anchor =
        target instanceof Element ? target.closest("a[href]") : null;

      if (!anchor) return;
      if (anchor.target && anchor.target !== "_self") return;
      if (anchor.hasAttribute("download")) return;

      // Ignore external links and in-page hash links.
      if (anchor.origin !== window.location.origin) return;
      if (
        anchor.hash &&
        anchor.pathname === location.pathname &&
        anchor.search === location.search
      ) {
        return;
      }

      // Stop the link's own navigation so it happens inside the transition.
      event.preventDefault();

      startTransition(() => {
        navigate(`${anchor.pathname}${anchor.search}${anchor.hash}`);
      });
    },
    [location.pathname, location.search, navigate],
  );

  return (
    <div className="app-layout" onClickCapture={handleLinkClick}>
      <Sidebar />

      <div className="main-content">
        <TopNavbar />

        {isPending && (
          <div
            className="navigation-progress"
            role="progressbar"
            aria-label="Loading page"
          />
        )}

        <main className="page-content">
          <div className="page-transition" key={location.pathname}>
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}

export default MainLayout;
