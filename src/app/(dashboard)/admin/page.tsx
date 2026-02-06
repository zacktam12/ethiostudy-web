import RoleGuard from "@/features/auth/components/RoleGuard";

export default function AdminPage() {
  return (
    <RoleGuard allowedRoles={['ADMIN']}>
      <div className="p-6">
        <h1 className="text-3xl font-bold mb-4">Admin Dashboard</h1>
        <p>Welcome, only admins can see this content.</p>
        <button className="bg-red-600 text-white px-4 py-2 rounded mt-4">
          Manage Users
        </button>
        <button className="bg-blue-600 text-white px-4 py-2 rounded mt-2 ml-2">
          Approve Courses
        </button>
      </div>
    </RoleGuard>
  );
}
