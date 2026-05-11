import React, { useState } from "react";
import styles from "./projects.module.scss";
import Hottest from "./components/hottest";
import Rugs from "./components/rugs";
import Leaderboard from "./components/leaderboard";
import Favorite from "./components/favorite";

const Projects = () => {
  const [activeTab, setActiveTab] = useState("hottest");

  return (
    <div className={styles["projects"]}>
      <div className={styles["tabs"]}>
        <button
          type="button"
          aria-label="Button"
          className={activeTab === "hottest" ? styles["active"] : ""}
          onClick={() => setActiveTab("hottest")}
        >
          <span>Hottest</span>
        </button>
        <button
          type="button"
          aria-label="Button"
          className={activeTab === "rugs" ? styles["active"] : ""}
          onClick={() => setActiveTab("rugs")}
        >
          <span>Rugs & Shills</span>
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
      {activeTab === "hottest" && <Hottest />}
      {activeTab === "rugs" && <Rugs />}
      {activeTab === "leaderboard" && <Leaderboard />}
      {activeTab === "favorite" && <Favorite />}
    </div>
  );
};

export default Projects;
