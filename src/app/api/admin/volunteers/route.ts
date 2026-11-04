import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { logAudit } from "@/lib/audit";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const type = searchParams.get("type");

  try {
    if (type === "opportunities") {
      const opportunities = await prisma.volunteerOpportunity.findMany({
        where: { status: "OPEN" },
      });
      return NextResponse.json({ opportunities });
    }

    const applications = await prisma.volunteerApplication.findMany({
      include: {
        opportunity: true,
        certificate: true,
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({ applications });
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch volunteer applications" }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { applicationId, stage, hoursServed, notes } = await req.json();

    const updated = await prisma.volunteerApplication.update({
      where: { id: applicationId },
      data: {
        stage: stage || undefined,
        hoursServed: hoursServed !== undefined ? parseFloat(hoursServed) : undefined,
        notes: notes !== undefined ? notes : undefined,
      },
    });

    await logAudit({
      userId: user.userId,
      userName: user.name,
      action: "UPDATE",
      module: "VOLUNTEERS",
      recordId: applicationId,
      details: { stage, hoursServed },
    });

    return NextResponse.json({ success: true, application: updated });
  } catch (error) {
    return NextResponse.json({ error: "Failed to update application" }, { status: 500 });
  }
}

