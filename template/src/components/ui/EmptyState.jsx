export default function EmptyState({ icon: Icon, title, text, action }) {
  return (
    <div className="empty-state">
      {Icon ? (
        <div className="empty-icon">
          <Icon size={26} />
        </div>
      ) : null}
      <h3>{title}</h3>
      {text ? <p>{text}</p> : null}
      {action ? <div className="mt-8">{action}</div> : null}
    </div>
  );
}
