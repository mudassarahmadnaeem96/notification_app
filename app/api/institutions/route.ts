import { NextRequest, NextResponse } from "next/server";
import { getAllInstitutions, createInstitution } from "@/services/institution.service";
import { hashPassword } from "@/lib/auth";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get("search") || undefined;
    const status = searchParams.get("status") || undefined;
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "10");

    const result = await getAllInstitutions({ search, status, page, limit });

    return NextResponse.json({
      success: true,
      data: result,
    });
  } catch (error) {
    console.error("Get institutions error:", error);
    return NextResponse.json(
      { success: false, error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      institutionName,
      institutionCode,
      institutionSlug,
      logoUrl,
      faviconUrl,
      loginBackgroundUrl,
      primaryColor,
      secondaryColor,
      adminFirstName,
      adminLastName,
      adminEmail,
      adminUsername,
      adminPassword,
    } = body;

    // Validation
    if (!institutionName || !institutionCode || !adminFirstName || !adminLastName || !adminEmail || !adminUsername || !adminPassword) {
      return NextResponse.json(
        { success: false, error: "All fields are required" },
        { status: 400 }
      );
    }

    // Hash the admin password
    const hashedPassword = await hashPassword(adminPassword);

    const result = await createInstitution({
      institutionName,
      institutionCode,
      institutionSlug,
      logoUrl,
      faviconUrl,
      loginBackgroundUrl,
      primaryColor,
      secondaryColor,
      adminFirstName,
      adminLastName,
      adminEmail,
      adminUsername,
      adminPassword: hashedPassword,
    });

    return NextResponse.json({
      success: true,
      data: result,
      message: "Institution created successfully",
    });
  } catch (error: unknown) {
    console.error("Create institution error:", error);
    const errorMessage = error instanceof Error ? error.message : "Internal server error";
    return NextResponse.json(
      { success: false, error: errorMessage },
      { status: 500 }
    );
  }
}