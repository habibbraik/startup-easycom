import NextAuth from "next-auth";
import authConfig from "./auth.config";
import { NextResponse } from 'next/server';

import { DEFAULT_LOGIN_REDIRECT,apiAuthPrefix, authRouts, publicRoutes } from "./routes";

const { auth } = NextAuth(authConfig);
export default auth(async (req) => {
    const { nextUrl } = req;
    const isLoggedIn = !!req.auth;
    const isApiAuthRoute = nextUrl.pathname.startsWith(apiAuthPrefix);
    const isAuthRoute = authRouts.includes(nextUrl.pathname);
    const isPublicRoute = publicRoutes.includes(nextUrl.pathname);
    const url = req.nextUrl
    const searchParams = url.searchParams.toString()
    let hostname = req.headers

    const pathWithSearchParams = `${url.pathname}${
      searchParams.length > 0 ? `?${searchParams}` : ''
    }`

    //if subdomain exists
    const customSubDomain = hostname
      .get('host')
      ?.split(`${process.env.NEXT_PUBLIC_DOMAIN}`)
      .filter(Boolean)[0]

      // if (customSubDomain) {
      //   return NextResponse.rewrite(
      //     new URL(`/${customSubDomain}${pathWithSearchParams}`, req.url)
      //   )
      // }


    if (isApiAuthRoute) {
        return NextResponse.next();
    }

    if (isAuthRoute) {
        if (isLoggedIn) {
            return NextResponse.redirect(new URL(DEFAULT_LOGIN_REDIRECT, nextUrl));
        }
        return NextResponse.next();
    }

    if (!isLoggedIn && !isPublicRoute) {
        let callbackUrl = nextUrl.pathname;
        if(nextUrl.search) {
            callbackUrl += nextUrl.search
        }

        const encodedCallbackUrl = encodeURIComponent(callbackUrl);

        // return NextResponse.redirect(new URL(`/auth/register?callbackUrl=${encodedCallbackUrl}`, nextUrl));
    }

    return NextResponse.next();
}) as any; // Temp


// Optionally, don't invoke Middleware on some paths
export const config = {
  matcher: [ '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    // Always run for API routes
    '/(api|trpc)(.*)',],
}


  //   import NextAuth from "next-auth";
  //     import authConfig from "./auth.config";
  //     import { NextResponse } from 'next/server';

  //     import { DEFAULT_LOGIN_REDIRECT,apiAuthPrefix, authRouts, publicRoutes } from "./routes";

  //     const { auth } = NextAuth(authConfig);

  //     // const protectedRoutes = [
  //     //   '/dashboard',
  //     //   '/api/payment',
  //     //   '/callback',
  //     //   '/auth/register',
  //     //   '/auth/register2',
  //     //   '/auth/login',
  //     //   '/'
  //     // ];

  //     export default auth(async (req) => {
  //         const { nextUrl } = req;

  //         const isLoggedIn = !!req.auth;
  //         console.log(isLoggedIn)
  //         const isApiAuthRoute = nextUrl.pathname.startsWith(apiAuthPrefix);
  //         const isAuthRoute = authRouts.includes(nextUrl.pathname);
  //         const isPublicRoute = publicRoutes.includes(nextUrl.pathname);
  //         const url = req.nextUrl
  //         const searchParams = url.searchParams.toString()
  //         let hostname = req.headers

  //         const pathWithSearchParams = `${url.pathname}${
  //           searchParams.length > 0 ? `?${searchParams}` : ''
  //         }`

  //         //if subdomain exists
  //         const customSubDomain = hostname
  //           .get('host')
  //           ?.split(`${process.env.NEXT_PUBLIC_DOMAIN}`)
  //           .filter(Boolean)[0]

  //         if (customSubDomain) {
  //           return NextResponse.rewrite(
  //             new URL(`/${customSubDomain}${pathWithSearchParams}`, req.url)
  //           )
  //         }


  //         if (isApiAuthRoute) {
  //             return NextResponse.next();
  //         }

  //         if (isAuthRoute) {
  //             if (isLoggedIn) {
  //                 return NextResponse.redirect(new URL(DEFAULT_LOGIN_REDIRECT, nextUrl));
  //             }
  //             return NextResponse.next();
  //         }

  //         // Routes that are protected
  // // const isProtected = protectedRoutes.some((route) =>
  // //   nextUrl.pathname.startsWith(route)
  // // );

  //           // if (!isLoggedIn && (isProtected || !isPublicRoute)) {
  //             if (!isLoggedIn && (!isPublicRoute)) {
  //             let callbackUrl = nextUrl.pathname;
  //             if(nextUrl.search) {
  //                 callbackUrl += nextUrl.search
  //             }

  //             const encodedCallbackUrl = encodeURIComponent(callbackUrl);

  //             return NextResponse.redirect(new URL(`/auth/register2?callbackUrl=${encodedCallbackUrl}`, nextUrl));
  //         }

  //         return NextResponse.next();
  //     }) as any; // Temp


  //     // Optionally, don't invoke Middleware on some paths
  //     export const config = {
  //       matcher: [ '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
  //         // Always run for API routes
  //         '/(api|trpc)(.*)',],
  //     }

