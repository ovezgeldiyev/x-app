import { CustomButton } from "@/components/custom-button/custom-button";
import { chartIcon2, chevronLeft, skipIcon } from "@/constants/SVG";
import React, { useState } from "react";
import styles from "../upload.module.scss";
import Leaderboard from "@/components/leaderboard/leaderboard";
import FadeIn from "@/components/fadeIn";

const LeaderboardUpgrade = ({ setModal, setModal2, setStep }) => {
  const [show, setShow] = useState(false);

  return (
    <div className={styles["upload__row"]}>
      <div className={styles["content"]}>
        <div className={styles["content__top"]}>
          <div
            className={styles["content__back"]}
            onClick={() => setStep("upload")}
            role="button"
          >
            <span>{chevronLeft}</span>
          </div>
          <h4>Leaderboard Upgrade</h4>
        </div>

        <div className={styles["upgrade"]}>
          <div className={styles["upgrade__title"]}>
            <h3>Skip The Line</h3>
            <p className="sm">
              Join the leaderboard for $100 <br /> Where smart money hunts for
              alpha.
            </p>
          </div>

          <div className={styles["upgrade__more"]}>
            <button type="button" onClick={() => setShow((prev) => !prev)}>
              {show ? "Hide" : "Learn more"}
            </button>
            {show && (
              <FadeIn className={styles["upgrade__text"]}>
                <p>
                  You'll be front and center in our most trafficked section –
                  where serious investors actively search for the next big
                  opportunity.
                </p>
              </FadeIn>
            )}
          </div>

          <div className={styles["upgrade__buttons"]}>
            <CustomButton
              title={"🔥 Boost me"}
              styleType="secondary"
              icon={chartIcon2}
              iconPos={"right"}
              onClick={() => setModal2("boosting")}
            />
            <CustomButton
              title={"Skip"}
              styleType="primary"
              icon={skipIcon}
              iconPos={"right"}
              onClick={() => setStep("burn")}
            />
          </div>
        </div>
      </div>

      <div className={styles["upload__col"]}>
        <Leaderboard setModal={setModal}/>
      </div>
    </div>
  );
};

export default LeaderboardUpgrade;
