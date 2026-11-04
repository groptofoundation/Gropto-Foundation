"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { SessionPayload } from "@/lib/auth";
import {
  LayoutDashboard,
  FileText,
  HeartHandshake,
  Heart,
  Users2,
  Award,
  Building2,
  BarChart3,
  UserCheck,
  ShieldAlert,
  Settings,
  LogOut,
  FolderKanban,
  CheckCircle2,
} from "lucide-react";

interface AdminSidebarProps {
  user: SessionPayload | null;
}

export default function AdminSidebar({ user }: AdminSidebarProps) {
  const pathname = usePathname();

  if (!user) return null;

  const role = user.roleName;

  // Determine visibility per PRD Section 15
  const canAccess = (requiredRoles: string[]) => {
    if (role === "SUPER_ADMIN") return true;
    return requiredRoles.includes(role);
  };

  const navItems = [
    {
      title: "Dashboard",
      href: "/admin",
      icon: LayoutDashboard,
      allowed: true,
    },
    {
      title: "Website CMS",
      href: "/admin/cms",
      icon: FileText,
      allowed: canAccess(["CONTENT_MANAGER"]),
    },
    {
      title: "Programmes & Projects",
      href: "/admin/programmes",
      icon: FolderKanban,
      allowed: canAccess(["OPERATIONS_ADMIN"]),
    },
    {
      title: "Campaigns & Goals",
      href: "/admin/campaigns",
      icon: Heart,
      allowed: canAccess(["FINANCE_MANAGER"]),
    },
    {
      title: "Donations & Receipts",
      href: "/admin/donations",
      icon: HeartHandshake,
      allowed: canAccess(["FINANCE_MANAGER"]),
    },
    {
      title: "CRM Leads & Pipeline",
      href: "/admin/crm",
      icon: Users2,
      allowed: canAccess(["CRM_VOLUNTEER_MANAGER"]),
    },
    {
      title: "Volunteers & Interns",
      href: "/admin/volunteers",
      icon: UserCheck,
      allowed: canAccess(["CRM_VOLUNTEER_MANAGER", "OPERATIONS_ADMIN"]),
    },
    {
      title: "Certificates (Tamper-Proof)",
      href: "/admin/certificates",
      icon: Award,
      allowed: canAccess(["CRM_VOLUNTEER_MANAGER"]),
    },
    {
      title: "CSR & Institutional",
      href: "/admin/csr",
      icon: Building2,
      allowed: canAccess(["CRM_VOLUNTEER_MANAGER"]),
    },
    {
      title: "Impact & Evidence",
      href: "/admin/impact",
      icon: BarChart3,
      allowed: canAccess(["OPERATIONS_ADMIN"]),
    },
    {
      title: "Users & Roles (5 Profiles)",
      href: "/admin/users",
      icon: ShieldAlert,
      allowed: canAccess([]), // Super admin only
    },
    {
      title: "Audit Trail",
      href: "/admin/audit",
      icon: CheckCircle2,
      allowed: canAccess([]), // Super admin only
    },
    {
      title: "Settings & Gateway",
      href: "/admin/settings",
      icon: Settings,
      allowed: canAccess([]), // Super admin only
    },
  ];

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    window.location.href = "/admin/login";
  };

  return (
    <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col shrink-0 min-h-screen border-r border-slate-800">
      {/* Brand Header */}
      <div className="p-5 border-b border-slate-800 flex items-center justify-between">
        <Link href="/admin" className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-brand-500 flex items-center justify-center text-white font-black text-base shadow-md">
            G
          </div>
          <div>
            <div className="font-extrabold text-white text-base tracking-tight leading-none">
              gropto<span className="text-brand-500">.</span>admin
            </div>
            <div className="text-[10px] font-bold uppercase tracking-wider text-brand-400 mt-0.5">
              Control Panel v2.0
            </div>
          </div>
        </Link>
      </div>

      {/* User Role Badge */}
      <div className="p-4 mx-3 my-3 rounded-xl bg-slate-800/70 border border-slate-700/50">
        <div className="text-xs text-slate-400">Signed in as:</div>
        <div className="text-sm font-bold text-white truncate">{user.name}</div>
        <div className="mt-1 inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-brand-500/20 text-brand-300 text-[11px] font-semibold border border-brand-500/30">
          {user.roleLabel}
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 px-3 space-y-1 overflow-y-auto py-2">
        {navItems
          .filter((item) => item.allowed)
          .map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-colors ${
                  isActive
                    ? "bg-brand-500 text-white shadow-md shadow-brand-500/20"
                    : "text-slate-400 hover:text-white hover:bg-slate-800/60"
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className="truncate">{item.title}</span>
              </Link>
            );
          })}
      </nav>

      {/* Bottom Logout & View Public Site */}
      <div className="p-4 border-t border-slate-800 space-y-2">
        <Link
          href="/"
          target="_blank"
          className="w-full flex items-center justify-center gap-2 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-300 transition-colors"
        >
          <span>View Public Site ↗</span>
        </Link>
        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-semibold text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-colors"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
}

