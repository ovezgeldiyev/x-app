import { closeIcon } from "@/constants/SVG";
import React, { useEffect } from "react";
import styles from "./tweets.module.scss";
import Item from "./components/item";

const Tweets = ({ 
  isOpen, 
  onClose, 
  tweets, 
  title = "Number of times called:", 
  value = "200 times" 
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
          <div className={styles["tweetsTop__title"]}>
            <h6>{title}</h6>
            <p>{value}</p>
          </div>
        </div>
        <div className={styles["tweets__col"]}>
          {tweets?.map((item) => (
            <Item itemData={item} key={item.id} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Tweets;