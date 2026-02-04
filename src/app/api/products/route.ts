// file: app/api/products/route.ts
import { NextResponse } from "next/server"
import { db } from "@/lib/db"

export async function POST(request: Request) {
  const { name, features, price, description, competitors, type, linkOfLanding } = await request.json()
  try {
    await db.productAu.create({
      data: { name, features, price, description, competitors, type,  linkOfLanding }
    })
    return NextResponse.json({ success: true })
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: "Failed to create" }, { status: 500 })
  }
}
