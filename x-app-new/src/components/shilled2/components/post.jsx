import React from "react";
import {
  chartIcon,
  eyeIcon,
  percentageIcon,
  radarIcon,
  starIcon,
  uploadMid,
} from "@/constants/SVG";
import postAvatar from "@/assets/images/avatars/avatar-13.avif";
import verified from "@/assets/images/home/verified.svg";
import token from "@/assets/images/tokens/token-15.avif";

import styles from "../tweets2.module.scss";

const Post = () => {
  return (
    <div className={styles["post"]}>
      <div className={styles["post__content"]}>
        <div className={styles["post__top"]}>
          <div className={styles["post__avatar"]}>
            <img src={postAvatar} alt="avatar" />
          </div>
          <div className={styles["post__title"]}>
            <div className={styles["post__name"]}>
              <h6>CryptoSkull</h6>
              <div className={styles["post__verified"]}>
                <img src={verified} alt="verified" />
              </div>
            </div>
            <p>@MustStopMurad</p>
            <span></span>
            <p>2 days ago</p>
            <div className={styles["post__text"]}>
              <p>
                <b>$DSync</b> isn't a coin. it's a movement with a clear
                mission.
              </p>
            </div>
          </div>
        </div>
        <div className={styles["postToken"]}>
          <p>Mentioned token:</p>
          <span>
            <img src={token} alt="token" />
          </span>
          <h6>$DSync</h6>
        </div>
        <div className={styles["post__list"]}>
          <div className={styles["postInfo"]}>
            <span>{chartIcon}</span>
            <div className={styles["postInfo__text"]}>
              <h6>
                <b>14</b>X
              </h6>
              <p>Avg ROI </p>
            </div>
          </div>
          <div className={styles["postInfo"]}>
            <span>{percentageIcon}</span>
            <div className={styles["postInfo__text"]}>
              <h6>
                <b>1.07</b>X
              </h6>
              <p>Since posted </p>
            </div>
          </div>
          <div className={styles["postInfo"]}>
            <span>{radarIcon}</span>
            <div className={styles["postInfo__text"]}>
              <h6>
                <b>500</b>X
              </h6>
              <p>First call </p>
            </div>
          </div>
        </div>
      </div>
      <div className={styles["post__side"]}>
        <button
          type="button"
          aria-label="Button"
          onClick={(e) => e.currentTarget.classList.toggle(styles["active"])}
        >
          {eyeIcon} <span>Track this post</span>
        </button>
        <button
          type="button"
          aria-label="Button"
          onClick={(e) => e.currentTarget.classList.toggle(styles["active"])}
        >
          {starIcon} <span>Add to favorites</span>
        </button>
      </div>
    </div>
  );
};

export default Post;
