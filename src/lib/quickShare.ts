export type QuickShareHashParts = { token: string; password: string; salt: string };

export function buildQuickShareUrl(baseOrigin: string, token: string, password: string, salt: string): string {
  const hash = `${token}?pw=${encodeURIComponent(password)}&salt=${encodeURIComponent(salt)}`;
  return `${baseOrigin}/s#${hash}`;
}

export function parseQuickShareHash(hashValue: string): QuickShareHashParts {
  const raw = hashValue.replace(/^#/, "").trim();
  const [tokenPart, query = ""] = raw.split("?");
  const params = new URLSearchParams(query);
  return {
    token: tokenPart,
    password: params.get("pw") || "",
    salt: params.get("salt") || "",
  };
}
