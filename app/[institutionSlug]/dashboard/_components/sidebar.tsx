"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import WorkspaceSwitcher from "@/components/workspace-switcher";
import {
  Building2,
  Users,
  Bell,
  BarChart3,
  Settings,
  LayoutDashboard,
  GraduationCap,
  MessageSquare,
  FileText,
} from "lucide-react";

interface SidebarProps {
  institutionSlug: string;
}

const navigation = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Users", href: "/users", icon: Users },
  { name: "Notifications", href: "/notifications", icon: Bell },
  { name: "Departments", href: "/departments", icon: GraduationCap },
  { name: "Analytics", href: "/analytics", icon: BarChart3 },
  { name: "Messages", href: "/messages", icon: MessageSquare },
  { name: "Reports", href: "/reports", icon: FileText },
];

export default function Sidebar({ institutionSlug }: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-white border-r flex flex-col">
      <div className="p-4 border-b">
        <WorkspaceSwitcher
          currentInstitution={{
            id: institutionSlug,
            name: "Harvard University",
            slug: institutionSlug,
            primaryColor: "#3B82F6",
          }}
        />
      </div>
      <nav className="flex-1 p-4 space-y-1">
        {navigation.map((item) => {
          const isActive = pathname === `/${institutionSlug}${item.href}`;
          return (
            <Link key={item.name} href={`/${institutionSlug}${item.href}`}>
              <Button
                variant={isActive ? "secondary" : "ghost"}
                className={cn(
                  "w-full justify-start gap-3",
                  isActive && "bg-blue-50 text-blue-700"
                )}
              >
                <item.icon className="w-4 h-4" />
                {item.name}
              </Button>
            </Link>
          );
        })}
      </nav>
      <div className="p-4 border-t">
        <Link href={`/${institutionSlug}/settings`}>
          <Button variant="ghost" className="w-full justify-start gap-3">
            <Settings className="w-4 h-4" />
            Settings
          </Button>
        </Link>
      </div>
    </aside>
  );
}