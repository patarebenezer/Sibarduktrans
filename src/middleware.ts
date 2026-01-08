import { NextRequest, NextResponse } from "next/server";
import { checkLogin, checkPermission } from "./utils/session";

export async function middleware(req: NextRequest) {
 const { pathname } = req.nextUrl;

 if (pathname.startsWith("/admin")) {
  const isLoggedIn = await checkLogin();

  if (!isLoggedIn) {
   return NextResponse.redirect(new URL("/login", req.url));
  }

  const permissions = await checkPermission();

  if (pathname.startsWith("/admin/master-transmigran/agama")) {
   const hasPermission = permissions.some(
    (permission: { code: string }) =>
     permission.code === "can_list_master_data_agama"
   );

   if (!hasPermission) {
    return NextResponse.redirect(new URL("/access-denied", req.url));
   }
  }
 }

 if (pathname === "/login") {
  const isLoggedIn = await checkLogin();
  if (isLoggedIn) {
   return NextResponse.redirect(new URL("/admin", req.url));
  }
 }

 return NextResponse.next();
}

export const config = {
 matcher: ["/admin/:path*", "/login"],
};
