"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Building2,
  User,
  Palette,
  CheckCircle,
  ArrowLeft,
  ArrowRight,
  Upload,
  Loader2,
} from "lucide-react";
import Link from "next/link";

const steps = [
  { id: 1, name: "Basic Information", icon: Building2 },
  { id: 2, name: "Branding", icon: Palette },
  { id: 3, name: "Admin Setup", icon: User },
  { id: 4, name: "Review & Confirm", icon: CheckCircle },
];

const colorPresets = [
  { name: "Blue", primary: "#3B82F6", secondary: "#10B981" },
  { name: "Purple", primary: "#8B5CF6", secondary: "#EC4899" },
  { name: "Indigo", primary: "#6366F1", secondary: "#14B8A6" },
  { name: "Emerald", primary: "#059669", secondary: "#F59E0B" },
  { name: "Rose", primary: "#F43F5E", secondary: "#8B5CF6" },
  { name: "Slate", primary: "#475569", secondary: "#06B6D4" },
];

export default function NewInstitutionPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    // Step 1: Basic Info
    institutionName: "",
    institutionCode: "",
    institutionSlug: "",
    // Step 2: Branding
    logoUrl: "",
    faviconUrl: "",
    loginBackgroundUrl: "",
    primaryColor: "#3B82F6",
    secondaryColor: "#10B981",
    // Step 3: Admin
    adminFirstName: "",
    adminLastName: "",
    adminEmail: "",
    adminUsername: "",
  });

  const updateFormData = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const generateSlug = () => {
    const slug = formData.institutionName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
    setFormData((prev) => ({ ...prev, institutionSlug: slug }));
  };

  const handleNext = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setIsSubmitting(false);
    // Redirect or show success
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href="/super-admin/institutions">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="w-4 h-4" />
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-bold text-slate-900">
            Create New Institution
          </h1>
          <p className="text-slate-500 mt-1">
            Set up a new institution workspace with branding and admin access
          </p>
        </div>
      </div>

      {/* Progress Steps */}
      <div className="flex items-center justify-between">
        {steps.map((step, index) => (
          <div key={step.id} className="flex items-center">
            <div
              className={`flex items-center gap-3 ${
                currentStep >= step.id
                  ? "text-blue-600"
                  : "text-slate-400"
              }`}
            >
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  currentStep >= step.id
                    ? "bg-blue-100"
                    : "bg-slate-100"
                }`}
              >
                <step.icon className="w-5 h-5" />
              </div>
              <span className="font-medium hidden md:inline">{step.name}</span>
            </div>
            {index < steps.length - 1 && (
              <div
                className={`w-12 lg:w-24 h-0.5 mx-2 ${
                  currentStep > step.id ? "bg-blue-500" : "bg-slate-200"
                }`}
              />
            )}
          </div>
        ))}
      </div>

      {/* Form Content */}
      <Card>
        <CardContent className="p-8">
          {/* Step 1: Basic Information */}
          {currentStep === 1 && (
            <div className="space-y-6 animate-fade-in">
              <div>
                <h2 className="text-xl font-semibold text-slate-900 mb-1">
                  Basic Information
                </h2>
                <p className="text-sm text-slate-500">
                  Enter the basic details about the institution
                </p>
              </div>
              <div className="grid gap-6">
                <div className="grid gap-2">
                  <Label htmlFor="institutionName">Institution Name</Label>
                  <Input
                    id="institutionName"
                    placeholder="e.g., Harvard University"
                    value={formData.institutionName}
                    onChange={(e) => updateFormData("institutionName", e.target.value)}
                    onBlur={generateSlug}
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="institutionCode">Institution Code</Label>
                    <Input
                      id="institutionCode"
                      placeholder="e.g., HARVARD"
                      value={formData.institutionCode}
                      onChange={(e) =>
                        updateFormData("institutionCode", e.target.value.toUpperCase())
                      }
                    />
                    <p className="text-xs text-slate-500">
                      Unique identifier for the institution
                    </p>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="institutionSlug">URL Slug</Label>
                    <Input
                      id="institutionSlug"
                      placeholder="e.g., harvard"
                      value={formData.institutionSlug}
                      onChange={(e) =>
                        updateFormData("institutionSlug", e.target.value.toLowerCase())
                      }
                    />
                    <p className="text-xs text-slate-500">
                      Used in URL: insticomm.com/harvard/login
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Branding */}
          {currentStep === 2 && (
            <div className="space-y-6 animate-fade-in">
              <div>
                <h2 className="text-xl font-semibold text-slate-900 mb-1">
                  Branding
                </h2>
                <p className="text-sm text-slate-500">
                  Customize the institution&apos;s visual identity
                </p>
              </div>

              {/* Color Presets */}
              <div className="grid gap-2">
                <Label>Color Presets</Label>
                <div className="flex flex-wrap gap-3">
                  {colorPresets.map((preset) => (
                    <button
                      key={preset.name}
                      type="button"
                      onClick={() => {
                        updateFormData("primaryColor", preset.primary);
                        updateFormData("secondaryColor", preset.secondary);
                      }}
                      className={`flex items-center gap-2 px-3 py-2 rounded-lg border-2 transition-all ${
                        formData.primaryColor === preset.primary
                          ? "border-blue-500 bg-blue-50"
                          : "border-slate-200 hover:border-slate-300"
                      }`}
                    >
                      <div
                        className="w-4 h-4 rounded-full"
                        style={{ backgroundColor: preset.primary }}
                      />
                      <div
                        className="w-4 h-4 rounded-full"
                        style={{ backgroundColor: preset.secondary }}
                      />
                      <span className="text-sm font-medium">{preset.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Custom Colors */}
              <div className="grid md:grid-cols-2 gap-6">
                <div className="grid gap-2">
                  <Label htmlFor="primaryColor">Primary Color</Label>
                  <div className="flex gap-3">
                    <Input
                      id="primaryColor"
                      type="color"
                      value={formData.primaryColor}
                      onChange={(e) => updateFormData("primaryColor", e.target.value)}
                      className="w-16 h-10 p-1"
                    />
                    <Input
                      value={formData.primaryColor}
                      onChange={(e) => updateFormData("primaryColor", e.target.value)}
                      className="flex-1"
                    />
                  </div>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="secondaryColor">Secondary Color</Label>
                  <div className="flex gap-3">
                    <Input
                      id="secondaryColor"
                      type="color"
                      value={formData.secondaryColor}
                      onChange={(e) => updateFormData("secondaryColor", e.target.value)}
                      className="w-16 h-10 p-1"
                    />
                    <Input
                      value={formData.secondaryColor}
                      onChange={(e) => updateFormData("secondaryColor", e.target.value)}
                      className="flex-1"
                    />
                  </div>
                </div>
              </div>

              {/* Preview */}
              <div className="grid gap-2">
                <Label>Preview</Label>
                <div
                  className="p-6 rounded-xl border"
                  style={{
                    backgroundColor: `${formData.primaryColor}10`,
                    borderColor: formData.primaryColor,
                  }}
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center"
                      style={{ backgroundColor: formData.primaryColor }}
                    >
                      <Building2 className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900">
                        {formData.institutionName || "Institution Name"}
                      </p>
                      <Badge
                        style={{
                          backgroundColor: formData.secondaryColor,
                        }}
                      >
                        Active
                      </Badge>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      style={{ backgroundColor: formData.primaryColor }}
                    >
                      Primary
                    </Button>
                    <Button
                      style={{
                        backgroundColor: formData.secondaryColor,
                        color: "white",
                      }}
                    >
                      Secondary
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Admin Setup */}
          {currentStep === 3 && (
            <div className="space-y-6 animate-fade-in">
              <div>
                <h2 className="text-xl font-semibold text-slate-900 mb-1">
                  Institution Admin
                </h2>
                <p className="text-sm text-slate-500">
                  Create the main admin account for this institution
                </p>
              </div>
              <div className="grid gap-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="adminFirstName">First Name</Label>
                    <Input
                      id="adminFirstName"
                      placeholder="John"
                      value={formData.adminFirstName}
                      onChange={(e) => updateFormData("adminFirstName", e.target.value)}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="adminLastName">Last Name</Label>
                    <Input
                      id="adminLastName"
                      placeholder="Doe"
                      value={formData.adminLastName}
                      onChange={(e) => updateFormData("adminLastName", e.target.value)}
                    />
                  </div>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="adminEmail">Email Address</Label>
                  <Input
                    id="adminEmail"
                    type="email"
                    placeholder="admin@harvard.edu"
                    value={formData.adminEmail}
                    onChange={(e) => updateFormData("adminEmail", e.target.value)}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="adminUsername">Username</Label>
                  <Input
                    id="adminUsername"
                    placeholder="admin_harvard"
                    value={formData.adminUsername}
                    onChange={(e) => updateFormData("adminUsername", e.target.value)}
                  />
                </div>
                <div className="p-4 rounded-lg bg-amber-50 border border-amber-200">
                  <p className="text-sm text-amber-800">
                    <strong>Note:</strong> A temporary password will be generated
                    and sent to the admin&apos;s email. The admin should change it
                    upon first login.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Step 4: Review & Confirm */}
          {currentStep === 4 && (
            <div className="space-y-6 animate-fade-in">
              <div>
                <h2 className="text-xl font-semibold text-slate-900 mb-1">
                  Review & Confirm
                </h2>
                <p className="text-sm text-slate-500">
                  Review all details before creating the institution
                </p>
              </div>

              <div className="space-y-4">
                <div className="p-4 rounded-lg border bg-slate-50">
                  <h3 className="font-medium text-slate-900 mb-3">
                    Basic Information
                  </h3>
                  <div className="grid md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-slate-500">Institution Name</p>
                      <p className="font-medium">{formData.institutionName}</p>
                    </div>
                    <div>
                      <p className="text-slate-500">Institution Code</p>
                      <p className="font-medium font-mono">{formData.institutionCode}</p>
                    </div>
                    <div>
                      <p className="text-slate-500">URL Slug</p>
                      <p className="font-medium">{formData.institutionSlug}</p>
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-lg border bg-slate-50">
                  <h3 className="font-medium text-slate-900 mb-3">Branding</h3>
                  <div className="flex items-center gap-4">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center"
                      style={{ backgroundColor: formData.primaryColor }}
                    >
                      <Building2 className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex gap-2">
                      <div
                        className="px-3 py-1 rounded text-sm text-white"
                        style={{ backgroundColor: formData.primaryColor }}
                      >
                        Primary
                      </div>
                      <div
                        className="px-3 py-1 rounded text-sm text-white"
                        style={{ backgroundColor: formData.secondaryColor }}
                      >
                        Secondary
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-lg border bg-slate-50">
                  <h3 className="font-medium text-slate-900 mb-3">Admin Account</h3>
                  <div className="grid md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-slate-500">Name</p>
                      <p className="font-medium">
                        {formData.adminFirstName} {formData.adminLastName}
                      </p>
                    </div>
                    <div>
                      <p className="text-slate-500">Email</p>
                      <p className="font-medium">{formData.adminEmail}</p>
                    </div>
                    <div>
                      <p className="text-slate-500">Username</p>
                      <p className="font-medium font-mono">{formData.adminUsername}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-lg bg-blue-50 border border-blue-200">
                <p className="text-sm text-blue-800">
                  By creating this institution, you agree to the terms and conditions.
                  The institution will be created with &quot;ACTIVE&quot; status and will
                  be immediately accessible.
                </p>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Navigation Buttons */}
      <div className="flex items-center justify-between">
        <Button
          variant="outline"
          onClick={handleBack}
          disabled={currentStep === 1}
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>
        {currentStep < 4 ? (
          <Button onClick={handleNext}>
            Next
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        ) : (
          <Button onClick={handleSubmit} disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Creating...
              </>
            ) : (
              <>
                <CheckCircle className="w-4 h-4 mr-2" />
                Create Institution
              </>
            )}
          </Button>
        )}
      </div>
    </div>
  );
}