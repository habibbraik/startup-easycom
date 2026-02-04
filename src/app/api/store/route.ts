// file: app/api/products/route.ts
import { NextResponse } from "next/server"
import { db } from "@/lib/db"

export async function POST(request: Request) {
  const { name, policiesSpecificField, storeUniqueness, businessActivity,deliveryPrices } = await request.json()
  try {

 await db.store.create({
  data: {
     name, policiesSpecificField, storeUniqueness, businessActivity,
    deliveryPrices: {
      create:deliveryPrices
    }
  },
  include: { deliveryPrices: true }
});

    return NextResponse.json({ success: true })
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: "Failed to create" }, { status: 500 })
  }
}
