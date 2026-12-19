// Serves Arc-2048 at philbuchanon.com/arc2048 (see wrangler.jsonc for routes).
import HTML from '../index.html';

export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (url.pathname !== '/arc2048' && url.pathname !== '/arc2048/') {
      return Response.redirect(url.origin + '/arc2048', 302);
    }
    return new Response(HTML, {
      headers: {
        'content-type': 'text/html; charset=utf-8',
        'cache-control': 'public, max-age=300',
        'x-content-type-options': 'nosniff'
      }
    });
  }
};
