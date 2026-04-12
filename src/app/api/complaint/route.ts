import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { name, location, disasterType, description } = await req.json();

    // Validation
    if (!name || !location || !disasterType || !description) {
      return NextResponse.json(
        { message: "All fields are required" },
        { status: 400 }
      );
    }

    // MOCK DB SAVE SUCCESS
    console.log("Mocking successful DB save for Complaint:", { name, location, disasterType });

    return NextResponse.json(
      { message: "Complaint submitted successfully" },
      { status: 201 }
    );
  } catch (error) {
    console.error("Complaint API Error:", error);
    return NextResponse.json(
      { message: "Server error while submitting complaint" },
      { status: 500 }
    );
  }
}
