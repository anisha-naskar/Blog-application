export default function ThemeToggle({ theme, onToggle }) {
  const dark = theme === "dark";
  return (
    <button
      className={`theme-toggle ${dark ? "is-dark" : ""}`}
      onClick={onToggle}
      aria-label={dark ? "Switch to day mode" : "Switch to night mode"}
      title={dark ? "Day mode" : "Night mode"}
    >
      <span className="theme-icon sun">☀️</span>
      <span className="theme-icon moon">🌙</span>
      <span className="theme-knob" />
    </button>
  );
}
