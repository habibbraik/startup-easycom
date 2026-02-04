import { db } from "@/lib/db"

export const orders = async()=>{
    const orders = await db.contact.findMany({})
    return orders
}