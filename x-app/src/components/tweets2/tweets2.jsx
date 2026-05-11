import { closeIcon } from "@/constants/SVG";
import React, { useEffect } from "react";
import styles from "./tweets2.module.scss";
import Item from "./components/item";
import Post from "./components/post";
import { tweetsList } from "@/constants/modul";

const Tweets2 = ({
  isOpen,
  onClose,
  tweets,
  title = "Number of times called:",
  value = "200 times",
}) => {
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
        </div>
        <div className={styles["tweetsMain"]}>
          <div className={styles["tweetsMain__title"]}>
            <h6>First tweet</h6>
          </div>
          <Post />
        </div>
        <div className={styles["tweets__title"]}>
          <h6>
            All tweets <b>5</b>
          </h6>
        </div>
        <div className={styles["tweets__col"]}>
          {tweetsList?.map((item) => (
            <Item itemData={item} key={item.id} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Tweets2;
