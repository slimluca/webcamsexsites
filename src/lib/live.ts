export const providers = ["Chaturbate", "BongaCams", "LiveJasmin"] as const;
export const jasminCategories = ["boy", "couple", "fetish", "gay", "girl", "group", "hot flirt", "lesbian", "mature", "soul mate", "transgender"];
export type Provider = typeof providers[number];
export type Room = { name: string; provider: Provider; url: string; image: string; tags: string[]; popularity?: number };
export type Feed = { provider: Provider; status: "ok" | "unavailable"; rooms: Room[] };
