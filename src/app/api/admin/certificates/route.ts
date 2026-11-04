import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { generateSecureToken } from "@/lib/utils";
import { logAudit } from "@/lib/audit";

export async function GET() {
  try {
    const certificates = await prisma.certificate.findMany({
      include: {
        application: true,
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({ certificates });
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch certificates" }, { status: 500 });
  }
}

// Issue Certificate
export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const { applicationId, recipientName, roleTitle, programmeName, hoursServed } = body;

    // Generate unique, non-sequential token (PRD Section 10)
    const token = generateSecureToken("GRP-CRT");

    const cert = await prisma.certificate.create({
      data: {
        token,
        applicationId: applicationId || null,
        recipientName: recipientName.trim(),
        roleTitle: roleTitle || "Community Volunteer",
        programmeName: programmeName || "Gropto Community Action",
        hoursServed: parseFloat(hoursServed) || 24,
        status: "ISSUED",
        issuedByName: `${user.name} (${user.roleLabel})`,
      },
    });

    // Update application stage if linked
    if (applicationId) {
      await prisma.volunteerApplication.update({
        where: { id: applicationId },
        data: { stage: "APPROVED", hoursServed: parseFloat(hoursServed) || 24 },
      });
    }

    await logAudit({
      userId: user.userId,
      userName: user.name,
      action: "CREATE",
      module: "VOLUNTEERS",
      recordId: cert.id,
      details: { token, recipientName, hoursServed },
    });

    return NextResponse.json({ success: true, certificate: cert });
  } catch (error) {
    console.error("Issue certificate error:", error);
    return NextResponse.json({ error: "Failed to issue certificate" }, { status: 500 });
  }
}

// Revoke Certificate
export async function PATCH(req: Request) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { certificateId, reason } = await req.json();

    const cert = await prisma.certificate.update({
      where: { id: certificateId },
      data: {
        status: "REVOKED",
        revokeReason: reason || "Administrative compliance revocation",
        revokedAt: new Date(),
      },
    });

    await logAudit({
      userId: user.userId,
      userName: user.name,
      action: "STATUS_CHANGE",
      module: "VOLUNTEERS",
      recordId: certificateId,
      details: { action: "REVOKE", token: cert.token, reason },
    });

    return NextResponse.json({ success: true, certificate: cert });
  } catch (error) {
    return NextResponse.json({ error: "Failed to revoke certificate" }, { status: 500 });
  }
}

