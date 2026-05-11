import React, { useState } from "react";
import styles from "../projects.module.scss";
import { leaderboardList } from "@/constants/modul";
import { chevronBottom, filterIcon, sortIcon } from "@/constants/SVG";
import Filter3 from "./filter3";
import { motion } from "framer-motion";

const Leaderboard = () => {
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const toggleFilter = () => {
    setIsFilterOpen(!isFilterOpen);
  };
  return (
    <>
      <div className={styles["projects__tools"]}>
        <div className={styles["projects__tools-row"]}>
          <div className={styles["projects__buttons"]}>
            <button
              type="button"
              aria-label="Button"
              className={styles["filterBtn"]}
              onClick={toggleFilter}
            >
              {filterIcon}
              Filters
            </button>
            <button type="button" aria-label="Button">
              {sortIcon}
              Bullsposts
            </button>
          </div>
          <div className={styles["projects__check"]}>
            <p>Most favored</p>
            <div className={styles["toggle"]}>
              <input type="checkbox" />
              <span></span>
            </div>
          </div>
        </div>
      </div>
      <div className={styles["leader"]}>
        <Filter3 isOpen={isFilterOpen} onClose={toggleFilter} />

        <div className={styles["leader__top"]}>
          <p>Rank</p>
          <p>Project</p>
          <p>Shills (7d)</p>
          <p>ROI (7d)</p>
          <p>MC</p>
        </div>
        <div className={styles["leader__col"]}>
          {leaderboardList.map((item, index) => {
            return <LeaderboardItem itemData={item} key={index} />;
          })}
        </div>
      </div>
    </>
  );
};

const LeaderboardItem = ({ itemData }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const toggleExpand = () => {
    setIsExpanded(!isExpanded);
  };

  return (
    <div className={styles["leaderItem"]}>
      <div className={styles["leaderItem__head"]}>
        <div className={styles["td"]}>
          {itemData.id}
          <span></span>
        </div>
        <div className={styles["td"]}>
          <div className={styles["leaderItem__profile"]}>
            <div className={styles["leaderItem__token"]}>
              <img src={itemData.token} alt="token" />
            </div>
            <div className={styles["leaderItem__name"]}>
              <h6>
                {itemData.name}
                {itemData.chain && (
                  <span>
                    <img src={itemData.chain} alt="chain" />
                  </span>
                )}
              </h6>
              <p>{itemData.symbol}</p>
            </div>
          </div>
        </div>
        <div className={styles["td"]}>{itemData.shills}</div>
        <div className={styles["td"]}>{itemData.roi}</div>
        <div className={styles["td"]}>
          <div className={styles["leaderItem__row"]}>
            {itemData.mc}
            <button
              className={isExpanded ? styles["active"] : ""}
              type="button"
              aria-label="Button"
              onClick={toggleExpand}
            >
              {chevronBottom}
            </button>
          </div>
        </div>
      </div>
      {isExpanded && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
          exit={{ opacity: 0 }}
          className={styles["leaderItem__body"]}
        >
          <div className={styles["post__list"]}>
            {itemData.list.map((item, index) => {
              return (
                <div className={styles["postInfo"]} key={index}>
                  <div className={styles["postInfo__text"]}>
                    <h6>
                      <b>{item.number}</b>
                      <sup
                        style={{ color: item.minus ? "#FF0000" : "#00FF11" }}
                      >
                        {item.change}
                      </sup>
                    </h6>
                    <p>{item.name}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default Leaderboard;
