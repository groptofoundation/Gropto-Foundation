import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { logAudit } from "@/lib/audit";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      name,
      email,
      phone,
      occasion,
      preferredDate,
      packageChosen,
      customMessage,
    } = body;

    if (!name || !email || !phone || !packageChosen) {
      return NextResponse.json(
        { error: "Name, email, phone, and package selection are required." },
        { status: 400 }
      );
    }

    // 1. Find or create Contact in CRM
    let contact = await prisma.contact.findUnique({
      where: { email: email.toLowerCase().trim() },
    });

    if (!contact) {
      contact = await prisma.contact.create({
        data: {
          name: name.trim(),
          email: email.toLowerCase().trim(),
          phone: phone.trim(),
          type: "DONOR",
          notes: `Celebrate with Us enquiry: ${occasion} on ${preferredDate} (${packageChosen})`,
        },
      });
    }

    // 2. Create CRM Lead in Pipeline
    await prisma.crmLead.create({
      data: {
        contactId: contact.id,
        title: `Celebration Sponsorship: ${name} (${occasion})`,
        source: "WEBSITE_FORM",
        stage: "NEW",
        priority: "HIGH",
        notes: `Occasion: ${occasion}. Preferred Date: ${preferredDate}. Package: ${packageChosen}. Message: ${customMessage}`,
      },
    });

    // 3. Log CRM activity
    await prisma.crmActivity.create({
      data: {
        contactId: contact.id,
        type: "NOTE",
        description: `Sponsorship request for ${occasion} on ${preferredDate}. Package: ${packageChosen}`,
        performedBy: "Celebrate With Us Form",
      },
    });

    // 4. Audit Log
    await logAudit({
      userName: name,
      action: "CREATE",
      module: "DONATIONS",
      details: { occasion, preferredDate, packageChosen },
    });

    return NextResponse.json({
      success: true,
      message: "Celebration booking request submitted! Our community manager will confirm dates with you.",
    });
  } catch (error) {
    console.error("Celebrate form error:", error);
    return NextResponse.json(
      { error: "Failed to submit celebration request." },
      { status: 500 }
    );
  }
}

