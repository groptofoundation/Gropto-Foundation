import { getCurrentUser } from "@/lib/auth";
import AdminSidebar from "@/components/AdminSidebar";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getCurrentUser();

  return (
    <div className="h-screen w-screen overflow-hidden bg-white flex text-gray-900 antialiased selection:bg-orange-100 selection:text-orange-900">
      {user && <AdminSidebar user={user} />}
      <main className="flex-1 h-screen overflow-y-auto bg-white min-w-0 scroll-smooth">
        {children}
      </main>
    </div>
  );
}
