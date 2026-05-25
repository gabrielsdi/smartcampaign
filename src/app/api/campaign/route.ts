import { mockCampaigns } from "@/app/utils/mocks/mockData";
import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({ data: mockCampaigns });
}
