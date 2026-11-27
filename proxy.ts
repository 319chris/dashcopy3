import { NextRequest, NextResponse } from "next/server";
import { updateSession } from "@/lib/supabase/proxy";

const PROTECTED_PREFIXES = ["/dashboard", "/setup", "/admin" ];


export async function proxy(request: NextRequest){
	 const { response, user } = await updateSession(request);
	 const { pathname } = request.nextUrl;

	 const isProtected = PROTECTED_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),);

	 if(!user && isProtected ){
	 	const url = request.nextUrl.clone();
	 	url.pathname = "/sign_in";

	 	const redirectResponse = NextResponse.redirect(url);

	 	response.cookies.getAll().forEach((cookie) => {redirectResponse.cookies.set(cookie);})

	 	for(const header of ["cache-control", "expires", "pragma"]){
	 		const value = response.headers.get(header);
	 		if(value != null){
	 			redirectResponse.headers.set(header, value);
	 		}
	 	}

	 	return redirectResponse
	 }
	 return response
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)"],
};