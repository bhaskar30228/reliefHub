import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json();

    if (!email || !password) {
      return NextResponse.json({ message: "Missing fields" }, { status: 400 });
    }

    // MOCK SIGNUP SUCCESS
    console.log("Mocking successful signup for:", email);

    const res = NextResponse.json({ message: "Registration successful" }, { status: 201 });
    res.cookies.set("auth", "mock_user_id_" + Date.now().toString(), {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      path: "/",
    });

    return res;
  } catch (error) {
    console.error("Signup error:", error);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}
