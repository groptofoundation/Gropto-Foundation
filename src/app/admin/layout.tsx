import { getCurrentUser } from "@/lib/auth";
import AdminSidebar from "@/components/AdminSidebar";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getCurrentUser();

  // If viewing login page, render children directly without sidebar
  return (
    <div className="min-h-screen bg-slate-950 flex text-slate-100">
      {user && <AdminSidebar user={user} />}
      <div className="flex-1 flex flex-col min-w-0 bg-slate-900 overflow-y-auto">
        {children}
      </div>
    </div>
  );
}

