import { tipIcon } from "@/constants/SVG";
import React, { useState } from "react";
import styles from "../../kols.module.scss";
import CabalItem from "./cabalItem";
import { cabalList, promotedList } from "@/constants/modul";
import Tweets from "@/components/tweets/tweets";

const Promoted = () => {
  const [isTweetsOpen, setIsTweetsOpen] = useState(false);
  const [tweetsData, setTweetsData] = useState({
    tweets: [],
    title: "",
    value: "",
  });

  const handleRoiClick = ({ tweets, title, value }) => {
    setTweetsData({
      tweets,
      title,
      value,
    });
    setIsTweetsOpen(true);
  };

  const closeTweets = () => setIsTweetsOpen(false);

  return (
    <div className={styles["suspected"]}>
      <div className={styles["suspected__title"]}>
        <h6>Promoted now</h6>
      </div>
      <div className={styles["suspected__head"]}>
        <div className={styles["th"]}>
          <h6>Profile</h6>
        </div>
        <div className={styles["th"]}>
          <h6>Cabal Score</h6>
          <div className={styles["th__info"]}>
            {tipIcon}
            <span>
              Shows how closely these KOLs move together. <br />
              We check which tokens they all posted about, how often, and how
              close in time. More overlap = higher score.
            </span>
          </div>
        </div>
        <div className={styles["th"]}>
          <h6>@AlphaScout</h6>
          <p># of posts</p>
        </div>
        <div className={styles["th"]}>
          <h6>@DegenRadar</h6>
          <p># of posts</p>
        </div>
        <div className={styles["th"]}>
          <h6>@RobertFox</h6>
          <p># of posts</p>
        </div>
      </div>
      <div className={styles["suspected__col"]}>
        {promotedList.map((item) => (
          <CabalItem
            key={item.id}
            itemData={item}
            onRoiClick={handleRoiClick}
          />
        ))}
      </div>

      <Tweets
        isOpen={isTweetsOpen}
        onClose={closeTweets}
        tweets={tweetsData.tweets}
        title={tweetsData.title}
        value={tweetsData.value}
      />
    </div>
  );
};

export default Promoted;
