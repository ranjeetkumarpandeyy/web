const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS"
};

Deno.serve(async (request) => {
  const reply = (status: number) => new Response(null, { status, headers: cors });
  if (request.method === "OPTIONS") return reply(204);
  if (request.method !== "POST") return reply(405);
  const body = await request.json().catch(() => null);
  if (typeof body?.secret !== "string" || !/^[a-f0-9]{64}$/.test(body.secret)) return reply(400);

  // Derive the only row and photo this private receipt can remove.
  const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(body.secret));
  const hex = Array.from(new Uint8Array(bytes), b => b.toString(16).padStart(2, "0")).join("");
  const id = [hex.slice(0,8), hex.slice(8,12), hex.slice(12,16), hex.slice(16,20), hex.slice(20,32)].join("-");
  if (body.id !== id) return reply(403);

  const base = Deno.env.get("SUPABASE_URL");
  const key = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
  const headers = {apikey:key, Authorization:"Bearer " + key, "Content-Type":"application/json"};
  const photos = await fetch(base + "/storage/v1/object/letter-photos", {
    method:"DELETE", headers, body:JSON.stringify({prefixes:[id + ".jpg"]})
  });
  if (!photos.ok) return reply(502);
  const row = await fetch(base + "/rest/v1/letters?id=eq." + id, {method:"DELETE", headers});
  return reply(row.ok ? 204 : 502);
});
