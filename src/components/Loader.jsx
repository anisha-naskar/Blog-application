export default function Loader({ label = "Loading blogs…" }) {
  return (
    <div className="loader" role="status" aria-live="polite">
      <div className="dots">
        <span /><span /><span /><span />
      </div>
      <p>{label}</p>
    </div>
  );
}
