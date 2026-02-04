import { NextResponse } from "next/server";
import { addFeeling, getFeelings } from "@/lib/db";

export async function GET() {
  const feelings = getFeelings();
  return NextResponse.json({ feelings });
}

export async function POST(request: Request) {
  request.setHeader('Access-Control-Allow-Origin', '*') // or specific domain
  request.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,DELETE,OPTIONS')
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
