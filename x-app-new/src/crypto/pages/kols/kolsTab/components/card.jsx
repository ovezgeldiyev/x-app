import React, { useState } from "react";
import styles from "../../kols.module.scss";
import verified from "@/assets/images/home/verified.svg";
import { chevronBottom, starIcon, uploadMid } from "@/constants/SVG";
import { motion } from "framer-motion";
import Shilled2 from "@/components/shilled2/shilled2";
import { tweetsList } from "@/constants/modul";

const Card = ({ itemData }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showShilled, setShowShilled] = useState(false);
  const [currentTweets, setCurrentTweets] = useState([]);
  const toggleExpand = () => {
    setIsExpanded(!isExpanded);
  };

  const handleShilledClick = (tweets) => {
    setCurrentTweets(tweetsList);
    setShowShilled(true);
  };
  return (
    <div className={styles["card"]}>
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
          <div className={styles["post__list"]}>
            {itemData.list.map((item, index) => {
              return (
                <div className={styles["postInfo"]} key={index}>
                  {item.icon && <span>{item.icon}</span>}
                  <div className={styles["postInfo__text"]}>
                    <h6>
                      <b>{item.number}</b>
                      {item.times}
                    </h6>
                    <p>
                      {item.name} {isExpanded && <i>🚀</i>}{" "}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <div className={styles["post__side"]}>
          <button
            type="button" aria-label="Button"
            className={itemData.favorite && styles["active"]}
            onClick={(e) => e.currentTarget.classList.toggle(styles["active"])}
          >
            {starIcon} <span>Add to favorites</span>
          </button>
          <button type="button" aria-label="Button">
            {uploadMid} <span>Share</span>
          </button>
          <button
            type="button" aria-label="Button"
            onClick={toggleExpand}
            className={isExpanded ? styles["expanded"] : ""}
          >
            {chevronBottom}
          </button>
        </div>
      </div>
      {isExpanded && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
          exit={{ opacity: 0 }}
          className={styles["card__body"]}
        >
          {itemData.body.map((item, index) => {
            return (
              <div className={styles["cardItem"]} key={index}>
                <div className={styles["cardItem__top"]}>
                  <h6>
                    {item.id} <span></span>
                  </h6>
                  <div className={styles["profile"]}>
                    <div className={styles["profile__icon"]}>
                      <img src={item.token} alt="token" />
                    </div>
                    <div className={styles["profile__name"]}>
                      <h6>
                        {item.name}
                        <span>
                          <img src={item.chain} alt="chain" />
                        </span>
                      </h6>
                      <p>{item.symbol}</p>
                    </div>
                  </div>
                </div>
                <div className={styles["cardItem__row"]}>
                  {item.body.map((col, colIndex) => {
                    return (
                      <div
                        className={styles["cardItem__col"]}
                        key={colIndex}
                        onClick={() =>
                          colIndex === 0 && handleShilledClick(item.tweets)
                        }
                      >
                        <p>{col.title}</p>
                        <h6>
                          {col.currency && <b>{col.currency}</b>}
                          {col.number}
                          {col.times && <span>{col.times}</span>}
                        </h6>
                        <p>
                          {col.text} {col.info && <span>{col.info}</span>}{" "}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </motion.div>
      )}
      {showShilled && (
        <Shilled2
          isOpen={showShilled}
          onClose={() => setShowShilled(false)}
          tweets={tweetsList}
          title="Shilled"
          value="200 times"
        />
      )}
    </div>
  );
};

export default Card;
