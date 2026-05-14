import { redirect } from "next/navigation";
import { getAuthCookie, verifyToken } from "@/lib/auth";
import Sidebar from "./_components/sidebar";
import Header from "./_components/header";

export default async function SuperAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const token = await getAuthCookie();

  if (!token) {
    redirect("/login");
  }

  const payload = verifyToken(token);

  if (!payload || payload.role !== "SUPER_ADMIN") {
    redirect("/login");
  }

  return (
    <div className="flex h-screen bg-slate-50">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto p-6">
          {children}
        </main>
      </div>
    </div>
  );
}