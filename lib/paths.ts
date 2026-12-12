const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
export const withBase = (p: string) => (p.startsWith("/") ? base + p : p);
