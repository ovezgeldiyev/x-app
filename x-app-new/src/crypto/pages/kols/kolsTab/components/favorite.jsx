import React, { useState } from "react";
import trackedImage from "@/assets/images/favorite/favorite-3.avif";
import { filterIcon, uploadMid } from "@/constants/SVG";
import Item from "./item";
import styles from "../../kols.module.scss";
import { favoriteFilter, favoriteList } from "@/constants/modul";
import FavoriteFilter from "./favoriteFilter";
import Card from "./card";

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
            Avg ROI
          </h5>
          <div className={styles["trackedContent__number"]}>
            <h3>400%</h3>
            <button type="button" aria-label="Share">
              {uploadMid} <span>Share</span>
            </button>
          </div>
          <p>Finally, ROI that doesn’t stand for Regret On Investment.</p>
        </div>
        <div className={styles["trackedImage"]}>
          <div className={styles["trackedImage__inner"]}>
            <img src={trackedImage} alt="trackedImage" />
          </div>
        </div>
      </div>
      <div className={styles["kols__tools"]}>
        <div className={styles["kols__buttons"]}>
          <button
            type="button"
            aria-label="Button"
            className={styles["filterBtn"]}
            onClick={toggleFilter}
          >
            {filterIcon}
            Filters
          </button>
          <button type="button" aria-label="Filter">
            {filterIcon}
            ROI
          </button>
        </div>
      </div>
      <div className={styles["kols__col"]}>
        {favoriteList.map((item, index) => {
          return <Card itemData={item} key={index} />;
        })}
      </div>
      <FavoriteFilter isOpen={isFilterOpen} onClose={toggleFilter} />
    </>
  );
};

export default Favorite;
