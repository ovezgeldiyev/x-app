import React, { useState } from "react";
import Card from "../../kolsTab/components/card";
import styles from "../../kols.module.scss";
import { filterIcon } from "@/constants/SVG";
import {  roiList } from "@/constants/modul";
import RoiFilter from "./roiFilter";

const Roi = () => {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const toggleFilter = () => {
    setIsFilterOpen(!isFilterOpen);
  };
  return (
    <div className={styles["roi"]}>
      <RoiFilter isOpen={isFilterOpen} onClose={toggleFilter} />
      <div className={styles["kols__tools"]}>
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
      <div className={styles["kols__col"]}>
        {roiList.map((item, index) => {
          return <Card itemData={item} key={index} />;
        })}
      </div>
    </div>
  );
};

export default Roi;
