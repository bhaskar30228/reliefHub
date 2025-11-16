import { NextResponse } from "next/server";

export function GET() {
  const res = NextResponse.json({ message: "Logged out" });

  res.cookies.set("auth", "", {
    httpOnly: true,
    secure: true,
    path: "/",
    expires: new Date(0), // delete cookie
  });

  return res;
}
