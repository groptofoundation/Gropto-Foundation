"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Lock,
  CheckCircle2,
  XCircle,
  Plus,
  Edit2,
  Trash2,
  X,
  Search,
  Eye,
  EyeOff,
  AlertTriangle,
  UserPlus,
} from "lucide-react";

interface RoleItem {
  id: string;
  name: string;
  label: string;
  description: string;
}

interface UserItem {
  id: string;
  name: string;
  email: string;
  roleId: string;
  status: string;
  role: RoleItem;
}

interface UsersManagerProps {
  initialUsers: UserItem[];
  roles: RoleItem[];
  currentUserId: string;
}

export default function UsersManager({
  initialUsers,
  roles,
  currentUserId,
}: UsersManagerProps) {
  const router = useRouter();
  const [users, setUsers] = useState<UserItem[]>(initialUsers);
  const [searchQuery, setSearchQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState("ALL");

  // Create / Edit Modal
  const [showUserModal, setShowUserModal] = useState(false);
  const [editingUser, setEditingUser] = useState<UserItem | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    roleId: roles[0]?.id || "",
    status: "ACTIVE",
  });

  // Delete Confirmation Modal
  const [deletingUser, setDeletingUser] = useState<UserItem | null>(null);
  const [deleteError, setDeleteError] = useState("");
  const [deleting, setDeleting] = useState(false);

  const reloadUsers = async () => {
    const res = await fetch("/api/admin/users");
    const data = await res.json();
    if (res.ok && data.users) {
      setUsers(data.users);
    }
  };

  const openCreateModal = () => {
    setEditingUser(null);
    setFormError("");
    setShowPassword(false);
    setForm({
      name: "",
      email: "",
      password: "",
      roleId: roles[0]?.id || "",
      status: "ACTIVE",
    });
    setShowUserModal(true);
  };

  const openEditModal = (u: UserItem) => {
    setEditingUser(u);
    setFormError("");
    setShowPassword(false);
    setForm({
      name: u.name,
      email: u.email,
      password: "",
      roleId: u.roleId,
      status: u.status,
    });
    setShowUserModal(true);
  };

  const handleSaveUser = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");
    setSubmitting(true);

    try {
      const method = editingUser ? "PUT" : "POST";
      const payload = editingUser ? { id: editingUser.id, ...form } : form;

      const res = await fetch("/api/admin/users", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) {
        setFormError(data.error || "Operation failed.");
        return;
      }

      setShowUserModal(false);
      await reloadUsers();
      router.refresh();
    } catch {
      setFormError("Network error while saving user.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteUser = async () => {
    if (!deletingUser) return;
    setDeleteError("");
    setDeleting(true);

    try {
      const res = await fetch(`/api/admin/users?id=${encodeURIComponent(deletingUser.id)}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (!res.ok) {
        setDeleteError(data.error || "Failed to delete user.");
        return;
      }

      setDeletingUser(null);
      await reloadUsers();
    } catch {
      setDeleteError("Network error while deleting user.");
    } finally {
      setDeleting(false);
    }
  };

  const filteredUsers = users.filter((u) => {
    const matchesRole = roleFilter === "ALL" || u.roleId === roleFilter;
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      u.name.toLowerCase().includes(q) ||
      u.email.toLowerCase().includes(q) ||
      u.role.label.toLowerCase().includes(q);
    return matchesRole && matchesSearch;
  });

  const selectedRole = roles.find((r) => r.id === form.roleId);

  return (
    <div className="min-h-full flex flex-col bg-white text-gray-900">
      {/* Header - Sticky */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-gray-200 px-6 sm:px-10 pt-6 pb-4 space-y-4 shadow-2xs">
        <div className="max-w-7xl mx-auto w-full flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="text-xs uppercase font-extrabold tracking-wider text-[#EB5425]">
              Access Control & RBAC (PRD Section 15)
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-0.5">
              Users & Role Profiles ({users.length})
            </h1>
            <p className="text-xs text-gray-500 mt-0.5">
              Create, update, deactivate, or delete staff accounts • Strict backend route enforcement
            </p>
          </div>

          <button
            onClick={openCreateModal}
            className="inline-flex items-center gap-2 bg-[#EB5425] hover:bg-[#d44317] text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-sm transition-all shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Add New User</span>
          </button>
        </div>

        {/* Search & Role Filter */}
        <div className="max-w-7xl mx-auto w-full flex flex-col sm:flex-row items-center justify-between gap-3 pt-1">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name, email or role..."
              className="w-full rounded-xl bg-white border border-gray-200 pl-10 pr-4 py-2 text-xs text-gray-900 focus:border-[#EB5425] focus:ring-[#EB5425]"
            />
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              className="w-full sm:w-auto rounded-xl bg-white border border-gray-200 px-3 py-2 text-xs font-bold text-gray-700 focus:border-[#EB5425]"
            >
              <option value="ALL">All Role Profiles ({users.length})</option>
              {roles.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </header>

      {/* Scrollable Content */}
      <div className="flex-1 px-6 sm:px-10 py-6 max-w-7xl w-full mx-auto space-y-6">
        {/* Users Table */}
        <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-gray-700">
              <thead className="text-[11px] uppercase tracking-wider text-gray-500 bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="py-3 px-5">Staff Member</th>
                  <th className="py-3 px-5">Role Profile</th>
                  <th className="py-3 px-5">Functional Scope (PRD Section 15)</th>
                  <th className="py-3 px-5">Account Status</th>
                  <th className="py-3 px-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 font-medium">
                {filteredUsers.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="text-center py-10 text-gray-400">
                      No staff accounts match your filter.
                    </td>
                  </tr>
                ) : (
                  filteredUsers.map((u) => {
                    const isSelf = u.id === currentUserId;
                    return (
                      <tr key={u.id} className="hover:bg-orange-50/20">
                        <td className="py-4 px-5">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-gray-900 text-sm">{u.name}</span>
                            {isSelf && (
                              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
                                You
                              </span>
                            )}
                          </div>
                          <div className="text-gray-500 font-mono text-[11px] mt-0.5">
                            {u.email}
                          </div>
                        </td>

                        <td className="py-4 px-5">
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-orange-50 text-[#EB5425] border border-orange-200 font-bold text-xs whitespace-nowrap">
                            <Lock className="w-3 h-3 text-[#EB5425]" />
                            <span>{u.role.label}</span>
                          </span>
                        </td>

                        <td className="py-4 px-5 max-w-md">
                          <div className="text-gray-600 leading-relaxed text-xs">
                            {u.role.description}
                          </div>
                        </td>

                        <td className="py-4 px-5">
                          {u.status === "ACTIVE" ? (
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold border border-emerald-200">
                              <CheckCircle2 className="w-3 h-3" />
                              <span>ACTIVE</span>
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-gray-100 text-gray-600 text-[10px] font-bold border border-gray-200">
                              <XCircle className="w-3 h-3" />
                              <span>INACTIVE</span>
                            </span>
                          )}
                        </td>

                        <td className="py-4 px-5 text-right">
                          <div className="inline-flex items-center justify-end gap-1.5">
                            <button
                              onClick={() => openEditModal(u)}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold text-gray-600 hover:text-[#EB5425] hover:bg-orange-50 border border-gray-200 transition-colors"
                              title="Edit User"
                            >
                              <Edit2 className="w-3.5 h-3.5" />
                              <span>Edit</span>
                            </button>

                            {!isSelf && (
                              <button
                                onClick={() => {
                                  setDeleteError("");
                                  setDeletingUser(u);
                                }}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold text-red-600 hover:text-red-700 hover:bg-red-50 border border-red-200 transition-colors"
                                title="Delete User"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                                <span>Delete</span>
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Create / Edit User Modal */}
      {showUserModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-5 shadow-2xl border border-gray-200 animate-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <div className="flex items-center gap-2">
                <UserPlus className="w-5 h-5 text-[#EB5425]" />
                <h3 className="font-extrabold text-base text-gray-900">
                  {editingUser ? "Update Staff User" : "Create New Staff User"}
                </h3>
              </div>
              <button
                onClick={() => setShowUserModal(false)}
                className="text-gray-400 hover:text-gray-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {formError && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold">
                {formError}
              </div>
            )}

            <form onSubmit={handleSaveUser} className="space-y-4 text-xs">
              <div>
                <label className="block text-gray-700 font-bold mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g. Neha Kapoor"
                  className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-gray-900 focus:border-[#EB5425]"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-bold mb-1">
                  Official Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="name@groptofoundation.org"
                  className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-gray-900 focus:border-[#EB5425]"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-bold mb-1">
                  {editingUser ? "New Password (optional)" : "Password *"}
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    required={!editingUser}
                    minLength={editingUser && !form.password ? undefined : 6}
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                    placeholder={
                      editingUser
                        ? "Leave blank to keep existing password"
                        : "Minimum 6 characters"
                    }
                    className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 pr-10 text-gray-900 focus:border-[#EB5425]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-gray-700 font-bold mb-1">Role Profile *</label>
                  <select
                    required
                    value={form.roleId}
                    onChange={(e) => setForm({ ...form, roleId: e.target.value })}
                    disabled={editingUser?.id === currentUserId}
                    className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-gray-900 disabled:bg-gray-100"
                  >
                    {roles.map((r) => (
                      <option key={r.id} value={r.id}>
                        {r.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-gray-700 font-bold mb-1">Account Status</label>
                  <select
                    value={form.status}
                    onChange={(e) => setForm({ ...form, status: e.target.value })}
                    disabled={editingUser?.id === currentUserId}
                    className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-gray-900 disabled:bg-gray-100"
                  >
                    <option value="ACTIVE">ACTIVE</option>
                    <option value="INACTIVE">INACTIVE</option>
                  </select>
                </div>
              </div>

              {selectedRole && (
                <div className="p-3 rounded-xl bg-orange-50/70 border border-orange-200/80 text-[11px] text-gray-700">
                  <span className="font-bold text-[#EB5425]">Role Scope: </span>
                  {selectedRole.description}
                </div>
              )}

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowUserModal(false)}
                  className="px-4 py-2 text-gray-600 hover:text-gray-900 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="bg-[#EB5425] hover:bg-[#d44317] disabled:opacity-60 text-white font-bold px-5 py-2.5 rounded-xl shadow-sm"
                >
                  {submitting
                    ? "Saving..."
                    : editingUser
                    ? "Update User"
                    : "Create User"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deletingUser && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 space-y-4 shadow-2xl border border-gray-200 animate-in zoom-in-95">
            <div className="flex items-center gap-3 text-red-600">
              <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center shrink-0">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-extrabold text-base text-gray-900">Delete Staff Account</h3>
                <p className="text-xs text-gray-500">This action cannot be undone.</p>
              </div>
            </div>

            {deleteError && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold">
                {deleteError}
              </div>
            )}

            <p className="text-xs text-gray-600 leading-relaxed">
              Are you sure you want to permanently delete{" "}
              <strong className="text-gray-900">{deletingUser.name}</strong> (
              <span className="font-mono text-gray-800">{deletingUser.email}</span>)? Their
              audit logs will remain preserved for compliance.
            </p>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setDeletingUser(null)}
                className="px-4 py-2 text-xs font-semibold text-gray-600 hover:text-gray-900"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDeleteUser}
                disabled={deleting}
                className="bg-red-600 hover:bg-red-700 disabled:opacity-60 text-white font-bold text-xs px-5 py-2.5 rounded-xl"
              >
                {deleting ? "Deleting..." : "Confirm Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
