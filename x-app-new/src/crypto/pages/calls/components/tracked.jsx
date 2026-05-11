import React, { useState } from "react";
import styles from "../calls.module.scss";
import Item from "./item";
import { trackedList } from "@/constants/modul";
import { filterIcon, sortIcon, uploadMid } from "@/constants/SVG";
import trackedImage from "@/assets/images/favorite/favorite-1.avif";
import Filter2 from "./filter2";

const Tracked = () => {
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const toggleFilter = () => {
    setIsFilterOpen(!isFilterOpen);
  };

  return (
    <>
      <div className={styles["tracked"]}>
        <div className={styles["trackedContent"]}>
          <h5>Tracked Calls ROI</h5>
          <div className={styles["trackedContent__number"]}>
            <h3>400%</h3>
            <button type="button" aria-label="Share">
              {uploadMid} <span>Share</span>
            </button>
          </div>
          <p>
            Not bad, degen. <br />
            You might even afford gas fees this week.
          </p>
        </div>
        <div className={styles["trackedImage"]}>
          <div className={styles["trackedImage__inner"]}>
            <img src={trackedImage} alt="trackedImage" />
          </div>
        </div>
      </div>
      <div className={styles["calls__top"]}>
        <h3>Tracked calls</h3>
      </div>
      <div className={styles["calls__tools"]}>
        <button
          type="button"
          aria-label="Filter"
          className={styles["filterBtn"]}
          onClick={toggleFilter}
        >
          {filterIcon}
          Filters
        </button>
        <button type="button" aria-label="Sort">
          {sortIcon}
          ROI
        </button>
        <button type="button" aria-label="Sort">
          {sortIcon}
          Latest
        </button>
      </div>
      <div className={styles["calls__col"]}>
        {trackedList.map((item, index) => {
          return <Item itemData={item} key={index} />;
        })}
      </div>
      <Filter2 isOpen={isFilterOpen} onClose={toggleFilter} />
    </>
  );
};

export default Tracked;
