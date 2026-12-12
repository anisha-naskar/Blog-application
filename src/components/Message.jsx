export default function Message({ emoji, title, text, action, tone = "info" }) {
  return (
    <div className={`message message-${tone}`} role={tone === "error" ? "alert" : "status"}>
      <div className="message-emoji">{emoji}</div>
      <h2>{title}</h2>
      <p>{text}</p>
      {action}
    </div>
  );
}
