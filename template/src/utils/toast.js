/* Global toast store — usable outside React components. */

let toasts = [];
let listeners = new Set();
let nextId = 1;
let position = "top-right";
const timers = new Map();

const positions = ["top-right", "top-left", "bottom-right", "bottom-left"];

function emit() {
  const snapshot = toasts;
  listeners.forEach((listener) => listener(snapshot));
}

function scheduleDismiss(id, duration) {
  if (!duration) return;
  clearTimeout(timers.get(id));
  const timer = setTimeout(() => dismiss(id), duration);
  timers.set(id, timer);
}

function create(type, message, options = {}) {
  const id = options.id || nextId++;
  const toast = {
    id,
    type,
    message,
    description: options.description || "",
    duration: options.duration ?? (type === "error" ? 5200 : 4000),
  };
  toasts = [...toasts.filter((item) => item.id !== id), toast];
  emit();
  scheduleDismiss(id, toast.duration);
  return id;
}

export function dismiss(id) {
  clearTimeout(timers.get(id));
  timers.delete(id);
  toasts = toasts.filter((toast) => toast.id !== id);
  emit();
}

export const showToast = {
  success: (message, options) => create("success", message, options),
  error: (message, options) => create("error", message, options),
  warning: (message, options) => create("warning", message, options),
  info: (message, options) => create("info", message, options),
  loading: (message, options) =>
    create("loading", message, { ...options, duration: 0 }),
  dismiss,

  update(id, type, message, options = {}) {
    const existing = toasts.find((toast) => toast.id === id);
    const next = {
      id,
      type,
      message,
      description: options.description ?? existing?.description ?? "",
      duration: options.duration ?? (type === "error" ? 5200 : 4000),
    };
    toasts = toasts.map((toast) => (toast.id === id ? next : toast));
    emit();
    scheduleDismiss(id, next.duration);
  },

  async promise(promise, messages = {}) {
    const id = create("loading", messages.loading || "Working on it…", {
      duration: 0,
    });
    try {
      const result = await promise;
      showToast.update(
        id,
        "success",
        typeof messages.success === "function"
          ? messages.success(result)
          : messages.success || "Completed successfully",
      );
      return result;
    } catch (error) {
      showToast.update(
        id,
        "error",
        typeof messages.error === "function"
          ? messages.error(error)
          : messages.error || "Something went wrong",
      );
      throw error;
    }
  },

  setPosition(next) {
    if (!positions.includes(next)) return;
    position = next;
    // New array reference so subscribers re-render for the position change.
    toasts = [...toasts];
    emit();
  },

  getPosition: () => position,
  positions,
  subscribe(listener) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
  getSnapshot: () => toasts,
};
