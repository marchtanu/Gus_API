import { NextResponse } from "next/server";
import { addFeeling, getFeelings } from "@/lib/db";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*", // 🔴 change to specific domain if using cookies
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
};

export async function OPTIONS() {
  return new NextResponse(null, {
    status: 200,
    headers: corsHeaders,
  });
}

export async function GET() {
  const feelings = getFeelings();
  return NextResponse.json(
    { feelings },
    { headers: corsHeaders }
  );
}

export async function POST(request: Request) {
  try {
    const { feeling } = await request.json();

    if (!feeling || typeof feeling !== "string") {
      return NextResponse.json(
        { error: "Invalid feeling" },
        { status: 400, headers: corsHeaders }
      );
    }

    const updatedFeelings = addFeeling(feeling);

    return NextResponse.json(
      { feelings: updatedFeelings },
      { status: 201, headers: corsHeaders }
    );
  } catch {
    return NextResponse.json(
      { error: "Failed to add feeling" },
      { status: 500, headers: corsHeaders }
    );
  }
}
