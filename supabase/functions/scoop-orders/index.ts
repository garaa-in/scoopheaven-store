const origins = new Set([
  "https://scoopheaven-store.onrender.com",
  "https://scoopstore-parth.onrender.com",
  "https://scoopstore.xyz",
  "https://www.scoopstore.xyz",
]);
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const headers = {
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "authorization, apikey, content-type",
  "Content-Type": "application/json",
  "Cache-Control": "no-store",
  "Vary": "Origin",
};
const safeText = (value, max, minimum = 0) => {
  if (typeof value !== "string") return null;
  const text = value.trim();
  return text.length >= minimum && text.length <= max ? text : null;
};

Deno.serve(async (request) => {
  const origin = request.headers.get("origin");
  const responseHeaders = new Headers(headers);
  const reply = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: responseHeaders });
  if (origin && !origins.has(origin)) return reply({ error: "Origin is not allowed." }, 403);
  if (origin) responseHeaders.set("Access-Control-Allow-Origin", origin);
  if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: responseHeaders });
  if (request.method !== "POST") return reply({ error: "Use POST." }, 405);
  if (!request.headers.get("content-type")?.startsWith("application/json"))
    return reply({ error: "Expected JSON." }, 415);
  let input;
  try {
    const text = await request.text();
    if (text.length > 18000) return reply({ error: "Order request is too large." }, 413);
    input = JSON.parse(text);
  } catch {
    return reply({ error: "Invalid order request." }, 400);
  }
  if (!input || typeof input !== "object") return reply({ error: "Invalid order request." }, 400);
  const email = safeText(input.email, 150, 5)?.toLowerCase();
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    return reply({ error: "Enter a valid email address." }, 400);
  const key = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  const endpoint = Deno.env.get("SUPABASE_URL");
  const db = (path, options = {}) => fetch(endpoint + "/rest/v1/" + path, {
    ...options,
    headers: { apikey: key, Authorization: "Bearer " + key, "Content-Type": "application/json" },
  });

  try {
    if (input.action === "track") {
      if (typeof input.id !== "string" || !uuid.test(input.id))
        return reply({ error: "Enter the full tracking ID." }, 400);
      const query = new URLSearchParams({
        select: "id,status,item_subtotal,created_at,delivery_fee_rupees,payment_status,courier_tracking_url",
        id: "eq." + input.id,
        email: "eq." + email,
        limit: "1",
      });
      const result = await db("scoop_orders?" + query);
      if (!result.ok) throw new Error();
      const [order] = await result.json();
      if (!order) return reply({ error: "No order matched that tracking ID and email." }, 404);
      return reply({ id: order.id, status: order.status, subtotal: order.item_subtotal, createdAt: order.created_at,
        deliveryFee: order.delivery_fee_rupees, paymentStatus: order.payment_status, courierTrackingUrl: order.courier_tracking_url });
    }
    if (input.action !== "submit") return reply({ error: "Unknown action." }, 400);
    if (typeof input.requestId !== "string" || !uuid.test(input.requestId))
      return reply({ error: "Invalid request ID." }, 400);
    const contact = {
      name: safeText(input.contact?.name, 100, 2),
      phone: safeText(input.contact?.phone, 10, 10),
      address: safeText(input.contact?.address, 350, 6),
      city: safeText(input.contact?.city, 80, 2),
      state: safeText(input.contact?.state, 80, 2),
      pin: safeText(input.contact?.pin, 6, 6),
    };
    if (Object.values(contact).some((field) => !field) ||
        !/^[6-9]\d{9}$/.test(contact.phone) || !/^[1-9]\d{5}$/.test(contact.pin))
      return reply({ error: "Check your delivery address, 10-digit Indian phone number, and PIN code." }, 400);
    const gift = safeText(input.gift ?? "", 200);
    if (gift === null || !Array.isArray(input.items) || input.items.length < 1 || input.items.length > 20)
      return reply({ error: "Use 1–20 bag lines and a gift message of up to 200 characters." }, 400);
    const lines = [];
    for (const item of input.items) {
      const preferences = safeText(item?.preferences ?? "", 1000);
      if (!item || typeof item.sku !== "string" || !/^[a-z]{2,8}$/.test(item.sku) ||
          !Number.isInteger(item.quantity) || item.quantity < 1 || item.quantity > 10 || preferences === null)
        return reply({ error: "Check your bag. Each line can have up to 10 boxes." }, 400);
      lines.push({ sku: item.sku, quantity: item.quantity, preferences });
    }
    const response = await db("rpc/submit_scoop_order", {
      method: "POST",
      body: JSON.stringify({ p_request: input.requestId, p_email: email, p_contact: contact, p_lines: lines, p_gift: gift }),
    });
    const result = await response.json();
    if (!response.ok) {
      if (result.message === "rate_limited")
        return reply({ error: "Too many order requests for this email. Try again in 15 minutes." }, 429);
      if (result.message === "invalid_items")
        return reply({ error: "An item in your bag is unavailable. Refresh the site and review your bag." }, 400);
      if (result.message === "request_conflict")
        return reply({ error: "This checkout was already submitted with a different email." }, 409);
      throw new Error();
    }
    return reply(result, 201);
  } catch {
    return reply({ error: "The order service is temporarily unavailable. Try again shortly." }, 503);
  }
});
