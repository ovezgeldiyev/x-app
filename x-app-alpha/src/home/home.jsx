import React, { useState, useEffect } from "react";
import styles from "./home.module.scss";
import Leaderboard from "@/components/leaderboard/leaderboard";
import Cart from "@/components/cart/cart";
import cloud from "@/assets/images/cloud.webp";
import tweet from "@/assets/images/tweet.webp";
import bg from "@/assets/images/main.webp";
import cup from "@/assets/images/cup.webp";
import stage from "@/assets/images/stage.webp";

import { cellList, cellList2 } from "@/constants/modul";

const Item = ({ itemData, setModal }) => {
  return (
    <div
      className={styles["item"]}
      role="button"
      onClick={() => setModal(itemData.modalType)}
    >
      <div className={styles["item__inner"]}>
        <img src={itemData.image} alt="image" />
      </div>
    </div>
  );
};

const Home = ({ setModal }) => {
  const [isLeaderboardActive, setIsLeaderboardActive] = useState(false);

  useEffect(() => {
    if (isLeaderboardActive && window.innerWidth <= 1024) {
      document.body.classList.add("active");
    } else {
      document.body.classList.remove("active");
    }

    return () => {
      document.body.classList.remove("active");
    };
  }, [isLeaderboardActive]);

  return (
    <div className={styles["home"]}>
      <div className="auto__container uniq">
        <div className={styles["home__inner"]}>
          <div className={styles["homeMain"]}>
            <div className={styles["homeMain__cloud"]}>
              <img src={cloud} alt="cloud" />
            </div>
            <div className={styles["homeContent"]}>
              <div className={styles["homeContent__bg"]}>
                <img src={bg} alt="bg" />
              </div>
              <div className={styles["homeContent__inner"]}>
                <div className={styles["homeContent__tweet"]}>
                  <img src={tweet} alt="tweet" />
                </div>
                <div className={styles["homeContent__text"]}>
                  <h4>
                    <b>
                      3..2..1 <br /> Pull it out
                    </b>
                  </h4>
                  <h4>We built 1,000,000 inches of 🍆</h4>
                  <p>
                    Split into 10,000 slices of ad space. <br />
                    Buy a slice → shill your project → print <br />
                    When they’re gone, results drop.
                  </p>
                  <button type="button" onClick={() => setModal("faq")}>
                    Learn more
                  </button>
                </div>
              </div>
              <div className={styles["homeContent__row"]}>
                <div className={styles["homeContent__col"]}>
                  {cellList.map((item, index) => (
                    <Item itemData={item} key={index} setModal={setModal} />
                  ))}
                </div>
                <div className={styles["homeContent__col"]}>
                  {cellList2.map((item, index) => (
                    <Item itemData={item} key={index} setModal={setModal} />
                  ))}
                </div>
              </div>
              <div className={styles["homeStage"]}>
                <img src={stage} alt="stage" />
              </div>
            </div>
          </div>

          <div
            className={styles["leaderboardBtn"]}
            onClick={() => setIsLeaderboardActive((prev) => !prev)}
          >
            <span>
              <img src={cup} alt="cup" />
            </span>
          </div>

          <div
            className={`${styles["home__col"]} ${
              isLeaderboardActive ? styles["active"] : ""
            }`}
            onClick={() => setIsLeaderboardActive(false)}
          >
            <Leaderboard
              styleType={"uniq"}
              setModal={setModal}
              stopClickPropagation
              onClose={() => setIsLeaderboardActive(false)}
            />
          </div>

          <div className={styles["home__cart"]}>
            <Cart />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
