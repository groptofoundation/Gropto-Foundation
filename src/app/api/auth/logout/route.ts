import { NextResponse } from "next/server";
import { getCurrentUser, TOKEN_COOKIE_NAME } from "@/lib/auth";
import { logAudit } from "@/lib/audit";

export async function POST() {
  try {
    const user = await getCurrentUser();
    if (user) {
      await logAudit({
        userId: user.userId,
        userName: user.name,
        action: "LOGOUT",
        module: "AUTH",
      });
    }

    const response = NextResponse.json({ success: true, message: "Logged out." });
    response.cookies.delete(TOKEN_COOKIE_NAME);
    return response;
  } catch (error) {
    return NextResponse.json({ error: "Logout failed" }, { status: 500 });
  }
}

