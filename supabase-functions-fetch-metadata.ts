import { serve } from "https://deno.land/std@0.224.0/http/server.ts";
const cors = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "content-type" };
serve(async (request) => {
  if (request.method === "OPTIONS") return new Response("ok", { headers: cors });
  try {
    const { url } = await request.json();
    const parsed = new URL(url);
    if (!/^https?:$/.test(parsed.protocol)) throw new Error("只允许 HTTP 或 HTTPS 链接");
    const response = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0 (compatible; FamilyTVPreview/1.0)" }, redirect: "follow" });
    const html = await response.text();
    const getMeta = (property) => { const re = new RegExp(`<meta[^>]+(?:property|name)=["']${property}["'][^>]+content=["']([^"']+)["'][^>]*>`, "i"); return html.match(re)?.[1] || ""; };
    const reverseMeta = (property) => { const re = new RegExp(`<meta[^>]+content=["']([^"']+)["'][^>]+(?:property|name)=["']${property}["'][^>]*>`, "i"); return html.match(re)?.[1] || ""; };
    const title = getMeta("og:title") || reverseMeta("og:title") || getMeta("twitter:title") || reverseMeta("twitter:title") || html.match(/<title[^>]*>([^<]+)<\/title>/i)?.[1]?.trim() || "";
    const image = getMeta("og:image") || reverseMeta("og:image") || getMeta("twitter:image") || reverseMeta("twitter:image") || "";
    return new Response(JSON.stringify({ title: title.replace(/\s+/g, " ").trim(), image }), { headers: { ...cors, "Content-Type": "application/json" } });
  } catch (error) { return new Response(JSON.stringify({ error: error.message || "无法读取网页资料" }), { status: 400, headers: { ...cors, "Content-Type": "application/json" } }); }
});
