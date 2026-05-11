import { closeIcon } from "@/constants/SVG";
import React, { useEffect } from "react";
import styles from "./shilled2.module.scss";
import Item from "./components/item";
import { shilledList } from "@/constants/modul";

const Shilled2 = ({ isOpen, onClose }) => {
  useEffect(() => {
    if (isOpen) {
      document.body.classList.add("noScroll");
    } else {
      document.body.classList.remove("noScroll");
    }
    return () => {
      document.body.classList.remove("noScroll");
    };
  }, [isOpen]);

  if (!isOpen) return null;

  // Get the first tweet and remaining tweets
  const firstTweet = shilledList?.[0];
  const remainingTweets = shilledList?.slice(1) || [];

  return (
    <div className={styles["tweets"]} onClick={onClose}>
      <div
        className={styles["tweets__inner"]}
        onClick={(e) => e.stopPropagation()}
      >
        <div className={styles["tweetsTop"]}>
          <div className={styles["tweetsTop__close"]} onClick={onClose}>
            {closeIcon}
          </div>
          <div className={styles["tweetsTop__title"]}>
            <h6>Total tweets:</h6>
            <p>200 times</p>
          </div>
        </div>

        <div className={styles["tweetsBody"]}>
          <div className={styles["tweetsBody__tag"]}>First to call</div>
          {firstTweet && <Item itemData={firstTweet} key={firstTweet.id} />}
        </div>

        <div className={styles["tweetsInfo"]}>
          <p>Our AI classified the above tweet as a Call.</p>
          <h6>Do you agree?</h6>
          <div className={styles["tweetsInfo__buttons"]}>
            <button
              type="button"
              aria-label="Agree"
              className={styles["primary"]}
            >
              Agree
            </button>
            <button type="button" aria-label="Not a call">
              Not a call
            </button>
          </div>
        </div>

        {remainingTweets.length > 0 && (
          <div className={styles["tweets__col"]}>
            {remainingTweets.map((item) => (
              <Item itemData={item} key={item.id} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Shilled2;
