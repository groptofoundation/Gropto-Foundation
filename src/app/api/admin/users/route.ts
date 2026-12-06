import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser, hashPassword, signToken, TOKEN_COOKIE_NAME } from "@/lib/auth";
import { logAudit } from "@/lib/audit";

export async function GET() {
  const currentUser = await getCurrentUser();
  if (!currentUser) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (currentUser.roleName !== "SUPER_ADMIN") {
    return NextResponse.json({ error: "Forbidden: Super Admin access required" }, { status: 403 });
  }

  try {
    const [users, roles] = await Promise.all([
      prisma.user.findMany({
        select: {
          id: true,
          name: true,
          email: true,
          roleId: true,
          status: true,
          createdAt: true,
          updatedAt: true,
          role: true,
        },
        orderBy: { createdAt: "asc" },
      }),
      prisma.role.findMany({
        orderBy: { createdAt: "asc" },
      }),
    ]);

    return NextResponse.json({ users, roles });
  } catch (error) {
    console.error("GET /api/admin/users error:", error);
    return NextResponse.json({ error: "Failed to load users" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  const currentUser = await getCurrentUser();
  if (!currentUser) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (currentUser.roleName !== "SUPER_ADMIN") {
    return NextResponse.json({ error: "Forbidden: Super Admin access required" }, { status: 403 });
  }

  try {
    const body = await req.json();
    const name = String(body.name || "").trim();
    const email = String(body.email || "").toLowerCase().trim();
    const password = String(body.password || "");
    const roleId = String(body.roleId || "").trim();
    const status = body.status === "INACTIVE" ? "INACTIVE" : "ACTIVE";

    if (!name || !email || !password || !roleId) {
      return NextResponse.json(
        { error: "Name, email, password, and role are required." },
        { status: 400 }
      );
    }

    if (password.length < 6) {
      return NextResponse.json(
        { error: "Password must be at least 6 characters long." },
        { status: 400 }
      );
    }

    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      return NextResponse.json(
        { error: "A user with this email address already exists." },
        { status: 400 }
      );
    }

    const role = await prisma.role.findUnique({ where: { id: roleId } });
    if (!role) {
      return NextResponse.json({ error: "Selected role not found." }, { status: 400 });
    }

    const created = await prisma.user.create({
      data: {
        name,
        email,
        passwordHash: hashPassword(password),
        roleId,
        status,
      },
      select: {
        id: true,
        name: true,
        email: true,
        roleId: true,
        status: true,
        createdAt: true,
        role: true,
      },
    });

    await logAudit({
      userId: currentUser.userId,
      userName: currentUser.name,
      action: "CREATE",
      module: "USERS",
      recordId: created.id,
      details: { name: created.name, email: created.email, role: role.name, status: created.status },
    });

    return NextResponse.json({ success: true, user: created }, { status: 201 });
  } catch (error) {
    console.error("POST /api/admin/users error:", error);
    return NextResponse.json({ error: "Failed to create user." }, { status: 500 });
  }
}

export async function PUT(req: Request) {
  const currentUser = await getCurrentUser();
  if (!currentUser) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (currentUser.roleName !== "SUPER_ADMIN") {
    return NextResponse.json({ error: "Forbidden: Super Admin access required" }, { status: 403 });
  }

  try {
    const body = await req.json();
    const id = String(body.id || "").trim();
    const name = String(body.name || "").trim();
    const email = String(body.email || "").toLowerCase().trim();
    const password = String(body.password || "");
    const roleId = String(body.roleId || "").trim();
    const status = body.status === "INACTIVE" ? "INACTIVE" : "ACTIVE";

    if (!id || !name || !email || !roleId) {
      return NextResponse.json(
        { error: "User ID, name, email, and role are required." },
        { status: 400 }
      );
    }

    const existingUser = await prisma.user.findUnique({
      where: { id },
      include: { role: true },
    });
    if (!existingUser) {
      return NextResponse.json({ error: "User not found." }, { status: 404 });
    }

    const role = await prisma.role.findUnique({ where: { id: roleId } });
    if (!role) {
      return NextResponse.json({ error: "Selected role not found." }, { status: 400 });
    }

    // Safety guard: Super Admin cannot deactivate or demote their own active session account
    if (id === currentUser.userId) {
      if (status !== "ACTIVE") {
        return NextResponse.json(
          { error: "You cannot deactivate your own Super Admin account." },
          { status: 400 }
        );
      }
      if (role.name !== "SUPER_ADMIN") {
        return NextResponse.json(
          { error: "You cannot remove Super Admin role from your own account." },
          { status: 400 }
        );
      }
    }

    if (email !== existingUser.email) {
      const emailTaken = await prisma.user.findUnique({ where: { email } });
      if (emailTaken) {
        return NextResponse.json(
          { error: "Another user is already registered with this email." },
          { status: 400 }
        );
      }
    }

    if (password && password.length < 6) {
      return NextResponse.json(
        { error: "New password must be at least 6 characters long." },
        { status: 400 }
      );
    }

    const updateData: {
      name: string;
      email: string;
      roleId: string;
      status: string;
      passwordHash?: string;
    } = {
      name,
      email,
      roleId,
      status,
    };

    if (password) {
      updateData.passwordHash = hashPassword(password);
    }

    const updated = await prisma.user.update({
      where: { id },
      data: updateData,
      select: {
        id: true,
        name: true,
        email: true,
        roleId: true,
        status: true,
        createdAt: true,
        role: true,
      },
    });

    await logAudit({
      userId: currentUser.userId,
      userName: currentUser.name,
      action: "UPDATE",
      module: "USERS",
      recordId: updated.id,
      details: {
        name: updated.name,
        email: updated.email,
        role: role.name,
        status: updated.status,
        passwordChanged: Boolean(password),
      },
    });

    const response = NextResponse.json({ success: true, user: updated });

    // If the signed-in Super Admin updated their own profile, refresh their session cookie
    if (updated.id === currentUser.userId) {
      const permissions = JSON.parse(role.permissions || "[]");
      const newToken = signToken({
        userId: updated.id,
        name: updated.name,
        email: updated.email,
        roleName: role.name,
        roleLabel: role.label,
        permissions,
      });

      response.cookies.set({
        name: TOKEN_COOKIE_NAME,
        value: newToken,
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60 * 24 * 7,
      });
    }

    return response;
  } catch (error) {
    console.error("PUT /api/admin/users error:", error);
    return NextResponse.json({ error: "Failed to update user." }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  const currentUser = await getCurrentUser();
  if (!currentUser) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (currentUser.roleName !== "SUPER_ADMIN") {
    return NextResponse.json({ error: "Forbidden: Super Admin access required" }, { status: 403 });
  }

  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ error: "User ID is required." }, { status: 400 });
    }

    if (id === currentUser.userId) {
      return NextResponse.json(
        { error: "You cannot delete your own currently signed-in Super Admin account." },
        { status: 400 }
      );
    }

    const existingUser = await prisma.user.findUnique({
      where: { id },
      include: { role: true },
    });
    if (!existingUser) {
      return NextResponse.json({ error: "User not found." }, { status: 404 });
    }

    await prisma.user.delete({ where: { id } });

    await logAudit({
      userId: currentUser.userId,
      userName: currentUser.name,
      action: "DELETE",
      module: "USERS",
      recordId: id,
      details: { name: existingUser.name, email: existingUser.email, role: existingUser.role.name },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("DELETE /api/admin/users error:", error);
    return NextResponse.json({ error: "Failed to delete user." }, { status: 500 });
  }
}
