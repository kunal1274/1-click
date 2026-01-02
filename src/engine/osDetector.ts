export type DetectedOS = "macos" | "ubuntu" | "linux" | "windows" | "unknown";

export function detectOS(): DetectedOS {
  const platform = (navigator.platform || "").toLowerCase();
  const userAgent = (navigator.userAgent || "").toLowerCase();

  if (platform.includes("mac")) return "macos";
  if (platform.includes("win")) return "windows";
  if (platform.includes("linux")) {
    if (userAgent.includes("ubuntu")) return "ubuntu";
    return "linux";
  }

  return "unknown";
}
