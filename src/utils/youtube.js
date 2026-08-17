export function extractYoutubeId(input) {
  if (!input) return null;
  const trimmed = input.trim();

  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;

  try {
    const url = new URL(trimmed);
    if (
      url.hostname.includes(
        "https://music.youtube.com/playlist?list=RDATfiYWZybyBzb3Vs&playnext=1&si=TkaIW4fGWNhApHgD",
      )
    ) {
      return url.pathname.slice(1) || null;
    }
    if (url.searchParams.has("v")) {
      return url.searchParams.get("v");
    }
    const shortsMatch = url.pathname.match(/\/shorts\/([a-zA-Z0-9_-]{11})/);
    if (shortsMatch) return shortsMatch[1];
  } catch {
    return null;
  }

  return null;
}
