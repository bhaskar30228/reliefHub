import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Complaint from "@/models/Complaints";

export async function POST(req: Request) {
  try {
    await connectDB();

    const { name, location, disasterType, description } = await req.json();

    // Validation
    if (!name || !location || !disasterType || !description) {
      return NextResponse.json(
        { message: "All fields are required" },
        { status: 400 }
      );
    }

    // SAVE TO DB
    await Complaint.create({
      name,
      location,
      disasterType,
      description,
    });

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
