import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { redirect } from "next/navigation";
import { ShieldAlert } from "lucide-react";
import UsersManager from "./UsersManager";

export const revalidate = 0;

export default async function AdminUsersPage() {
  const currentUser = await getCurrentUser();
  if (!currentUser) redirect("/admin/login");

  if (currentUser.roleName !== "SUPER_ADMIN") {
    return (
      <div className="min-h-full flex items-center justify-center p-6 bg-white text-gray-900">
        <div className="max-w-md w-full bg-white border border-red-200 rounded-2xl p-8 text-center space-y-3 shadow-sm">
          <div className="w-12 h-12 rounded-full bg-red-50 text-red-600 flex items-center justify-center mx-auto">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <h1 className="text-lg font-extrabold text-gray-900">Super Admin Access Required</h1>
          <p className="text-xs text-gray-500">
            Only Super Admin accounts are permitted to create, update, or delete staff users and role assignments.
          </p>
        </div>
      </div>
    );
  }

  const [users, roles] = await Promise.all([
    prisma.user.findMany({
      select: {
        id: true,
        name: true,
        email: true,
        roleId: true,
        status: true,
        role: {
          select: {
            id: true,
            name: true,
            label: true,
            description: true,
          },
        },
      },
      orderBy: { createdAt: "asc" },
    }),
    prisma.role.findMany({
      select: {
        id: true,
        name: true,
        label: true,
        description: true,
      },
      orderBy: { createdAt: "asc" },
    }),
  ]);

  return (
    <UsersManager
      initialUsers={users}
      roles={roles}
      currentUserId={currentUser.userId}
    />
  );
}
