import { prisma } from "./prisma";

export async function logAudit({
  userId,
  userName,
  action,
  module,
  recordId,
  details,
  ipAddress,
}: {
  userId?: string;
  userName: string;
  action: "LOGIN" | "LOGOUT" | "CREATE" | "UPDATE" | "DELETE" | "EXPORT" | "REFUND" | "STATUS_CHANGE";
  module: "AUTH" | "CMS" | "CAMPAIGNS" | "DONATIONS" | "CRM" | "VOLUNTEERS" | "USERS" | "SETTINGS";
  recordId?: string;
  details?: Record<string, any>;
  ipAddress?: string;
}) {
  try {
    await prisma.auditLog.create({
      data: {
        userId: userId || null,
        userName,
        action,
        module,
        recordId: recordId || null,
        details: details ? JSON.stringify(details) : null,
        ipAddress: ipAddress || "127.0.0.1",
      },
    });
  } catch (error) {
    console.error("Failed to create audit log:", error);
  }
}

