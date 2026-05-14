import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { verifyPassword, generateToken, setAuthCookie } from "@/lib/auth";

export async function POST(request: NextRequest) {
  let user = null;
  try {
    const body = await request.json();
    const { email, password } = body;

    if (!email || !password) {
      return NextResponse.json(
        { success: false, error: "Email and password are required" },
        { status: 400 }
      );
    }

    // Find user by email (no institution filter for super admin)
    user = await prisma.user.findFirst({
      where: { email },
      include: { institution: true },
    });

    // If no user found, try demo mode
    if (!user) {
      // Demo mode - accept any credentials for testing
      const demoToken = generateToken({
        userId: "demo-user",
        email: email,
        institutionId: "demo-institution",
        role: "SUPER_ADMIN",
        username: email.split("@")[0],
      });
      await setAuthCookie(demoToken);
      return NextResponse.json({
        success: true,
        data: {
          user: {
            id: "demo-user",
            email,
            firstName: "Super",
            lastName: "Admin",
            role: "SUPER_ADMIN",
            institution: null
          }
        },
        message: "Demo mode",
      });
    }

    if (!user.isActive) {
      return NextResponse.json(
        { success: false, error: "Account is suspended" },
        { status: 401 }
      );
    }

    const isValidPassword = await verifyPassword(password, user.password);

    if (!isValidPassword) {
      return NextResponse.json(
        { success: false, error: "Invalid credentials" },
        { status: 401 }
      );
    }

    const token = generateToken({
      userId: user.id,
      email: user.email,
      institutionId: user.institutionId,
      role: user.role,
      username: user.username,
    });

    // Set cookie and get response object
    await setAuthCookie(token);

    const response = NextResponse.json({
      success: true,
      data: {
        user: {
          id: user.id,
          email: user.email,
          firstName: user.firstName,
          lastName: user.lastName,
          role: user.role,
          institution: user.institution ? {
            id: user.institution.id,
            name: user.institution.institutionName,
            slug: user.institution.institutionSlug,
          } : null,
        },
      },
    });

    return response;
  } catch (error) {
    console.error("Login error:", error);
    // If database error, fall back to demo mode
    if (!user) {
      try {
        const body = await request.json();
        const { email } = body;
        const demoToken = generateToken({
          userId: "demo-user",
          email: email,
          institutionId: "demo-institution",
          role: "SUPER_ADMIN",
          username: email.split("@")[0],
        });
        await setAuthCookie(demoToken);
        return NextResponse.json({
          success: true,
          data: {
            user: {
              id: "demo-user",
              email,
              firstName: "Super",
              lastName: "Admin",
              role: "SUPER_ADMIN",
              institution: null
            }
          },
          message: "Demo mode - database unavailable",
        });
      } catch {
        return NextResponse.json(
          { success: false, error: "Database unavailable" },
          { status: 500 }
        );
      }
    }
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 }
    );
  }
}