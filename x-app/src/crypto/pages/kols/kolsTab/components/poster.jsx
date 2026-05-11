import React from "react";
import styles from "../../kols.module.scss";
import verified from "@/assets/images/home/verified.svg";
import { starIcon, uploadMid } from "@/constants/SVG";
const Poster = ({ itemData }) => {
  return (
    <div className={styles["poster"]}>
      <div className={styles["post"]}>
        <div className={styles["post__content"]}>
          <div className={styles["post__top"]}>
            <h6>
              {itemData.id} <span></span>
            </h6>
            <div className={styles["post__avatar"]}>
              <img src={itemData.avatar} alt="avatar" />
            </div>
            <div className={styles["post__title"]}>
              <div className={styles["post__name"]}>
                <h6>{itemData.name}</h6>
                {itemData.verified && (
                  <div className={styles["post__verified"]}>
                    <img src={verified} alt="verified" />
                  </div>
                )}
                <p>{itemData.username}</p>
              </div>
            </div>
          </div>
          <div className={styles["post__foot"]}>
            <div className={styles["profile"]}>
              <div className={styles["profile__icon"]}>
                <img src={itemData.token} alt="token" />
              </div>
              <div className={styles["profile__name"]}>
                <h6>
                  {itemData.tokenName}
                  <span>
                    <img src={itemData.chain} alt="chain" />
                  </span>
                </h6>
                <p>{itemData.symbol}</p>
              </div>
            </div>
            <div className={styles["post__number"]}>
              <h6>{itemData.posts}</h6>
              <p>Posts</p>
            </div>
          </div>
        </div>
        <div className={styles["post__side"]}>
          <button
            type="button"
            aria-label="Button"
            onClick={(e) => e.currentTarget.classList.toggle(styles["active"])}
          >
            {starIcon} <span>Add to favorites</span>
          </button>
          <button type="button" aria-label="Button">
            {uploadMid} <span>Share</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Poster;
