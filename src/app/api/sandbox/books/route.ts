import { NextResponse } from "next/server";
import { SANDBOX_TOKEN } from "@/lib/sandbox";

const NO_STORE_HEADERS = { "Cache-Control": "no-store" };

interface SandboxBook {
  id: number;
  title: string;
  topic: string;
  level: string;
}

const DEFAULT_BOOKS: SandboxBook[] = [
  { id: 1, title: "ISTQB Foundation 4.0 Handbook", topic: "Manual QA", level: "Beginner" },
  { id: 2, title: "Mastering Boundary Value Analysis", topic: "Test Design", level: "Intermediate" },
  { id: 3, title: "Playwright Anti-Flaky Patterns", topic: "Automation", level: "Advanced" },
];

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const idParam = searchParams.get("id");

  if (idParam !== null) {
    if (!/^\d{1,6}$/.test(idParam)) {
      return NextResponse.json(
        { status: "error", message: "Parameter 'id' harus berupa bilangan bulat positif." },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }
    const idNum = Number(idParam);
    const found = DEFAULT_BOOKS.find((b) => b.id === idNum);
    if (!found) {
      return NextResponse.json(
        { status: "error", message: `Book dengan id=${idNum} tidak ditemukan.` },
        { status: 404, headers: NO_STORE_HEADERS }
      );
    }
    return NextResponse.json({ status: "ok", data: found }, { status: 200, headers: NO_STORE_HEADERS });
  }

  return NextResponse.json(
    {
      status: "ok",
      count: DEFAULT_BOOKS.length,
      data: DEFAULT_BOOKS,
    },
    { status: 200, headers: NO_STORE_HEADERS }
  );
}

export async function POST(request: Request) {
  const authHeader = request.headers.get("authorization") ?? "";
  if (authHeader !== `Bearer ${SANDBOX_TOKEN}`) {
    return NextResponse.json(
      {
        status: "error",
        message:
          "Unauthorized: sertakan header 'Authorization: Bearer tc_sandbox_bearer_2026' (dapatkan via POST /api/sandbox/auth).",
      },
      { status: 401, headers: NO_STORE_HEADERS }
    );
  }

  try {
    const body = await request.json();
    const title = typeof body?.title === "string" ? body.title.trim() : "";
    const topic = typeof body?.topic === "string" ? body.topic.trim().slice(0, 80) : "General QA";
    const level = typeof body?.level === "string" ? body.level.trim().slice(0, 40) : "Beginner";

    if (!title || title.length < 3 || title.length > 160) {
      return NextResponse.json(
        {
          status: "error",
          message: "Validation Error: field 'title' wajib diisi 3 hingga 160 karakter.",
        },
        { status: 422, headers: NO_STORE_HEADERS }
      );
    }

    const created: SandboxBook = {
      id: Math.floor(100 + Math.random() * 899),
      title,
      topic: topic || "General QA",
      level: level || "Beginner",
    };

    return NextResponse.json(
      {
        status: "created",
        message: "Book sandbox berhasil dibuat (stateless mock).",
        data: created,
      },
      { status: 201, headers: NO_STORE_HEADERS }
    );
  } catch {
    return NextResponse.json(
      { status: "error", message: "Format JSON body tidak valid." },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }
}
