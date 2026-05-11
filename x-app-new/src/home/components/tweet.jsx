import React from "react";
import styles from "../home.module.scss";
import { postsList } from "@/constants/modul";
import cabali from "@/assets/images/home/cabali.svg";
import verified from "@/assets/images/home/verified.svg";

import {
  dotsIcon,
  flagIcon,
  likeIcon,
  messageIcon,
  repostIcon,
  statisticsIcon,
  tweetIcon,
  twitterSm,
  uploadIcon,
} from "@/constants/SVG";
const PotsItem = ({ itemData, onCabaliClick }) => {
  return (
    <div className={styles["postsItem"]}>
      <div className={styles["postsItem__top"]}>
        <div className={styles["postsItem__avatar"]}>
          <img src={itemData.avatar} alt="avatar" />
        </div>
        <div className={styles["postsItem__content"]}>
          <div className={styles["postsItem__title"]}>
            <div className={styles["postsItem__name"]}>
              <h6>{itemData.name}</h6>
              {itemData.verified && (
                <div className={styles["postsItem__verified"]}>
                  <img src={verified} alt="verified" />
                </div>
              )}
              <div className={styles["postsItem__twitter"]}>{twitterSm}</div>
            </div>
            <p>{itemData.username}</p>
            <span></span>
            <p>{itemData.date}</p>
          </div>
          <div className={styles["postsItem__tools"]}>
            <button type="button" aria-label="Button">
              {tweetIcon}
            </button>
            <button type="button" aria-label="Button">
              {dotsIcon}
            </button>
          </div>
          <div className={styles["postsItem__text"]}>
            <p>{itemData.text}</p>
          </div>
        </div>
      </div>
      <div className={styles["postsItem__view"]}>
        <p>{itemData.time}</p> <span></span> <p>{itemData.fullDate}</p>{" "}
        <span></span>{" "}
        <p>
          <b>{itemData.viewInfo}</b> Views
        </p>
      </div>
      <div className={styles["postsItem__foot"]}>
        <div className={styles["postsItem__row"]}>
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
        <div className={styles["postsItem__buttons"]}>
          <div
            className={styles["postsItem__cabali"]}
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

const Tweet = ({ onItemClick }) => {
  return (
    <>
      {postsList.map((item, index) => {
        return (
          <PotsItem itemData={item} key={index} onCabaliClick={onItemClick} />
        );
      })}
    </>
  );
};

export default Tweet;
