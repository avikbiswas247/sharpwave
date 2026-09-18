import { NextResponse } from "next/server";

// In-memory user store (for demo - in production use a database)
const users = [];

// In-memory project store
let projects = [
  {
    id: 1,
    title: "NEBULA",
    slug: "nebula",
    category: "Digital Experience",
    description: "An immersive digital exhibition platform blending real-time volumetric rendering with computational audio.",
    image_url: "/projects/nebula.svg",
    year: "2026",
    featured: true,
    sort_order: 1,
    tags: ["R3F", "WebGL", "Audio Reactive"],
  },
  {
    id: 2,
    title: "ECHO",
    slug: "echo",
    category: "Brand Identity",
    description: "Monolithic identity and generative visual system for an autonomous aerospace intelligence laboratory.",
    image_url: "/projects/echo.svg",
    year: "2025",
    featured: true,
    sort_order: 2,
    tags: ["Identity", "Design System", "Motion"],
  },
];

// GET /api?path=login&email=&password= - Login user
// GET /api?path=projects - Get all projects
export async function GET(request) {
  const { url } = request;
  const searchParams = new URL(url).searchParams;
  const path = searchParams.get("path") || "";

  if (path === "login") {
    const email = searchParams.get("email");
    const password = searchParams.get("password");

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required" },
        { status: 400 }
      );
    }

    const user = users.find((u) => u.email === email);

    if (!user || user.password !== password) {
      return NextResponse.json(
        { error: "Invalid email or password" },
        { status: 401 }
      );
    }

    // Create session - set cookie for "stay logged in"
    const response = NextResponse.json({
      message: "Logged in successfully",
      user: { email },
    });

    // Set auth cookie (1 week expiry for "stay logged in")
    response.cookies.set("auth_session", btoa(email), {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7, // 7 days
      path: "/",
    });

    return response;
  }

  if (path === "projects") {
    return NextResponse.json(projects);
  }

  return NextResponse.json({ status: "ok" });
}

// POST /api - Register new user
export async function POST(request) {
  try {
    const body = await request.json();
    const { email, password } = body;

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required" },
        { status: 400 }
      );
    }

    // Check if user already exists
    if (users.find((u) => u.email === email)) {
      return NextResponse.json(
        { error: "User already exists" },
        { status: 409 }
      );
    }

    // Store user (plain password for demo - use bcrypt in production)
    users.push({ email, password });

    return NextResponse.json(
      { message: "User registered successfully" },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}