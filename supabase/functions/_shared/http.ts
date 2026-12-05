export const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

export function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

export function optionsResponse(): Response {
  return new Response("ok", { headers: corsHeaders });
}

export function hasValidPublishableKey(request: Request): boolean {
  const requestKey = request.headers.get("apikey");
  const configuredKeysJson = Deno.env.get("SUPABASE_PUBLISHABLE_KEYS");
  if (!requestKey || !configuredKeysJson) return false;

  const configuredKeys = JSON.parse(configuredKeysJson) as Record<string, unknown>;
  return Object.values(configuredKeys).some((key) => typeof key === "string" && key === requestKey);
}
