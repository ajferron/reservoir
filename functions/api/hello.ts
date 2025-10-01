interface Env {
  // Add your bindings here, e.g.:
  // DB: D1Database;
  // BUCKET: R2Bucket;
}

export const onRequest: PagesFunction<Env> = async (context) => {
  const { request, env } = context;

  return new Response(
    JSON.stringify({
      message: 'Hello from Cloudflare Pages Functions!',
      timestamp: new Date().toISOString(),
      url: request.url,
    }),
    {
      headers: {
        'Content-Type': 'application/json',
      },
    }
  );
};
