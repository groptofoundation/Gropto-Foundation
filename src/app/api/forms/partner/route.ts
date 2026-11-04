import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { logAudit } from "@/lib/audit";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      orgName,
      contactPerson,
      designation,
      email,
      phone,
      sector,
      interestArea,
      budgetBand,
      message,
    } = body;

    if (!orgName || !contactPerson || !email || !phone) {
      return NextResponse.json(
        { error: "Organization name, contact person, email and phone are required." },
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
          name: contactPerson.trim(),
          email: email.toLowerCase().trim(),
          phone: phone.trim(),
          organization: orgName.trim(),
          type: "CSR",
          notes: `Corporate enquiry: ${interestArea} | Budget: ${budgetBand}`,
        },
      });
    }

    // 2. Create Partner Enquiry record
    const enquiry = await prisma.partnerEnquiry.create({
      data: {
        orgName: orgName.trim(),
        contactPerson: contactPerson.trim(),
        designation: designation || null,
        email: email.toLowerCase().trim(),
        phone: phone.trim(),
        sector: sector || "Corporate CSR",
        interestArea: interestArea || "General",
        budgetBand: budgetBand || "5-25 Lakhs",
        message: message || "Enquiry received via website.",
        status: "NEW",
      },
    });

    // 3. Create CRM Lead in Pipeline (PRD Section 11 & 13)
    await prisma.crmLead.create({
      data: {
        contactId: contact.id,
        title: `CSR Lead: ${orgName} (${interestArea})`,
        source: "CSR_FORM",
        stage: "NEW",
        priority: "HIGH",
        notes: `Designation: ${designation}. Interest Area: ${interestArea}. Indicative Budget: ${budgetBand}. Message: ${message}`,
      },
    });

    // 4. Log CRM activity
    await prisma.crmActivity.create({
      data: {
        contactId: contact.id,
        type: "NOTE",
        description: `CSR partnership enquiry submitted for ${orgName}.`,
        performedBy: "Website CSR Form",
      },
    });

    // 5. Audit Log
    await logAudit({
      userName: contactPerson,
      action: "CREATE",
      module: "CRM",
      recordId: enquiry.id,
      details: { orgName, sector, budgetBand },
    });

    return NextResponse.json({
      success: true,
      message: "CSR partnership enquiry submitted successfully. Our partnerships team will connect within 24 hours.",
    });
  } catch (error) {
    console.error("Partner form error:", error);
    return NextResponse.json(
      { error: "Failed to submit partnership enquiry." },
      { status: 500 }
    );
  }
}

