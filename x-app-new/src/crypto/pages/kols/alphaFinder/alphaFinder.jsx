import React, { useState } from "react";
import styles from "../kols.module.scss";
import { bubbleIcon, filterIcon, listIcon, searchIcon } from "@/constants/SVG";
import avatar from "@/assets/images/tokens/token-2.avif";
import map from "@/assets/images/alpha/map.avif";
import FadeIn from "@/components/fadeIn";
import Finder from "./components/finder";
import { alphaList } from "@/constants/modul";
import classNames from "classnames";
import AlphaFilter from "./components/alphaFilter";
import Tweets from "@/components/tweets/tweets";
import Tweets2 from "@/components/tweets2/tweets2";
import { tweetsList } from "@/constants/modul";

const AlphaFinder = () => {
  const [activeView, setActiveView] = useState("list");
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [showTweets, setShowTweets] = useState(false);
  const [showTweets2, setShowTweets2] = useState(false);
  const [currentTweets, setCurrentTweets] = useState([]);

  const toggleFilter = () => setIsFilterOpen(!isFilterOpen);

  const handleRoiClick = (tweets) => {
    setCurrentTweets(tweets);
    setShowTweets(true);
  };

  const handleMapClick = (e) => {
    e.stopPropagation();
    if (tweetsList && tweetsList.length > 0) {
      setShowTweets2(true);
    }
  };

  return (
    <div className={styles["alpha"]}>
      <div className={styles["alphaTop"]}>
        <div className={styles["alphaTop__title"]}>
          <p>
            Identifies low-follower accounts (≤10K) that consistently tweet
            about high-performing tokens before they moon, so you can follow
            what they're watching right now.
          </p>
          <div className={styles["input"]}>
            {searchIcon}
            <input
              type="search"
              defaultValue={"0xAbC123Ff0045dEaDbeEF420c0ffeeBabeBadC0de"}
            />
          </div>
        </div>
        <div className={styles["alphaTop__row"]}>
          <div className={styles["alphaProfile"]}>
            <div className={styles["alphaProfile__icon"]}>
              <img src={avatar} alt="avatar" />
            </div>
            <div className={styles["alphaProfile__name"]}>
              <h6>Lofi The Yeti</h6>
              <p>$lofitheyeti</p>
            </div>
          </div>
          <div className={styles["alphaTop__buttons"]}>
            <button
              type="button"
              aria-label="Button"
              className={classNames({
                [styles["active"]]: activeView === "list",
              })}
              onClick={() => setActiveView("list")}
            >
              {listIcon}
              <span>List view</span>
            </button>
            <button
              type="button"
              aria-label="Button"
              className={classNames({
                [styles["active"]]: activeView === "bubble",
              })}
              onClick={() => setActiveView("bubble")}
            >
              {bubbleIcon}
              <span>Bubble view</span>
            </button>
          </div>
        </div>
      </div>
      <AlphaFilter isOpen={isFilterOpen} onClose={toggleFilter} />
      <div className={styles["alpha__tools"]}>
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
      <div className={styles["alpha__inner"]}>
        {activeView === "list" && (
          <div className={styles["alphaMain"]}>
            <div className={styles["alphaMain__top"]}>
              <p>Profile</p>
              <p>ROI</p>
              <p>First posted at</p>
              <p>Times posted</p>
            </div>
            <div className={styles["alphaMain__col"]}>
              {alphaList.map((item) => (
                <Finder
                  key={item.id}
                  itemData={item}
                  onRoiClick={handleRoiClick}
                />
              ))}
            </div>
          </div>
        )}

        {activeView === "bubble" && (
          <div className={styles["alphaMap"]} onClick={handleMapClick}>
            <img src={map} alt="map" />
          </div>
        )}
      </div>

      {showTweets && (
        <Tweets
          isOpen={showTweets}
          onClose={() => setShowTweets(false)}
          tweets={currentTweets}
          title="Related Tweets"
          value={`${currentTweets.length} tweets`}
        />
      )}

      {showTweets2 && (
        <Tweets2
          isOpen={showTweets2}
          onClose={() => setShowTweets2(false)}
          tweets={tweetsList[0]}
        />
      )}
    </div>
  );
};

export default AlphaFinder;
