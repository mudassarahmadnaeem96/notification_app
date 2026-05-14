"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Building2, Search, Check, ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";

interface Institution {
  id: string;
  name: string;
  slug: string;
  logoUrl?: string | null;
  primaryColor: string;
}

interface WorkspaceSwitcherProps {
  currentInstitution?: Institution;
}

const recentInstitutions: Institution[] = [
  { id: "1", name: "Harvard University", slug: "harvard", primaryColor: "#3B82F6" },
  { id: "2", name: "MIT", slug: "mit", primaryColor: "#8B5CF6" },
  { id: "3", name: "Stanford", slug: "stanford", primaryColor: "#EC4899" },
];

export default function WorkspaceSwitcher({ currentInstitution }: WorkspaceSwitcherProps) {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");

  const filteredInstitutions = recentInstitutions.filter((inst) =>
    inst.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSwitch = (slug: string) => {
    router.push(`/${slug}/dashboard`);
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="flex items-center gap-3 px-3 py-2">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{
              backgroundColor: currentInstitution?.primaryColor || "#3B82F6",
            }}
          >
            <Building2 className="w-4 h-4 text-white" />
          </div>
          <div className="text-left hidden md:block">
            <p className="text-sm font-medium text-slate-900">
              {currentInstitution?.name || "Select Workspace"}
            </p>
            <p className="text-xs text-slate-500">
              {currentInstitution?.slug || "Switch institution"}
            </p>
          </div>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-80">
        <DropdownMenuLabel className="px-4 py-3">
          <p className="font-medium text-slate-900">Switch Workspace</p>
          <p className="text-xs text-slate-500 mt-1">
            Select an institution to switch to
          </p>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />

        {/* Search */}
        <div className="px-4 py-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <Input
              placeholder="Search institutions..."
              className="pl-9"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {/* Recent */}
        <div className="px-4 py-2">
          <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">
            Recent
          </p>
        </div>

        {filteredInstitutions.map((inst) => (
          <DropdownMenuItem
            key={inst.id}
            className="px-4 py-3 cursor-pointer"
            onClick={() => handleSwitch(inst.slug)}
          >
            <div className="flex items-center gap-3">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: inst.primaryColor }}
              >
                <Building2 className="w-4 h-4 text-white" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-slate-900">{inst.name}</p>
                <p className="text-xs text-slate-500">{inst.slug}</p>
              </div>
              {currentInstitution?.id === inst.id && (
                <Check className="w-4 h-4 text-emerald-500" />
              )}
            </div>
          </DropdownMenuItem>
        ))}

        <DropdownMenuSeparator />

        {/* All Institutions */}
        <DropdownMenuItem className="px-4 py-3 cursor-pointer">
          <div className="flex items-center gap-3 text-slate-600">
            <ExternalLink className="w-4 h-4" />
            <p className="text-sm">View all institutions</p>
          </div>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}