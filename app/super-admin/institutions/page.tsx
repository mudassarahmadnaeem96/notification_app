import { Suspense } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./_components/table";
import { Building2, Plus, Search, MoreHorizontal, Eye, Pencil, Trash2, PauseCircle, ExternalLink } from "lucide-react";
import Link from "next/link";

const mockInstitutions = [
  {
    id: "1",
    name: "Harvard University",
    code: "HARVARD",
    slug: "harvard",
    logoUrl: null,
    status: "ACTIVE",
    totalUsers: 4521,
    totalNotifications: 1234,
    createdAt: "2024-01-15",
  },
  {
    id: "2",
    name: "Massachusetts Institute of Technology",
    code: "MIT",
    slug: "mit",
    logoUrl: null,
    status: "ACTIVE",
    totalUsers: 3842,
    totalNotifications: 987,
    createdAt: "2024-02-20",
  },
  {
    id: "3",
    name: "Stanford University",
    code: "STANFORD",
    slug: "stanford",
    logoUrl: null,
    status: "ACTIVE",
    totalUsers: 3102,
    totalNotifications: 756,
    createdAt: "2024-03-10",
  },
  {
    id: "4",
    name: "Yale University",
    code: "YALE",
    slug: "yale",
    logoUrl: null,
    status: "ACTIVE",
    totalUsers: 2891,
    totalNotifications: 543,
    createdAt: "2024-04-05",
  },
  {
    id: "5",
    name: "Princeton University",
    code: "PRINCETON",
    slug: "princeton",
    logoUrl: null,
    status: "SUSPENDED",
    totalUsers: 2156,
    totalNotifications: 321,
    createdAt: "2024-05-12",
  },
  {
    id: "6",
    name: "Columbia University",
    code: "COLUMBIA",
    slug: "columbia",
    logoUrl: null,
    status: "PENDING",
    totalUsers: 0,
    totalNotifications: 0,
    createdAt: "2024-06-01",
  },
];

function getStatusBadge(status: string) {
  switch (status) {
    case "ACTIVE":
      return <Badge variant="success">Active</Badge>;
    case "SUSPENDED":
      return <Badge variant="warning">Suspended</Badge>;
    case "PENDING":
      return <Badge variant="info">Pending</Badge>;
    case "ARCHIVED":
      return <Badge variant="secondary">Archived</Badge>;
    default:
      return <Badge>{status}</Badge>;
  }
}

export default function InstitutionsPage() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Institutions</h1>
          <p className="text-slate-500 mt-1">
            Manage all registered institutions and workspaces
          </p>
        </div>
        <Link href="/super-admin/institutions/new">
          <Button className="gap-2">
            <Plus className="w-4 h-4" />
            Add Institution
          </Button>
        </Link>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <Input
                placeholder="Search by name, code, or slug..."
                className="pl-10"
              />
            </div>
            <Select defaultValue="all">
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="ACTIVE">Active</SelectItem>
                <SelectItem value="SUSPENDED">Suspended</SelectItem>
                <SelectItem value="PENDING">Pending</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Table */}
      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Institution</TableHead>
              <TableHead>Code</TableHead>
              <TableHead>Slug</TableHead>
              <TableHead>Users</TableHead>
              <TableHead>Notifications</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Created</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockInstitutions.map((inst) => (
              <TableRow key={inst.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center">
                      <Building2 className="w-5 h-5 text-white" />
                    </div>
                    <span className="font-medium text-slate-900">
                      {inst.name}
                    </span>
                  </div>
                </TableCell>
                <TableCell className="font-mono text-sm">
                  {inst.code}
                </TableCell>
                <TableCell className="text-slate-500">{inst.slug}</TableCell>
                <TableCell>{inst.totalUsers.toLocaleString()}</TableCell>
                <TableCell>{inst.totalNotifications.toLocaleString()}</TableCell>
                <TableCell>{getStatusBadge(inst.status)}</TableCell>
                <TableCell className="text-slate-500">
                  {new Date(inst.createdAt).toLocaleDateString()}
                </TableCell>
                <TableCell className="text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <MoreHorizontal className="w-4 h-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>
                        <Eye className="w-4 h-4 mr-2" />
                        View Details
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Pencil className="w-4 h-4 mr-2" />
                        Edit
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <ExternalLink className="w-4 h-4 mr-2" />
                        Open Workspace
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem className="text-amber-600">
                        <PauseCircle className="w-4 h-4 mr-2" />
                        Suspend
                      </DropdownMenuItem>
                      <DropdownMenuItem className="text-red-600">
                        <Trash2 className="w-4 h-4 mr-2" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>

      {/* Pagination */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-500">
          Showing 1 to 6 of 24 institutions
        </p>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" disabled>
            Previous
          </Button>
          <Button variant="outline" size="sm">
            1
          </Button>
          <Button variant="outline" size="sm">
            2
          </Button>
          <Button variant="outline" size="sm">
            3
          </Button>
          <Button variant="outline" size="sm">
            Next
          </Button>
        </div>
      </div>
    </div>
  );
}