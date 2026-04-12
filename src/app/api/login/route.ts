import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { email, password } = await req.json();

  if (!email || !password) {
    return NextResponse.json({ message: "Missing fields" }, { status: 400 });
  }

  // MOCK LOGIN SUCCESS
  console.log("Mocking successful login for:", email);

  const res = NextResponse.json({ message: "Success" });
  res.cookies.set("auth", "mock_user_id_" + Date.now().toString(), {
    httpOnly: true,
    secure: true,
    path: "/",
  });

  return res;
}
