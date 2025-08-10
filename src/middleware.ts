import { NextRequest, NextResponse } from "next/server";

import { getToken } from "next-auth/jwt";

// export default withAuth(
//   function middleware() {
//     return NextResponse.next();
//   },

//   {
//     callbacks: {
//       authorized: ({ token, req }) => {
//         const { pathname } = req.nextUrl;

//         // allow auth related routes
//         if (
//           token &&
//           (pathname.startsWith("/api/auth") ||
//             pathname === "/login" ||
//             pathname === "/register")
//         ) {
//           return true;
//         }

//         // public
//         if (pathname === "/") {
//           return true;
//         }

//         return NextResponse.redirect(new URL("/home", req.url));
//       },
//     },
//   }
// );

export async function middleware(request: NextRequest) {
  const token = await getToken({ req: request });
  const url = request.nextUrl;

  const isNotAuthenticatedPath =
    url.pathname.startsWith("/login") ||
    url.pathname.startsWith("/register") ||
    url.pathname.startsWith("/verify");

  const isPublicPath = url.pathname === "/dashboard";

  if (token && isNotAuthenticatedPath) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  if (!token && isPublicPath) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  // if (
  //   token &&
  //   (url.pathname.startsWith("/login") ||
  //     url.pathname.startsWith("/register") ||
  //     url.pathname.startsWith("/verify"))
  // ) {
  //   return NextResponse.redirect(new URL("/dashboard", request.url));
  // }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|public/).*)"],
};
