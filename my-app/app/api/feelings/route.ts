import { NextResponse } from "next/server";
import { addFeeling, getFeelings, removeFeeling, removeFeeling } from "@/lib/db";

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

export async function DELETE(request: Request) {
  try {
    const { feeling, me } = await request.json();
    if (!me || me !== "March") return NextResponse.json({ error: "Hell nah bro" }, { status: 401 });
    if (!feeling || typeof feeling !== "string") {
      return NextResponse.json({ error: "Invalid feeling" }, { status: 400 });
    }
    const updatedFeelings = removeFeeling(feeling);
    return NextResponse.json({ feelings: updatedFeelings }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to remove feeling" },
      { status: 500 },
    );
  }
}
