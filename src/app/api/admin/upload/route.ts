import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { logAudit } from "@/lib/audit";
import fs from "fs/promises";
import path from "path";

const ALLOWED_ROLES = ["SUPER_ADMIN", "CONTENT_MANAGER", "OPERATIONS_ADMIN"];
const ALLOWED_IMAGE_EXT = new Set([".jpg", ".jpeg", ".png", ".webp", ".gif"]);
const ALLOWED_VIDEO_EXT = new Set([".mp4", ".webm", ".mov"]);
const MAX_FILE_SIZE = 25 * 1024 * 1024; // 25MB

export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!ALLOWED_ROLES.includes(user.roleName)) {
    return NextResponse.json({ error: "Forbidden: Insufficient permissions" }, { status: 403 });
  }

  try {
    const formData = await req.formData();
    const file = formData.get("file");

    if (!file || !(file instanceof File)) {
      return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
    }

    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        { error: "File too large. Maximum size is 25MB." },
        { status: 400 }
      );
    }

    const ext = path.extname(file.name).toLowerCase();
    const isImage = ALLOWED_IMAGE_EXT.has(ext);
    const isVideo = ALLOWED_VIDEO_EXT.has(ext);

    if (!isImage && !isVideo) {
      return NextResponse.json(
        {
          error:
            "Unsupported file type. Allowed images: jpg, jpeg, png, webp, gif. Allowed videos: mp4, webm, mov.",
        },
        { status: 400 }
      );
    }

    const safeBase = path
      .basename(file.name, ext)
      .toLowerCase()
      .replace(/[^a-z0-9-_]+/g, "-")
      .slice(0, 40);
    const filename = `${Date.now()}-${safeBase || "media"}${ext}`;

    const uploadsDir = path.join(process.cwd(), "uploads");
    await fs.mkdir(uploadsDir, { recursive: true });

    const buffer = Buffer.from(await file.arrayBuffer());
    await fs.writeFile(path.join(uploadsDir, filename), buffer);

    const url = `/api/media/${filename}`;

    await logAudit({
      userId: user.userId,
      userName: user.name,
      action: "CREATE",
      module: "CMS",
      recordId: filename,
      details: { type: isVideo ? "video" : "image", size: file.size, url },
    });

    return NextResponse.json({
      success: true,
      url,
      type: isVideo ? "video" : "image",
      filename,
    });
  } catch (error) {
    console.error("Upload error:", error);
    return NextResponse.json({ error: "Failed to upload media file" }, { status: 500 });
  }
}
