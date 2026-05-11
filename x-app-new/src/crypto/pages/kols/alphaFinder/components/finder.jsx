import React, { useState } from "react";
import styles from "../../kols.module.scss";
import { chevronBottom, starIcon, uploadMid } from "@/constants/SVG";
import verified from "@/assets/images/home/verified.svg";
import { motion } from "framer-motion";

const Finder = ({ itemData, onRoiClick = () => {} }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const toggleExpand = () => setIsExpanded(!isExpanded);

  const handleRoiClick = (e, tweets) => {
    e.stopPropagation();
    onRoiClick(tweets);
  };

  return (
    <div className={styles["finder"]}>
      <div className={styles["finder__row"]}>
        <div className={styles["td"]}>
          <div className={styles["finder__profile"]}>
            <span>
              <img src={itemData.avatar} alt="avatar" />
            </span>
            {isExpanded ? "" : <p>@{itemData.name}</p>}
          </div>
        </div>
        <div className={styles["td"]}>
          <button
            type="button"
            aria-label="Button"
            className={styles["finder__button"]}
            onClick={(e) => handleRoiClick(e, itemData.tweets)}
          >
            {itemData.roi}
          </button>
        </div>
        <div className={styles["td"]}>{itemData.posted}</div>
        <div className={styles["td"]}>{itemData.number}</div>
      </div>

      {isExpanded && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
          exit={{ opacity: 0 }}
          className={styles["finder__body"]}
        >
          <div className={styles["finder__name"]}>
            <h6>
              {itemData.name}{" "}
              <span>
                <img src={verified} alt="verified" />
              </span>
            </h6>
            <p>@{itemData.name}</p>
          </div>
          <div className={styles["finder__list"]}>
            {itemData.list.map((item) => (
              <div className={styles["finderInfo"]} key={item.id}>
                <h6>{item.number}</h6>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      <div className={styles["finder__side"]}>
        {isExpanded && (
          <>
            <button
              type="button"
              aria-label="Button"
              onClick={(e) =>
                e.currentTarget.classList.toggle(styles["active"])
              }
            >
              {starIcon} <span>Add to favorites</span>
            </button>
            <button type="button" aria-label="Share">
              {uploadMid} <span>Share</span>
            </button>
          </>
        )}
        <button
          type="button"
          aria-label="Button"
          onClick={toggleExpand}
          className={isExpanded ? styles["expanded"] : ""}
        >
          {chevronBottom}
        </button>
      </div>
    </div>
  );
};

export default Finder;
