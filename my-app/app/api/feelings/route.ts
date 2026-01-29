import { NextResponse } from "next/server";
import { addFeeling, getFeelings } from "@/lib/db";

export async function GET() {
  const feelings = getFeelings();
  return NextResponse.json({ feelings });
}

export async function POST(request: Request) {
  try {
    const { feeling } = await request.json();
    if (!feeling || typeof feeling !== "string") {
      return NextResponse.json({ error: "Invalid feeling" }, { status: 400 });
    }
    const updatedFeelings = addFeeling(feeling);
    return NextResponse.json({ feelings: updatedFeelings }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to add feeling" },
      { status: 500 },
    );
  }
}
