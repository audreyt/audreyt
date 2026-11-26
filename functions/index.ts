interface PagesContext {
  request: Request;
  next: () => Promise<Response>;
}

const EN_TITLE = "Audrey Tang \u00b7 Cyber Ambassador";
const EN_DESC =
  "Taiwan's Cyber Ambassador and 2025 Right Livelihood Laureate. Oxford Distinguished Research Fellow and 2026\u201327 Carnegie Distinguished Fellow at Columbia SIPA's Institute of Global Politics.";
const EN_OG_DESC =
  "Right Livelihood Laureate \u00b7 2026\u201327 Carnegie Distinguished Fellow, Columbia SIPA \u00b7 Oxford Distinguished Research Fellow";

export async function onRequest(ctx: PagesContext): Promise<Response> {
  if (ctx.request.method !== "GET" && ctx.request.method !== "HEAD") {
    return ctx.next();
  }

  const url = new URL(ctx.request.url);
  if (url.hostname === "cyberambassador.tw" || url.hostname === "www.cyberambassador.tw") {
    return Response.redirect("https://audreyt.org/?lang=en", 301);
  }

  const lang = url.searchParams.get("lang");
  if (lang !== "en" && lang !== "en-GB") {
    return ctx.next();
  }

  const res = await ctx.next();
  const ctype = res.headers.get("content-type") || "";
  if (res.status !== 200 || !ctype.includes("text/html")) {
    return res;
  }

  return new HTMLRewriter()
    .on("head > title", {
      element(el) {
        el.setInnerContent(EN_TITLE);
      },
    })
    .on('meta[name="description"]', {
      element(el) {
        el.setAttribute("content", EN_DESC);
      },
    })
    .on('meta[property="og:title"], meta[name="twitter:title"]', {
      element(el) {
        el.setAttribute("content", EN_TITLE);
      },
    })
    .on('meta[property="og:description"], meta[name="twitter:description"]', {
      element(el) {
        el.setAttribute("content", EN_OG_DESC);
      },
    })
    .on('meta[property="og:site_name"]', {
      element(el) {
        el.setAttribute("content", "Audrey Tang");
      },
    })
    .on('meta[property="og:locale"]', {
      element(el) {
        el.setAttribute("content", "en_GB");
      },
    })
    .on('meta[property="og:locale:alternate"]', {
      element(el) {
        el.setAttribute("content", "zh_TW");
      },
    })
    .on('meta[property="og:url"]', {
      element(el) {
        el.setAttribute("content", "https://audreyt.org/?lang=en");
      },
    })
    .transform(res);
}
