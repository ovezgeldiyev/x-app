import React, { useState } from "react";
import styles from "../kols.module.scss";
import Projects from "./components/projects";
import Members from "./components/members";
import classNames from "classnames";

const CabalFinder = () => {
  const [activeTab, setActiveTab] = useState("projects");

  return (
    <div className={styles["cabal"]}>
      <div className={styles["cabalTop"]}>
        <p>
          Find groups of KOLs who pushed the same tokens, or see what tokens
          certain KOLs pushed together
        </p>
        <div className={styles["cabalTop__title"]}>
          <h6>Search Mode:</h6>
          <div className={styles["cabalTop__tabs"]}>
            <button
              type="button"
              aria-label="Projects"
              className={classNames({
                [styles["active"]]: activeTab === "projects",
              })}
              onClick={() => setActiveTab("projects")}
            >
              Projects
            </button>
            <button
              type="button"
              aria-label="Members"
              className={classNames({
                [styles["active"]]: activeTab === "members",
              })}
              onClick={() => setActiveTab("members")}
            >
              Members
            </button>
          </div>
        </div>
      </div>
      {activeTab === "projects" ? <Projects /> : <Members />}
    </div>
  );
};

export default CabalFinder;
