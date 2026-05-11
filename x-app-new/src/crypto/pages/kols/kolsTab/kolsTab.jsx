import React, { useState } from "react";
import styles from "../kols.module.scss";
import Posting from "./components/posting";
import Leaderboard from "../leaderboard/leaderboard";
import Favorite from "./components/favorite";

const KolsTab = () => {
  const [activeTab, setActiveTab] = useState("posting");

  return (
    <div className={styles["kolsTab"]}>
      <div className={styles["tabs"]}>
        <button
          type="button"
          aria-label="Button"
          className={activeTab === "posting" ? styles["active"] : ""}
          onClick={() => setActiveTab("posting")}
        >
          <span>Posting now</span>
        </button>
        <button
          type="button"
          aria-label="Button"
          className={activeTab === "leaderboard" ? styles["active"] : ""}
          onClick={() => setActiveTab("leaderboard")}
        >
          <span>Leaderboard</span>
        </button>
        <button
          type="button"
          aria-label="Button"
          className={activeTab === "favorite" ? styles["active"] : ""}
          onClick={() => setActiveTab("favorite")}
        >
          <span>Favorite</span>
        </button>
      </div>
      {activeTab === "posting" && <Posting />}
      {activeTab === "leaderboard" && <Leaderboard />}
      {activeTab === "favorite" && <Favorite />}
    </div>
  );
};

export default KolsTab;
