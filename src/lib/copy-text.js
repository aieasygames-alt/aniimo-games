// Resolve only after the browser confirms the write; never report false success.
export async function copyText(text, clipboard) {
  try {
    if (typeof clipboard?.writeText !== "function") return false;
    await clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}
