import React, { useState } from "react";
import { Copy } from "lucide-react";
import { copyText } from "../lib/copy-text.js";

export function CopyButton({ label, getText }) {
  const [result, setResult] = useState(null);
  const [busy, setBusy] = useState(false);
  async function copy() {
    const text = getText();
    setBusy(true);
    const success = await copyText(text, globalThis.navigator?.clipboard);
    setResult({ text, success });
    setBusy(false);
  }
  return <div className="copy-control">
    <button type="button" className="secondary-action" disabled={busy} onClick={copy}><Copy size={16} />{busy ? "Copying…" : label}</button>
    {result && <p className="small" role="status">{result.success ? "Copied to clipboard." : "Automatic copy is unavailable. Select the text below and copy it manually."}</p>}
    {result && !result.success && <label className="copy-fallback">Text to copy<textarea readOnly value={result.text} onFocus={event => event.target.select()} /></label>}
  </div>;
}
