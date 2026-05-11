import React, { useState } from "react";
import styles from "../projects.module.scss";
import Shilled from "./shilled";
import Filter1 from "./filter1";
import { filterIcon } from "@/constants/SVG";
import Item from "./item";
import { hottestList } from "@/constants/modul";

const Hottest = () => {
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const toggleFilter = () => {
    setIsFilterOpen(!isFilterOpen);
  };
  return (
    <div className={styles["hottest"]}>
      <Shilled />
      <Filter1 isOpen={isFilterOpen} onClose={toggleFilter} />
      <div className={styles["projects__tools"]}>
        <div className={styles["projects__tools-row"]}>
          <button
            type="button"
            aria-label="Button"
            className={styles["filterBtn"]}
            onClick={toggleFilter}
          >
            {filterIcon}
            Filters
          </button>
          <div className={styles["projects__check"]}>
            <p>New Projects</p>
            <div className={styles["toggle"]}>
              <input type="checkbox" />
              <span></span>
            </div>
          </div>
        </div>
      </div>
      <div className={styles["projects__col"]}>
        {hottestList.map((item, index) => {
          return <Item itemData={item} key={index} />;
        })}
      </div>
    </div>
  );
};

export default Hottest;
