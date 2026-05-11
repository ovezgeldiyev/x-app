import React, { useState } from "react";
import styles from "./kols.module.scss";
import KolsTab from "./kolsTab/kolsTab";
import AlphaFinder from "./alphaFinder/alphaFinder";
import CabalFinder from "./cabalFinder/cabalFinder";

const Kols = () => {
  const [activeTab, setActiveTab] = useState("kols");

  return (
    <div className={styles["kols"]}>
      <div className={styles["tabs"]}>
        <button
          type="button"
          aria-label="Button"
          className={activeTab === "kols" ? styles["active"] : ""}
          onClick={() => setActiveTab("kols")}
        >
          <span>KOLs</span>
        </button>
        <button
          type="button"
          aria-label="Button"
          className={activeTab === "alpha" ? styles["active"] : ""}
          onClick={() => setActiveTab("alpha")}
        >
          <span>"Alpha Finder" Finder</span>
        </button>
        <button
          type="button"
          aria-label="Button"
          className={activeTab === "cabal" ? styles["active"] : ""}
          onClick={() => setActiveTab("cabal")}
        >
          <span>Cabal Finder</span>
        </button>
      </div>
      {activeTab === "kols" && <KolsTab />}
      {activeTab === "alpha" && <AlphaFinder />}
      {activeTab === "cabal" && <CabalFinder />}

    </div>
  );
};

export default Kols;
