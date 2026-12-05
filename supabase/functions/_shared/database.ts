export async function databaseRequest(
  table: string,
  query: Record<string, string>,
  method = "GET",
  data?: unknown,
  prefer?: string,
) {
  const projectUrl = Deno.env.get("SUPABASE_URL")?.replace(/\/+$/, "");
  const secretKeysJson = Deno.env.get("SUPABASE_SECRET_KEYS");
  const secretKeys = secretKeysJson ? JSON.parse(secretKeysJson) as Record<string, unknown> : {};
  const serviceKey = typeof secretKeys.default === "string"
    ? secretKeys.default
    : Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!projectUrl || !serviceKey) throw new Error("Supabase server secrets are not configured.");

  const url = new URL(`${projectUrl}/rest/v1/${table}`);
  Object.entries(query).forEach(([key, value]) => url.searchParams.set(key, value));
  const response = await fetch(url, {
    method,
    headers: {
      apikey: serviceKey,
      Authorization: `Bearer ${serviceKey}`,
      ...(data ? { "Content-Type": "application/json" } : {}),
      ...(prefer ? { Prefer: prefer } : {}),
    },
    ...(data ? { body: JSON.stringify(data) } : {}),
  });
  const text = await response.text();
  if (!response.ok) {
    throw new Error(`Supabase database request failed (${response.status}): ${text.slice(0, 400)}`);
  }
  return text ? JSON.parse(text) : null;
}
