import React, { useState } from "react";
import styles from "../projects.module.scss";
import avatar from "@/assets/images/rugs/avatar.avif";
import map from "@/assets/images/rugs/map.avif";
import { filterIcon, searchIcon } from "@/constants/SVG";
import Filter2 from "./filter2";
import Tweets2 from "@/components/tweets2/tweets2";
import { tweetsList } from "@/constants/modul";

const Rugs = () => {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [showTweets, setShowTweets] = useState(false);

  const toggleFilter = () => {
    setIsFilterOpen(!isFilterOpen);
  };

  const handleShilledClick = (e) => {
    e.stopPropagation();
    if (tweetsList) {
      setShowTweets(true);
    }
  };
  return (
    <div className={styles["rugs"]}>
      <div className={styles["input__outer"]}>
        <p>Find who made you rich and who made you cry</p>
        <div className={styles["input"]}>
          {searchIcon}
          <input
            type="search"
            placeholder="Enter CA, X handle or project name"
          />
        </div>
      </div>
      <Filter2 isOpen={isFilterOpen} onClose={toggleFilter} />

      <div className={styles["rugsContent"]}>
        <div className={styles["rugsContent__profile"]}>
          <span>
            <img src={avatar} alt="avatar" />
          </span>
          <div className={styles["rugsContent__name"]}>
            <h6>Destra Network</h6>
            <p>$DSync</p>
          </div>
        </div>
        <div className={styles["rugsContent__status"]}>
          <p>Status:</p>
          <span></span>
          <p>Active</p>
        </div>
      </div>
      <div className={styles["projects__tools"]}>
        <div className={styles["projects__tools-center"]}>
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
      </div>
      <div className={styles["rugsMap"]} onClick={handleShilledClick}>
        <img src={map} alt="map" />
      </div>
      {showTweets && (
        <Tweets2
          isOpen={showTweets}
          onClose={() => setShowTweets(false)}
          tweets={tweetsList[0]}
        />
      )}
    </div>
  );
};

export default Rugs;
