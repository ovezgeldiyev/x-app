import React, { useState } from "react";
import styles from "../calls.module.scss";
import Filter from "./filter";
import Item from "./item";
import { feedList } from "@/constants/modul";
import { filterIcon } from "@/constants/SVG";
const Feed = () => {
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const toggleFilter = () => {
    setIsFilterOpen(!isFilterOpen);
  };
  return (
    <>
      <div className={styles["calls__top"]}>
        <h3>Calls detected by Degen Grok</h3>
        <label className={styles["toggle__outer"]}>
          <p>last 10 min</p>
          <div className={styles["toggle"]}>
            <input type="checkbox" />
            <span></span>
          </div>
        </label>
      </div>
      <div className={styles["calls__tools"]}>
        <button
          type="button"
          aria-label="Button"
          className={styles["filterBtn"]}
          onClick={toggleFilter}
        >
          {filterIcon}
          Filters
        </button>
      </div>
      <div className={styles["calls__col"]}>
        {feedList.map((item, index) => {
          return <Item itemData={item} key={index} />;
        })}
      </div>
      <Filter isOpen={isFilterOpen} onClose={toggleFilter} />
    </>
  );
};

export default Feed;
