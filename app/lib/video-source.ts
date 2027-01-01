export type VideoSource = { kind: "embed" | "file"; src: string };

const YOUTUBE_HOSTS = [
  "youtube.com",
  "www.youtube.com",
  "m.youtube.com",
  "youtube-nocookie.com",
  "www.youtube-nocookie.com",
];

function youtubeEmbed(id: string): VideoSource {
  // playsinline keeps iPhones playing inside the dialog.
  return {
    kind: "embed",
    src: `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0&playsinline=1`,
  };
}

function vimeoEmbed(id: string): VideoSource {
  return { kind: "embed", src: `https://player.vimeo.com/video/${id}?autoplay=1` };
}

/** Returns how to play a link, or null if it is empty or unsupported. */
export function resolveVideoSource(url: string): VideoSource | null {
  if (!url.trim()) return null;

  let parsed: URL;
  try {
    // The base lets site-relative file paths parse.
    parsed = new URL(url, "https://local-video.invalid");
  } catch {
    return null;
  }

  if (parsed.protocol !== "https:") return null;

  const host = parsed.hostname.toLowerCase();
  const path = parsed.pathname;

  if (host === "youtu.be") {
    const id = path.split("/").filter(Boolean)[0];
    if (id) return youtubeEmbed(id);
  } else if (YOUTUBE_HOSTS.includes(host)) {
    const id =
      parsed.searchParams.get("v") ??
      path.match(/^\/(?:embed|shorts)\/([^/]+)/)?.[1];
    if (id) return youtubeEmbed(id);
  } else if (host === "vimeo.com" || host === "www.vimeo.com") {
    const id = path.match(/^\/(\d+)(?:\/|$)/)?.[1];
    if (id) return vimeoEmbed(id);
  } else if (host === "player.vimeo.com") {
    const id = path.match(/^\/video\/(\d+)(?:\/|$)/)?.[1];
    if (id) return vimeoEmbed(id);
  }

  return /\.(?:mp4|webm|ogg|mov)$/i.test(path) ? { kind: "file", src: url } : null;
}
