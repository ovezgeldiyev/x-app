import React from "react";
import styles from "../../kols.module.scss";
import verified from "@/assets/images/home/verified.svg";

const CabalItem = ({ itemData, onRoiClick }) => {
  const handleButtonClick = (tweets, title, value) => {
    onRoiClick({
      tweets,
      title,
      value,
    });
  };

  return (
    <div className={styles["cabalItem"]}>
      <div className={styles["td"]}>
        <div className={styles["cabalItem__profile"]}>
          <div className={styles["cabalItem__avatar"]}>
            <img src={itemData.avatar} alt="avatar" />
          </div>
          <div className={styles["cabalItem__name"]}>
            <h6>
              <b>
              {itemData.name}
              </b>
              {itemData.verified && (
                <span>
                  <img src={verified} alt="avatar" />
                </span>
              )}
            </h6>
            <p>{itemData.username}</p>
          </div>
        </div>
      </div>
      <div className={styles["td"]}>{itemData.score}</div>
      <div className={styles["td"]}>
        <button
          type="button"
          aria-label="Button"
          className={styles["finder__button"]}
          onClick={(e) => {
            e.stopPropagation();
            handleButtonClick(
              itemData.tweets,
              "$WIF",
              `${itemData.post1} posts`
            );
          }}
        >
          {itemData.post1}
        </button>
      </div>
      <div className={styles["td"]}>
        <button
          type="button"
          aria-label="Button"
          className={styles["finder__button"]}
          onClick={(e) => {
            e.stopPropagation();
            handleButtonClick(
              itemData.tweets,
              "$POPCAT",
              `${itemData.post1} posts`
            );
          }}
        >
          {itemData.post2}
        </button>
      </div>
      <div className={styles["td"]}>
        <button
          type="button"
          aria-label="Button"
          className={styles["finder__button"]}
          onClick={(e) => {
            e.stopPropagation();
            handleButtonClick(
              itemData.tweets,
              "$DOGE",
              `${itemData.post1} posts`
            );
          }}
        >
          {itemData.post3}
        </button>
      </div>
    </div>
  );
};

export default CabalItem;
