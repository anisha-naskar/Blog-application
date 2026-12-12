import { useRef, useState } from "react";
import Media from "./Media";

// Lets the user either paste a link or upload a file (stored as a data URL in db.json).
export default function MediaField({ kind, value, onChange, maxMB }) {
  const fileRef = useRef(null);
  const [err, setErr] = useState("");
  const isImage = kind === "image";
  const isData = value.startsWith("data:");

  const onFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setErr("");
    if (file.size > maxMB * 1024 * 1024) {
      setErr(`File is too large. Choose a ${kind} under ${maxMB} MB, or paste a link instead.`);
      e.target.value = "";
      return;
    }
    const reader = new FileReader();
    reader.onload = () => onChange(reader.result);
    reader.onerror = () => setErr("Couldn't read that file. Try another one.");
    reader.readAsDataURL(file);
  };

  return (
    <div className="field">
      <label>{isImage ? "🖼️ Image" : "🎬 Video"} <span className="optional">(optional)</span></label>
      <div className="media-row">
        <input
          type="url"
          placeholder={isImage ? "Paste an image link…" : "Paste a YouTube, Vimeo or .mp4 link…"}
          value={isData ? "" : value}
          onChange={(e) => onChange(e.target.value.trim())}
          disabled={isData}
        />
        <input
          ref={fileRef}
          type="file"
          accept={isImage ? "image/*" : "video/*"}
          onChange={onFile}
          hidden
        />
        <button type="button" className="btn btn-soft" onClick={() => fileRef.current.click()}>
          Upload
        </button>
        {value && (
          <button type="button" className="btn btn-outline-danger" onClick={() => { onChange(""); setErr(""); }}>
            Remove
          </button>
        )}
      </div>
      {isData && <p className="hint">Uploaded file attached ({maxMB} MB max for {kind}s).</p>}
      {err && <p className="field-error">{err}</p>}
      {value && (
        <div className="preview">
          <Media image={isImage ? value : ""} video={isImage ? "" : value} />
        </div>
      )}
    </div>
  );
}
