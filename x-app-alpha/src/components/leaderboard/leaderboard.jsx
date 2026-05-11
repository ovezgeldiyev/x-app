import React from "react";
import styles from "./leaderboard.module.scss";
import { closeIcon, infoIcon, searchIcon } from "@/constants/SVG";
import { leaderboardList } from "@/constants/modul";
import classNames from "classnames";

const Item = ({ itemData, setModal }) => {
  return (
    <div
      className={classNames(
        styles["item"],
        itemData.currentPos && styles["current"]
      )}
      onClick={() => setModal("tile")}
      role="button"
    >
      <div className={styles["item__order"]}>{itemData.id}</div>
      <div className={styles["item__profile"]}>
        <div className={styles["item__avatar"]}>
          <img src={itemData.avatar} alt="avatar" />
        </div>
        <div className={styles["item__name"]}>
          <h6>{itemData.name}</h6>
          <p>{itemData.description}</p>
        </div>
      </div>
      <div className={styles["item__social"]}>
        {itemData.social.map((item, index) => {
          return (
            <button type="button" key={index}>
              {item.icon}
            </button>
          );
        })}
      </div>
    </div>
  );
};
const Leaderboard = ({ styleType, setModal, stopClickPropagation, onClose}) => {
  const handleClick = (e) => {
    if (stopClickPropagation) {
      e.stopPropagation(); 
    }
  };
  return (
    <div
      className={classNames(styles["leaderboard"], {
        [styles.uniq]: styleType === "uniq",
      })}
      onClick={handleClick}
    >
      <div className={styles["leaderboard__title"]}>
        <h5>Leaderboard {infoIcon}</h5>
        <button type="button" className={styles["leaderboard__search"]}>
          {searchIcon}
        </button>
        <button
          type="button"
          className={styles["leaderboard__close"]}
          onClick={onClose}
        >
          <span>{closeIcon}</span>
        </button>
      </div>
      <div className={styles["leaderboard__col"]}>
        {leaderboardList.map((item, index) => {
          return <Item itemData={item} key={index} setModal={setModal} />;
        })}
      </div>
    </div>
  );
};

export default Leaderboard;
