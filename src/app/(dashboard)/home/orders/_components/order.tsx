"use client";
import React, { useState } from "react";
import CommandFilter from "@/components/commandFilter/CommandFilter"
import DetailedFilterSection from "@/components/detailedFilterSection/DetailedFilterSection"
import DetailedPersonnelOrder from "@/components/detailedPersonnelOrder/DetailedPersonnelOrder"
import MainTitlePages from "@/components/mainTitlePages/MainTitlePages"
import SearchCommandFilter from "@/components/searchCommandFilter/SearchCommandFilter"
import styles from "./orders.module.css";

const Order = ({orders}) => {
    const [selectedItem, setSelectedItem] = useState("new orders");
console.log(selectedItem)
  // فلترة الأوامر حسب الزر المضغوط
  const filteredOrders = orders.filter((order) => {
    switch (selectedItem) {
      case "confirmed orders":
        return order.confirmedOrders > 0;
      case "returned orders":
        return order.returnedOrders > 0;
      case "new orders":
        return order.confirmedOrders === 0 && order.returnedOrders === 0;
      // اضافة حالات لباقي الفلاتر حسب المنطق عندك...
      default:
        return true;
    }
  });
  return (
    <div className={styles.orders}>

    <MainTitlePages title="orders" />
      <CommandFilter
       selectedItem={selectedItem}
       setSelectedItem={setSelectedItem}
      />
      <div className={styles.ordersCustomerPage}>
        <SearchCommandFilter />
        <DetailedFilterSection />
      </div>
        <DetailedPersonnelOrder orders={filteredOrders}  />
    </div>
  )
}

export default Order
{/* <FilterableCarousel /> */}
