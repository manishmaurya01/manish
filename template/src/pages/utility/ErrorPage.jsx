import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Compass, Home, LayoutDashboard } from "lucide-react";

export default function ErrorPage({
  code = "404",
  title = "This page took a wrong turn.",
  text = "The page you are looking for does not exist, was moved, or is only available to another role.",
  icon: Icon = Compass,
}) {
  const navigate = useNavigate();

  return (
    <div className="error-page">
      <div className="error-grid" />
      <div className="error-orb" />
      <div className="error-card">
        <div className="error-icon">
          <Icon size={30} />
        </div>
        <span className="error-code">{code}</span>
        <h1>{title}</h1>
        <p>{text}</p>
        <div className="error-actions">
          <button type="button" className="btn btn-outline" onClick={() => navigate(-1)}>
            <ArrowLeft size={15} /> Go back
          </button>
          <Link to="/dashboard" className="btn">
            <LayoutDashboard size={15} /> Dashboard
          </Link>
          <Link to="/" className="btn btn-ghost">
            <Home size={15} /> Home
          </Link>
        </div>
        <div className="error-hints">
          <span>Try the command menu</span>
          <kbd>⌘K</kbd>
          <span>or explore a dashboard</span>
          <Link to="/dashboard/finance">Finance</Link>
        </div>
      </div>
    </div>
  );
}
