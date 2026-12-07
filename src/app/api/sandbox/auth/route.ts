import { NextResponse } from "next/server";
import { SANDBOX_TOKEN } from "@/lib/sandbox";

const NO_STORE_HEADERS = { "Cache-Control": "no-store" };

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const username =
      typeof body?.username === "string" ? body.username.trim().slice(0, 100) : "";
    const password =
      typeof body?.password === "string" ? body.password.slice(0, 100) : "";

    if (!username || !password) {
      return NextResponse.json(
        {
          status: "error",
          message: "Field 'username' dan 'password' wajib diisi.",
        },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    if (username === "qa_apprentice" && password === "testcraft123") {
      return NextResponse.json(
        {
          status: "ok",
          token: SANDBOX_TOKEN,
          token_type: "Bearer",
          user: { username: "qa_apprentice", role: "tester" },
        },
        { status: 200, headers: NO_STORE_HEADERS }
      );
    }

    return NextResponse.json(
      {
        status: "error",
        message: "Kredensial tidak valid. Gunakan qa_apprentice / testcraft123.",
      },
      { status: 401, headers: NO_STORE_HEADERS }
    );
  } catch {
    return NextResponse.json(
      { status: "error", message: "Format JSON body tidak valid." },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }
}
