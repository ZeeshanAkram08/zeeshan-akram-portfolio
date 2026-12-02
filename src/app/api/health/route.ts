import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

/** Used by the Docker HEALTHCHECK. */
export function GET() {
  return NextResponse.json({ status: "ok" });
}
