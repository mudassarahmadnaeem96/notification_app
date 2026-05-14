"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Building2, Lock, Mail, ArrowRight, Loader2, Eye, EyeOff } from "lucide-react";

interface PageProps {
  params: { institutionSlug: string };
}

// Mock institution data - in production, this would come from the database
const mockInstitution = {
  name: "Harvard University",
  slug: "harvard",
  logoUrl: null,
  primaryColor: "#3B82F6",
  secondaryColor: "#10B981",
  loginBackgroundUrl: null,
};

export default function InstitutionLoginPage({ params }: PageProps) {
  const { institutionSlug } = params;
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });
  const [error, setError] = useState("");

  // In a real app, we'd fetch the institution by slug
  // For now, use the mock data
  const institution = {
    ...mockInstitution,
    slug: institutionSlug,
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    // Simulate login
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // For demo purposes, accept any credentials
    if (formData.username && formData.password) {
      router.push(`/dashboard/${institutionSlug}`);
    } else {
      setError("Invalid username or password");
    }

    setIsLoading(false);
  };

  const primaryColor = institution.primaryColor || "#3B82F6";
  const secondaryColor = institution.secondaryColor || "#10B981";

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4"
      style={{
        background: institution.loginBackgroundUrl
          ? `url(${institution.loginBackgroundUrl}) center/cover no-repeat`
          : `linear-gradient(135deg, ${primaryColor}15 0%, ${secondaryColor}15 100%), #f8fafc`,
      }}
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 pattern-dots opacity-30" />

      <div className="relative w-full max-w-md">
        {/* Back to Platform */}
        <Link
          href="/"
          className="flex items-center gap-2 text-sm text-slate-600 hover:text-slate-900 mb-6 transition-colors"
        >
          <ArrowRight className="w-4 h-4 rotate-180" />
          Back to Platform
        </Link>

        {/* Institution Logo & Name */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg"
              style={{ backgroundColor: primaryColor }}
            >
              <Building2 className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-2xl font-bold text-slate-900">{institution.name}</h1>
          <p className="text-slate-500 mt-1">Sign in to your workspace</p>
        </div>

        {/* Login Card */}
        <Card className="glass shadow-glass">
          <CardContent className="p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid gap-2">
                <Label htmlFor="username">Username</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <Input
                    id="username"
                    type="text"
                    placeholder="Enter your username"
                    className="pl-10"
                    value={formData.username}
                    onChange={(e) =>
                      setFormData({ ...formData, username: e.target.value })
                    }
                    required
                  />
                </div>
              </div>

              <div className="grid gap-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password">Password</Label>
                  <Link
                    href={`/${institutionSlug}/forgot-password`}
                    className="text-sm text-slate-500 hover:text-slate-900"
                  >
                    Forgot password?
                  </Link>
                </div>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    className="pl-10 pr-10"
                    value={formData.password}
                    onChange={(e) =>
                      setFormData({ ...formData, password: e.target.value })
                    }
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              {error && (
                <div className="p-3 rounded-lg bg-red-50 border border-red-200">
                  <p className="text-sm text-red-600">{error}</p>
                </div>
              )}

              <Button
                type="submit"
                className="w-full gap-2"
                style={{ backgroundColor: primaryColor }}
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Signing in...
                  </>
                ) : (
                  <>
                    Sign In
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Security Notice */}
        <div className="mt-6 text-center">
          <p className="text-xs text-slate-500">
            <Lock className="w-3 h-3 inline mr-1" />
            Secured with 256-bit SSL encryption
          </p>
        </div>

        {/* Switch Institution */}
        <div className="mt-8 text-center">
          <Link
            href="/"
            className="text-sm text-slate-500 hover:text-slate-900"
          >
            Switch to a different institution
          </Link>
        </div>
      </div>
    </div>
  );
}