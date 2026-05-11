import React from "react";
import cabali from "@/assets/images/home/cabali.svg";
import verified from "@/assets/images/home/verified.svg";
import styles from "../shilled2.module.scss";

import {
  dotsIcon,
  flagIcon,
  likeIcon,
  messageIcon,
  repostIcon,
  statisticsIcon,
  tweetIcon,
  uploadIcon,
} from "@/constants/SVG";
const Item = ({ itemData }) => {
  return (
    <div className={styles["item"]}>
      <div className={styles["item__top"]}>
        <div className={styles["item__avatar"]}>
          <img src={itemData.avatar} alt="avatar" />
        </div>
        <div className={styles["item__content"]}>
          <div className={styles["item__title"]}>
            <div className={styles["item__name"]}>
              <h6>{itemData.name}</h6>
              {itemData.verified && (
                <div className={styles["item__verified"]}>
                  <img src={verified} alt="verified" />
                </div>
              )}
            </div>
            <p className={styles["username"]}>{itemData.username}</p>
            <span></span>
            <p>{itemData.date}</p>
          </div>
          <div className={styles["item__tools"]}>
            <button type="button" aria-label="Button">
              {tweetIcon}
            </button>
            <button type="button" aria-label="Button">
              {dotsIcon}
            </button>
          </div>
          <div className={styles["item__text"]}>
            <p>{itemData.text}</p>
          </div>
        </div>
      </div>
      <div className={styles["item__foot"]}>
        <div className={styles["item__row"]}>
          <button type="button" aria-label="Button">
            <span>{messageIcon}</span>
            <p>{itemData.comments}</p>
          </button>
          <button type="button" aria-label="Button">
            <span>{repostIcon}</span>
            <p>{itemData.reposts}</p>
          </button>
          <button type="button" aria-label="Button">
            <span>{likeIcon}</span>
            <p>{itemData.likes}</p>
          </button>
          <button type="button" aria-label="Button">
            <span>{statisticsIcon}</span>
            <p>{itemData.views}</p>
          </button>
        </div>
        <div className={styles["item__buttons"]}>
          <div
            className={styles["item__cabali"]}
            onClick={() => onCabaliClick(itemData)}
          >
            <img src={cabali} alt="cabali" />
          </div>
          <button type="button" aria-label="Button">
            <span>{flagIcon}</span>
          </button>
          <button type="button" aria-label="Button">
            <span>{uploadIcon}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Item;
