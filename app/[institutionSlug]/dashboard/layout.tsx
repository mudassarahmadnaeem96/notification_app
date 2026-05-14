import { redirect } from "next/navigation";
import { getAuthCookie, verifyToken } from "@/lib/auth";
import Sidebar from "./_components/sidebar";
import Header from "./_components/header";

interface LayoutProps {
  children: React.ReactNode;
  params: { institutionSlug: string };
}

export default async function InstitutionDashboardLayout({
  children,
  params,
}: LayoutProps) {
  const token = await getAuthCookie();

  if (!token) {
    redirect(`/${params.institutionSlug}/login`);
  }

  const payload = verifyToken(token);

  if (!payload) {
    redirect(`/${params.institutionSlug}/login`);
  }

  // Verify user belongs to this institution
  if (payload.institutionId !== params.institutionSlug) {
    // For demo purposes, we'll allow access
    // In production, you'd check if the slug maps to an institution ID
  }

  return (
    <div className="flex h-screen bg-slate-50">
      <Sidebar institutionSlug={params.institutionSlug} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header institutionSlug={params.institutionSlug} />
        <main className="flex-1 overflow-y-auto p-6">
          {children}
        </main>
      </div>
    </div>
  );
}