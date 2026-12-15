// Only expose room URLs carrying the configured partner attribution.
export function trackedRoomUrl(value: unknown, provider: "Chaturbate" | "BongaCams" | "LiveJasmin"): string {
  if (typeof value !== "string" || !value) return "";
  try {
    const url = new URL(value.startsWith("//") ? "https:" + value : value);
    if (url.protocol !== "https:" || url.username || url.password) return "";
    const hosts = provider === "Chaturbate" ? ["chaturbate.com"]
      : provider === "BongaCams" ? ["bongacams.com", "bngprm.com", "bongacams.xxx"]
      : ["awempire.com", "livejasmin.com", "ctwmsg.com"];
    if (!hosts.some(host => url.hostname === host || url.hostname.endsWith("." + host))) return "";
    const expected = provider === "Chaturbate" ? process.env.CHATURBATE_WM || "LnrJ2"
      : provider === "BongaCams" ? process.env.BONGACAMS_CAMPAIGN || "777506"
      : process.env.AWE_PS_ID || "";
    const keys = provider === "Chaturbate" ? ["campaign", "wm"]
      : provider === "BongaCams" ? ["c"]
      : ["params[psid]", "prm[psid]", "psid"];
    return expected && keys.some(key => url.searchParams.get(key) === expected) ? url.href : "";
  } catch { return ""; }
}
