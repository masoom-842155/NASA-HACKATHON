import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server';
import { NextResponse } from 'next/server';
import { UserService } from '@/lib/user-service';

// Define public routes that don't require authentication
const isPublicRoute = createRouteMatcher([
  '/',
  '/about',
  '/knowledge-graph',
  '/sign-in(.*)',
  '/sign-up(.*)',
  '/api/webhooks(.*)',
]);

export default clerkMiddleware(async (auth, req) => {
  try {
    // Skip middleware for API routes and static files
    if (req.nextUrl.pathname.startsWith('/api/') || 
        req.nextUrl.pathname.startsWith('/_next/') ||
        req.nextUrl.pathname.includes('.')) {
      return NextResponse.next();
    }

    // Check if route is public
    if (isPublicRoute(req)) {
      return NextResponse.next();
    }

    // Get user authentication status
    const { userId } = await auth();
    
    if (!userId) {
      console.log('User not authenticated, redirecting to sign-in');
      const signInUrl = new URL('/sign-in', req.url);
      return NextResponse.redirect(signInUrl);
    }

    // For protected routes, ensure user exists in database
    // This is handled by the UserInitializer component on the client side
    // to avoid blocking the middleware
    
    return NextResponse.next();
  } catch (error) {
    console.error('Clerk middleware error:', error);
    
    // For API routes, return JSON error
    if (req.nextUrl.pathname.startsWith('/api/')) {
      return NextResponse.json(
        { 
          error: 'Authentication error', 
          message: 'There was an issue with authentication. Please try again.' 
        },
        { status: 500 }
      );
    }
    
    // For page routes, redirect to sign-in
    const signInUrl = new URL('/sign-in', req.url);
    return NextResponse.redirect(signInUrl);
  }
});

export const config = {
  // Protects all routes, including api/trpc.
  // See https://clerk.com/docs/references/nextjs/clerk-middleware
  // for more information about configuring your Middleware
  matcher: ['/((?!.+\\.[\\w]+$|_next).*)', '/', '/(api|trpc)(.*)'],
};
