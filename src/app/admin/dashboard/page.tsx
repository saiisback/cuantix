import Link from "next/link";

export default function AdminDashboard() {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>
      <Link href="/admin/tests" className="bg-blue-500 text-white px-4 py-2 rounded">
        Manage Tests
      </Link>
    </div>
  );
}
