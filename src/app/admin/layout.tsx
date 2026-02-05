import AdminSidebar from "@/components/admin/Sidebar";
import AdminGuard from "@/components/auth/AdminGuard";

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <AdminGuard>
            <div className="flex min-h-screen bg-gray-50">
                <AdminSidebar />
                <main className="flex-1 overflow-auto">
                    {children}
                </main>
            </div>
        </AdminGuard>
    );
}
