import React, { useState } from "react";
import trackedImage from "@/assets/images/favorite/favorite-2.avif";
import { filterIcon, searchIcon, uploadMid } from "@/constants/SVG";
import Item from "./item";
import styles from "../projects.module.scss";
import { hottestList } from "@/constants/modul";
import Filter4 from "./filter4";

const Favorite = () => {
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const toggleFilter = () => {
    setIsFilterOpen(!isFilterOpen);
  };
  return (
    <>
      <div className={styles["tracked"]}>
        <div className={styles["trackedContent"]}>
          <h5>
            Favorite <br />
            Projects ROI
          </h5>
          <div className={styles["trackedContent__number"]}>
            <h3>1300%</h3>
            <button type="button" aria-label="Share">
              {uploadMid} <span>Share</span>
            </button>
          </div>
          <p>Relax, champ. Your bags finally did something</p>
        </div>
        <div className={styles["trackedImage"]}>
          <div className={styles["trackedImage__inner"]}>
            <img src={trackedImage} alt="trackedImage" />
          </div>
        </div>
      </div>
      <div className={styles["projects__top"]}>
        <h3>Most shilled (24H)</h3>
      </div>
      <div className={styles["projects__tools"]}>
        <div className={styles["input"]}>
          {searchIcon}
          <input
            type="search"
            placeholder="Enter CA, X handle or project name"
          />
        </div>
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
      <Filter4 isOpen={isFilterOpen} onClose={toggleFilter} />
    </>
  );
};

export default Favorite;
