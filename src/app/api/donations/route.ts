import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { generateSecureToken } from "@/lib/utils";
import { logAudit } from "@/lib/audit";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      amount,
      campaignId,
      donorName,
      donorEmail,
      donorPhone,
      donorPan,
      donorAddress,
      paymentMode = "GATEWAY",
    } = body;

    if (!amount || amount <= 0 || !donorName || !donorEmail || !donorPhone) {
      return NextResponse.json(
        { error: "Please provide valid donor details and an amount." },
        { status: 400 }
      );
    }

    // 1. Generate unique public reference and receipt number
    const publicRef = generateSecureToken("GRP-DON");
    const receiptNumber = `REC-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;

    // 2. Find or Create Contact in CRM (PRD Section 13 automation)
    let contact = await prisma.contact.findUnique({
      where: { email: donorEmail.toLowerCase().trim() },
    });

    if (!contact) {
      contact = await prisma.contact.create({
        data: {
          name: donorName.trim(),
          email: donorEmail.toLowerCase().trim(),
          phone: donorPhone.trim(),
          type: "DONOR",
          notes: `First donation: ${amount} INR for ${campaignId ? "Campaign" : "General Fund"}`,
        },
      });
    }

    // 3. Create Donation record (In sandbox mode, auto-confirm as SUCCESSFUL with simulated gateway payment id)
    const isSandbox = process.env.NEXT_PUBLIC_GATEWAY_MODE !== "live";
    const gatewayPaymentId = `pay_sim_${Date.now()}_${Math.floor(Math.random() * 1000)}`;

    const donation = await prisma.donation.create({
      data: {
        publicRef,
        campaignId: campaignId || null,
        contactId: contact.id,
        donorName: donorName.trim(),
        donorEmail: donorEmail.toLowerCase().trim(),
        donorPhone: donorPhone.trim(),
        donorPan: donorPan?.trim() || null,
        donorAddress: donorAddress?.trim() || null,
        amount: parseFloat(amount),
        currency: "INR",
        status: isSandbox ? "SUCCESSFUL" : "INITIATED",
        paymentMode,
        gatewayOrderId: `order_${Date.now()}`,
        gatewayPaymentId: isSandbox ? gatewayPaymentId : null,
        receiptNumber: isSandbox ? receiptNumber : null,
      },
      include: {
        campaign: true,
      },
    });

    // 4. Create CRM activity & task if needed
    await prisma.crmActivity.create({
      data: {
        contactId: contact.id,
        type: "NOTE",
        description: `Verified donation of ₹${amount} received via ${paymentMode}. Ref: ${publicRef}`,
        performedBy: "Payment Gateway Engine",
      },
    });

    // 5. Audit log
    await logAudit({
      userName: donorName,
      action: "CREATE",
      module: "DONATIONS",
      recordId: donation.id,
      details: {
        amount,
        campaignId,
        publicRef,
        status: donation.status,
      },
    });

    return NextResponse.json({
      success: true,
      donation: {
        id: donation.id,
        publicRef: donation.publicRef,
        amount: donation.amount,
        status: donation.status,
        receiptNumber: donation.receiptNumber,
        campaignTitle: donation.campaign?.title || "General Fund",
        donorName: donation.donorName,
        createdAt: donation.createdAt,
      },
    });
  } catch (error: any) {
    console.error("Donation processing error:", error);
    return NextResponse.json(
      { error: "Internal server error while processing donation." },
      { status: 500 }
    );
  }
}

