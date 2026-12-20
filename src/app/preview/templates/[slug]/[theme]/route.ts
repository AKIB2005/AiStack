import { CDN_CACHE } from "@/lib/cdn";
import { templateHtml } from "@/lib/template-file";

/** A template page for previews (card thumbnails, the item page and "Open full preview"). The theme segment is ignored. */
export async function GET(_req: Request, { params }: RouteContext<"/preview/templates/[slug]/[theme]">) {
  const html = await templateHtml((await params).slug);
  if (html == null) return new Response("Not found", { status: 404 });
  return new Response(withStorageShim(html), { headers: { "Content-Type": "text/html; charset=utf-8", ...CDN_CACHE } });
}

/**
 * Previews run in a sandboxed iframe without same-origin access, where reading
 * localStorage throws and stops scripts that remember a theme or menu state.
 * Give such pages an in-memory stand-in (downloads are served unchanged).
 */
const STORAGE_SHIM =
  "<script>try{window.localStorage}catch(e){var m={};var s={getItem:function(k){return k in m?m[k]:null},setItem:function(k,v){m[k]=String(v)},removeItem:function(k){delete m[k]},clear:function(){m={}},key:function(i){return Object.keys(m)[i]||null},get length(){return Object.keys(m).length}};try{Object.defineProperty(window,'localStorage',{value:s,configurable:true});Object.defineProperty(window,'sessionStorage',{value:s,configurable:true})}catch(_){}}</script>";

function withStorageShim(html: string) {
  return /<head[^>]*>/i.test(html) ? html.replace(/<head[^>]*>/i, (m) => m + STORAGE_SHIM) : STORAGE_SHIM + html;
}
