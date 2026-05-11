import React, { useState } from "react";
import styles from "./calls.module.scss";
import Feed from "./components/feed";
import Tracked from "./components/tracked";

const Calls = () => {
  const [activeTab, setActiveTab] = useState("feed");

  return (
    <div className={styles["calls"]}>
      <div className={styles["tabs"]}>
        <button
          type="button"
          aria-label="Button"
          className={activeTab === "feed" ? styles["active"] : ""}
          onClick={() => setActiveTab("feed")}
        >
          <span>Alpha Feed</span>
        </button>
        <button
          type="button"
          aria-label="Button"
          className={activeTab === "tracked" ? styles["active"] : ""}
          onClick={() => setActiveTab("tracked")}
        >
          <span>My Tracked Calls</span>
        </button>
      </div>

      {activeTab === "feed" ? <Feed /> : <Tracked />}
    </div>
  );
};

export default Calls;
