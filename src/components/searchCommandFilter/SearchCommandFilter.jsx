"use client";
import React, { useState } from "react";
import DateFilterProperties from "./dateFilterProperties/DateFilterProperties";
import FilterProperties from "./filterProperties/FilterProperties";
import styles from "./searchCommandFilter.module.css";

const months = [
  "jan",
  "feb",
  "march",
  "april",
  "may",
  "june",
  "july",
  "august",
  "sept",
  "oct",
  "nov",
  "dec",
];

const SearchCommandFilter = () => {
  const [fromDay, setFromDay] = useState(1);
  const [fromMonth, setFromMonth] = useState(0);
  const [toDay, setToDay] = useState(20);
  const [toMonth, setToMonth] = useState(2);
  const [clickedFilter, setClickedFilter] = useState(false);
  const [clickedDate, setClickedDate] = useState(false);

  const handleFilter = () => {
    setClickedFilter((prev) => !prev);
    setClickedDate((prev) => (prev ? false : prev));
  };

  const handleDate = () => {
    setClickedDate((prev) => !prev);
    setClickedFilter((prev) => (prev ? false : prev));
  };

  return (
    <div className={styles.searchCommandFilter}>
      <input type="text" placeholder="Search" className={styles.searchInput} />
      <div className={styles.dateFilterCommand}>
        <div className={styles.dateRelativeFilter}>
          <div onClick={handleDate} className={styles.dateFilter}>
            <p>
              {fromDay} {months[fromMonth]} 2025
            </p>
            <span>_</span>
            <p>
              {toDay} {months[toMonth]} 2025
            </p>
          </div>
          <div className={clickedDate ? styles.showDateFilter : styles.hideDateFilter}>
            <DateFilterProperties
              fromDay={fromDay}
              setFromDay={setFromDay}
              fromMonth={fromMonth}
              setFromMonth={setFromMonth}
              toDay={toDay}
              setToDay={setToDay}
              toMonth={toMonth}
              setToMonth={setToMonth}
              months={months}
            />
          </div>
        </div>
        <div className={styles.buttonRelativeFilter}>
          <button onClick={handleFilter}>
            <img src="/general/filter.png" alt="filter" />
            Filter
          </button>
          <div className={clickedFilter ? styles.showFilterProperties : styles.hideFilterProperties}>
            <FilterProperties />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchCommandFilter;
