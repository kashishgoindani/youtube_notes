import { useState } from "react";
import { N8N_WEBHOOK } from "../constants";
import StatusMessage from "./StatusMessage";

export default function UrlForm() {
  const [url, setUrl]           = useState("");
  const [status, setStatus]     = useState("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [notes, setNotes]       = useState("");

  function validate() {
    if (!url.trim()) {
      setErrorMsg("Please enter a YouTube URL!");
      return false;
    }
    if (!url.includes("youtube") && !url.includes("youtu.be")) {
      setErrorMsg("Please enter a valid YouTube URL!");
      return false;
    }
    return true;
  }

  function downloadNotes(text) {
    const blob = new Blob([text], { type: "text/plain" });
    const a    = document.createElement("a");
    a.href     = URL.createObjectURL(blob);
    a.download = "youtube-notes.txt";
    a.click();
    URL.revokeObjectURL(a.href);
  }

  async function handleSubmit() {
    if (!validate()) { setStatus("error"); return; }

    setStatus("loading");
    setNotes("");

    try {
      const res = await fetch(N8N_WEBHOOK, {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify({ url }),
      });

      if (res.ok) {
        const data = await res.text();
        const text = data || "No notes generated.";
        setNotes(text);
        setStatus("success");
        setUrl("");
      } else {
        setStatus("error");
        setErrorMsg(`Server error (${res.status}). Please try again.`);
      }
    } catch {
      setStatus("error");
      setErrorMsg("Connection error. Check your internet.");
    }
  }

  return (
    <div className="form-wrap">
      <div className="form-card">
        <label className="form-card__label" htmlFor="yt-url">
          YouTube Video URL
        </label>

        <div className="form-card__row">
          <div className="input-box">
            <span className="input-box__icon" aria-hidden="true">▶</span>
            <input
              id="yt-url"
              type="text"
              className="input-box__field"
              value={url}
              onChange={e => setUrl(e.target.value)}
              placeholder="https://youtube.com/watch?v=..."
              onKeyDown={e => e.key === "Enter" && handleSubmit()}
              disabled={status === "loading"}
            />
          </div>

          <button
            className="gen-btn"
            onClick={handleSubmit}
            disabled={status === "loading"}
          >
            {status === "loading"
              ? <span className="spin" aria-label="Loading">⟳</span>
              : "✦ Generate"}
          </button>
        </div>

        <StatusMessage
          status={status}
          errorMsg={errorMsg}
          notes={notes}
          onDownload={() => downloadNotes(notes)}
        />
      </div>
    </div>
  );
}