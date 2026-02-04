"use client";
import React, { useState } from "react";
import styles from "./commandFilter.module.css";

const filter = [
  "new orders",
  "confirmed orders",
  "orders sent",
  "returned orders",
  "successful orders",
];

const CommandFilter = ({ selectedItem, setSelectedItem }:{
  selectedItem: string;
  setSelectedItem: (item: string) => void;
}) => {
  // const [selectedItem, setSelectedItem] = useState("new orders");
  // console.log(selectedItem);

  return (
    <div className={styles.commandFilter}>
      {filter.map((item, index) => (
        <div
          key={index}
          className={`${styles.commandFilterItem} ${
            selectedItem === item ? styles.clicked : ""
          }`}
          onClick={() => setSelectedItem(item)}
        >
          <h3>{item}</h3>
          <span></span>
        </div>
      ))}
    </div>
  );
};

export default CommandFilter;
