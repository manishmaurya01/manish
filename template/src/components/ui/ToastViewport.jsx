import { useSyncExternalStore } from "react";
import {
  CheckCircle2,
  AlertCircle,
  AlertTriangle,
  Info,
  Loader2,
  X,
} from "lucide-react";
import { dismiss, showToast } from "../../utils/toast";

const icons = {
  success: CheckCircle2,
  error: AlertCircle,
  warning: AlertTriangle,
  info: Info,
  loading: Loader2,
};

export default function ToastViewport() {
  const toasts = useSyncExternalStore(
    showToast.subscribe,
    showToast.getSnapshot,
  );
  const position = showToast.getPosition();

  if (toasts.length === 0) return null;

  return (
    <div className={`toast-viewport ${position}`} aria-live="polite">
      {toasts.map((toast) => {
        const Icon = icons[toast.type] || Info;
        return (
          <div className={`toast ${toast.type}`} key={toast.id} role="status">
            <span className="toast-icon">
              <Icon
                size={18}
                className={toast.type === "loading" ? "spin" : undefined}
              />
            </span>
            <div className="toast-body">
              <strong>{toast.message}</strong>
              {toast.description ? <p>{toast.description}</p> : null}
            </div>
            <button
              type="button"
              className="toast-close"
              onClick={() => dismiss(toast.id)}
              aria-label="Dismiss notification"
            >
              <X size={14} />
            </button>
          </div>
        );
      })}
    </div>
  );
}
