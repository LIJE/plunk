import { NextResponse } from 'next/server';

/**
 * This install has no public site: Plunk's own marketing and legal pages answer 404 on every hostname,
 * along with their Markdown versions, API routes and llms.txt. The pages stay in the tree so that
 * upstream merges don't conflict. The /discord redirect in next.config.js runs before this.
 */
export function middleware() {
  return new NextResponse('Not found', {
    status: 404,
    headers: { 'Content-Type': 'text/plain', 'X-Robots-Tag': 'noindex, nofollow' },
  });
}

export const config = {
  matcher: ['/((?!_next/|assets/|favicon/|favicon\\.ico$).*)'],
};
