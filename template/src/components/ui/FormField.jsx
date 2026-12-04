export default function FormField({ label, htmlFor, error, hint, children }) {
  return (
    <div className="field">
      {label ? <label htmlFor={htmlFor}>{label}</label> : null}
      {children}
      {error ? <span className="error">{error}</span> : null}
      {hint && !error ? <span className="hint">{hint}</span> : null}
    </div>
  );
}
