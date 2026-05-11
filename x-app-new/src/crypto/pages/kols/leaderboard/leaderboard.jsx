import React, { useState } from "react";
import styles from "../kols.module.scss";
import Roi from "./components/roi";
import Bullposting from "./components/bullposting";

const Leaderboard = () => {
  const [activeTab, setActiveTab] = useState("roi");

  return (
    <div className={styles["leaderboard"]}>
      <div className={styles["tabs"]}>
        <button
          type="button"
          aria-label="Button"
          className={activeTab === "roi" ? styles["active"] : ""}
          onClick={() => setActiveTab("roi")}
        >
          <span>ROI </span>
        </button>
        <button
          type="button"
          aria-label="Button"
          className={activeTab === "bullposting" ? styles["active"] : ""}
          onClick={() => setActiveTab("bullposting")}
        >
          <span>Bullposting</span>
        </button>
      </div>
      {activeTab === "roi" && <Roi />}
      {activeTab === "bullposting" && <Bullposting />}
    </div>
  );
};

export default Leaderboard;
