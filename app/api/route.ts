import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    status: "success",
    message: "SmartPOS CRM API is active.",
    version: "1.0.0",
    timestamp: new Date().toISOString(),
  });
}
