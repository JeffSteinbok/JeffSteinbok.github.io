const GH_PAGES_PREFIXES = ['/niimbot-labeler', '/puppets'];

export async function onRequest(context) {
  const { request, env } = context;
  const url = new URL(request.url);
  const path = url.pathname;

  for (const prefix of GH_PAGES_PREFIXES) {
    if (path === prefix || path.startsWith(prefix + '/')) {
      return Response.redirect(
        `https://jeffsteinbok.github.io${path}${url.search}`,
        301
      );
    }
  }

  const assetRes = await env.ASSETS.fetch(request);
  if (assetRes.status !== 404) {
    return assetRes;
  }

  return Response.redirect(
    `https://photos.steinbok.net${path}${url.search}`,
    301
  );
}
