"use client";
import React, { useState } from "react";
import SlidePersonInformation from "../slidePersonInformation/SlidePersonInformation";
import styles from "./detailedPersonnelOrder.module.css";
import { decrease, increase } from "@/actions/funnels";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

interface Order {
  id: number;
  img: string;
  username: string;
  product: string;
  price: number;
  date: string;
  confirmed: number;
  returned: number;
  deliveryPrice: number;
  location: string;
  color: string;
  quantity: number;
  privilege: string;
  productImg: string;
  facebookLink?: string;
  instagramLink?: string;
  emailLink?: string;
  comment: { msg: string }[];
}

const personnelOrder: Order[] = [
  {
    id: 1,
    img: "/general/testImage.png",
    username: "Hicham Halouane",
    product: "chair",
    price: 34000,
    date: "14/04/2025",
    confirmed: 8,
    returned: 2,
    deliveryPrice: 2400,
    location: "alger",
    color: "white",
    quantity: 2,
    privilege: "no thing",
    productImg: "/general/testProduct.png",
    facebookLink: "https://www.facebook.com",
    instagramLink: "https://www.instagram.com",
    emailLink: "https://www.email.com",
    comment: [
      { msg: "good treatment" },
      { msg: "perfect client" },
    ],
  },
  {
    id: 2,
    img: "/general/testImage.png",
    username: "daf afdsfsa",
    product: "chair",
    price: 34000,
    date: "14/04/2025",
    confirmed: 8,
    returned: 0,
    deliveryPrice: 4000,
    location: "ain oussera",
    color: "white",
    quantity: 3,
    privilege: "orthopedic",
    productImg: "/general/testProduct.png",
    comment: [
      { msg: "good treatment" },
      { msg: "perfect client" },
      { msg: "😊" },
    ],
  },
];


const DetailedPersonnelOrder = ({orders}) => {
  // قم بتعريف الحالة مع النوع number أو null
  // console.log(orders,'orders')
  const router = useRouter();
  const [detailedPerson, setDetailedPerson] = useState<number | null>(null);
  // console.log(detailedPerson);

  return (
    <div className={styles.parentDetailedPersonnelOrder}>
      {orders.map((order) => {
        const firstName = (JSON.parse(order?.liveProducts || "[]") as any[])[0]?.name ?? null;
        const price = (JSON.parse(order?.liveProducts || "[]") as any[])[0]?.price ?? null;
        // console.log(order.createdAt)
        const date = new Date(order.createdAt).toISOString().slice(0, 10);
        return(
        <div key={order.id} className={styles.mainDetailedPersonnelOrder}>
          <div className={styles.detailedPersonnelOrder}>
            <div className={styles.firstDetailedOrderUser}>
              <img src={order?.user?.image} alt="" />
              <p>{order.user.firstname} {order.user.lastname}</p>
            </div>
            <p>{firstName}</p>
            <p>{price}</p>
            <p>{date}</p>
            <span className={styles.credibility}>
            {(order.user.confirmedOrders + order.user.returnedOrders) === 0
  ? '0%'
  : `${Math.round((order.user.confirmedOrders * 100) / (order.user.confirmedOrders + order.user.returnedOrders))}%`}

            </span>
            <span className={styles.confirmed}>{order.user.confirmedOrders}</span>
            <span className={styles.returned}>{order.user.returnedOrders}</span>
            <div className={styles.actionButtonsDetailedOrders}>
            <button
                onClick={async () => {
                  await increase(order.user.id,order.id);
                  toast.success('confirmed successfully')
                  router.refresh(); // علشان نعمل re-fetch للبيانات بعد التحديث
                }}
              >
                <img src="/general/confirm.png" alt="" />
              </button>
              <button
                    onClick={async () => {
                      await decrease(order.user.id,order.id);
                      toast.success('rejected successfully')
                      router.refresh(); // علشان نعمل re-fetch للبيانات بعد التحديث
                    }}
              >
                <img src="/general/reject.png" alt="" />
              </button>
              <button onClick={() => setDetailedPerson((prev) => (prev === order.id ? null : order.id))}>
                <img src="/general/dashboard.png" alt="" />
              </button>
            </div>
          </div>
          <hr className={styles.hrDetailedPersonnelOrder} />
          <div className={`${styles.slideContainer} ${detailedPerson === order.id ? styles.show : ""}`}>
            {/* <SlidePersonInformation order={order} setDetailedPerson={setDetailedPerson} /> */}
          </div>
        </div>
        )
      })}
    </div>
  );
};

export default DetailedPersonnelOrder;
