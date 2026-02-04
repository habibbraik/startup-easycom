 import { getContact, increase } from "@/actions/funnels";
import Order from "./_components/order";

export default async function OrdersPage() {
  // 1. Fetch contacts on the server
    const orders = await getContact()
console.log(orders,'orders')
    return (
      <div>
  <Order orders={orders}  />
      </div>
    );
  };
