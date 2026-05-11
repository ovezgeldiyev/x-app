import React, { useState } from "react";
import styles from "./tile.module.scss";
import image from "@/assets/images/status/2.webp";
import { CustomButton } from "../custom-button/custom-button";
import qr from "@/assets/images/qr.webp";
import {
  chartIcon2,
  copyIcon,
  eagleNew,
  hourglassIcon,
  telegramNew,
  twitterNew,
} from "@/constants/SVG";
import classNames from "classnames";
import Tooltip from "../tooltip/tooltip";

const Tile = ({
  title = "Durex",
  description = "No matter who wins, we've got both covered",
  rank = 12,
  tier = "dom", // dom, legend, degen, norm
  tierLabel = "Dominator",
  tierTip = "$750 - $999",
  imageSrc = image,
  imageRatio = "default", // "3x1", "1x3", or "default"
}) => {
  const [showBoost, setShowBoost] = useState(false);

  return (
    <>
      <Tooltip title="Link copied" />
      <div className={styles["status"]}>
        <div className={styles["statusInfo"]}>
          <div className={styles["statusInfo__top"]}>
            <div
              className={classNames(
                styles["statusInfo__image"],
                imageRatio !== "default" && styles[`ratio${imageRatio}`]
              )}
            >
              <img src={imageSrc} alt="status" />
            </div>
            <div className={styles["statusInfo__social"]}>
              <a href="#">{eagleNew}</a>
              <a href="#">{telegramNew}</a>
              <a href="#">{twitterNew}</a>
            </div>
          </div>

          <div className={styles["statusInfo__title"]}>
            <h3>{title}</h3>
            <p>{description}</p>
          </div>

          <div className={styles["statusInfo__row"]}>
            <div className={styles["statusInfo__col"]}>
              <p>Rank</p>
              <h4>{rank}</h4>
            </div>

            <div className={styles["statusInfo__col"]}>
              <p>Tier</p>
              <div className={styles["tier__wrapper"]}>
                <div className={styles["tier__tip"]}>
                  <span>{tierTip}</span>
                </div>
                <div className={classNames(styles["tier"], styles[tier])}>
                  <span>{tierLabel}</span>
                </div>
              </div>
            </div>

            <div className={styles["statusInfo__col"]}>
              <p>Rank higher</p>
              <CustomButton
                title={"Boost"}
                styleType="primary"
                icon={chartIcon2}
                iconPos={"right"}
                onClick={() => setShowBoost((prev) => !prev)}
              />
            </div>
          </div>
        </div>

        {showBoost && (
          <div className={styles["boost"]}>
            <div className={styles["boost__title"]}>
              <h5>🔥 Boost Dogecoin’s Rank</h5>
            </div>

            <div className={styles["boost__content"]}>
              <p>
                Send $Cabali here <br /> to boost Dogecoin instantly 👇
              </p>
              <div className={styles["boost__address"]}>
                <div className={styles["boost__address-value"]}>
                  1nc1nerator11111111111111111111111111111111111111111111111111111111111111
                </div>
                <button type="button" aria-label="Copy">
                  <span>{copyIcon}</span>
                </button>
              </div>
            </div>
            <div className={styles["boostMain"]}>
              <div className={styles["boostMain__qr"]}>
                <img src={qr} alt="qr" />
              </div>
              <div className={styles["boostMain__icon"]}>{hourglassIcon}</div>
            </div>
            <div className={styles["boostProgress"]}>
              <div className={styles["boostProgress__title"]}>
                <h5>Next level</h5>
                <p>$23,117/$100,000</p>
              </div>
              <div className={styles["boostProgress__bar"]}>
                <span style={{ width: "65%" }}></span>
              </div>
            </div>
            <div className={styles["boostRank"]}>
              <h5>Boost Your Rank</h5>
              <div className={styles["boostRank__row"]}>
                <p>🥇Reach Rank #1 →</p>
                <p>3,000 $cabali</p>
              </div>
              <div className={styles["boostRank__row"]}>
                <p>⬆️ Move +2 spots →</p>
                <p>100 $Cabali</p>
              </div>
              <div className={styles["boostRank__row"]}>
                <p>⬆️ Move +1 spot →</p>
                <p>30 $Cabali</p>
              </div>
              <div className={styles["boostRank__row"]}>
                <p>🤝 Micro boost →</p>
                <p>Any amount</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default Tile;
