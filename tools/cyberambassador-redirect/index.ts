export default {
  fetch(request: Request): Response {
    const url = new URL(request.url);
    if (url.pathname === "/" || url.pathname === "/index.html") {
      const target = new URL("https://audreyt.org/");
      url.searchParams.forEach((v, k) => target.searchParams.set(k, v));
      if (!target.searchParams.has("lang")) target.searchParams.set("lang", "en");
      return Response.redirect(target.toString(), 301);
    }
    if (url.pathname === "/og-image.jpg") {
      return Response.redirect("https://audreyt.org/og-image-en.jpg", 301);
    }
    return Response.redirect(`https://audreyt.org${url.pathname}${url.search}`, 301);
  },
};
