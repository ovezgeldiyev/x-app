import { useState, useEffect } from "react";
import Post from "@/components/post/post";
import { overlayList } from "@/constants/modul";
import styles from "./goal.module.scss";
import Overlay from "@/components/overlay/overlay";

const Goal = () => {
  const [selectedOverlay, setSelectedOverlay] = useState(null);

  const handlePostClick = (item) => {
    setSelectedOverlay(item);
  };

  useEffect(() => {
    if (selectedOverlay) {
      document.body.classList.add("active");
    } else {
      document.body.classList.remove("active");
    }

    return () => {
      document.body.classList.remove("active");
    };
  }, [selectedOverlay]);

  return (
    <>
      <div className={styles["goal"]}>
        <div className="auto__container">
          <div className={styles["goal__inner"]}>
            <div className={styles["goal__inner-content"]}>
              <h1 className="sm">Goal</h1>
              <div className={styles["goal__inner-text"]}>
                <p>
                  <b>We want a crypto section inside X</b>
                  <br /> <br /> The Biggest Alpha Challenge was created to get
                  Elon’s attention and inspire X to integrate the crypto tools
                  we all need.
                  <br /> <br />
                  Example: <br /> The Cabali Button: One tap to print harder
                  than the Fed.
                </p>
              </div>
              <div className={styles["goal__inner-post"]}>
                <Post onItemClick={handlePostClick} />
              </div>
              <div className={styles["goal__inner-text"]}>
                <p>
                  We want X to be our everything app. No more duct-taping 3rd
                  party apps just to find alpha. <br />
                  We hate friction so we built the solution. <br /> <br /> A
                  personal note to Elon Musk and Nikita Bier (X’s head of
                  product): <br /> When your users are creating the features
                  that they want, rest assured this is the ultimate market
                  signal. <br />
                  Check out the full vision{" "}
                  <a href="https://cabali.org/everythingapp" target="_blank">
                    here
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {selectedOverlay && (
        <Overlay
          itemData={overlayList[0]}
          onClose={() => setSelectedOverlay(null)}
        />
      )}
    </>
  );
};

export default Goal;
