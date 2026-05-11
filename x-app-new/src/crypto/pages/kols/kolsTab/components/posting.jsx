import React, { useState } from "react";
import Perform from "./perform";
import styles from "../../kols.module.scss";
import { filterIcon } from "@/constants/SVG";
import Item from "./item";
import { postingList } from "@/constants/modul";
import PostingFilter from "./postingFilter";

const Posting = () => {
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const toggleFilter = () => {
    setIsFilterOpen(!isFilterOpen);
  };
  return (
    <div className={styles["posting"]}>
      <Perform />
      <PostingFilter isOpen={isFilterOpen} onClose={toggleFilter} />
      <div className={styles["kols__tools"]}>
        <div className={styles["kols__tools-row"]}>
          <button
            type="button"
            aria-label="Button"
            className={styles["filterBtn"]}
            onClick={toggleFilter}
          >
            {filterIcon}
            Filters
          </button>
          <div className={styles["kols__check"]}>
            <p>First calls</p>
            <div className={styles["toggle"]}>
              <input type="checkbox" />
              <span></span>
            </div>
          </div>
        </div>
      </div>
      <div className={styles["kols__col"]}>
        {postingList.map((item, index) => {
          return <Item itemData={item} key={index} />;
        })}
      </div>
    </div>
  );
};

export default Posting;
