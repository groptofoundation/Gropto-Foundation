import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { logAudit } from "@/lib/audit";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      opportunityId,
      applicantName,
      email,
      phone,
      skills,
      availability,
      preferredLocation,
      notes,
    } = body;

    if (!applicantName || !email || !phone) {
      return NextResponse.json(
        { error: "Name, email, and phone are required." },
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
          name: applicantName.trim(),
          email: email.toLowerCase().trim(),
          phone: phone.trim(),
          type: "VOLUNTEER",
          notes: `Volunteer application for location: ${preferredLocation || "Not specified"}`,
        },
      });
    }

    // 2. Create Volunteer Application
    const application = await prisma.volunteerApplication.create({
      data: {
        opportunityId: opportunityId || null,
        applicantName: applicantName.trim(),
        email: email.toLowerCase().trim(),
        phone: phone.trim(),
        skills: skills || "General Support",
        availability: availability || "Flexible",
        preferredLocation: preferredLocation || "Delhi NCR",
        notes: notes || null,
        stage: "NEW",
      },
    });

    // 3. Create CRM Lead for Coordinator
    await prisma.crmLead.create({
      data: {
        contactId: contact.id,
        title: `Volunteer Application: ${applicantName} (${skills || "General"})`,
        source: "VOLUNTEER_FORM",
        stage: "NEW",
        priority: "MEDIUM",
        notes: `Availability: ${availability}. Location: ${preferredLocation}.`,
      },
    });

    // 4. Log CRM activity
    await prisma.crmActivity.create({
      data: {
        contactId: contact.id,
        type: "NOTE",
        description: `Submitted volunteer application for ${preferredLocation}.`,
        performedBy: "Website Application Form",
      },
    });

    // 5. Audit Log
    await logAudit({
      userName: applicantName,
      action: "CREATE",
      module: "VOLUNTEERS",
      recordId: application.id,
      details: { email, phone, location: preferredLocation },
    });

    return NextResponse.json({
      success: true,
      message: "Application submitted successfully! Our volunteer coordinator will reach out shortly.",
      applicationId: application.id,
    });
  } catch (error) {
    console.error("Volunteer form error:", error);
    return NextResponse.json(
      { error: "Failed to submit application. Please try again." },
      { status: 500 }
    );
  }
}

