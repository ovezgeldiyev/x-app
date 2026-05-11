import {
  chevronLeft,
  copyIcon,
  eagleNew,
  telegramNew,
  twitterNew,
} from "@/constants/SVG";
import React, { useEffect, useState } from "react";
import styles from "../upload.module.scss";
import image from "@/assets/images/cart/cell.webp";
import classNames from "classnames";
import qr from "@/assets/images/qr.webp";

const Burn = ({ setModal, setStep  }) => {
  const [minutes, setMinutes] = useState(5);
  const [seconds, setSeconds] = useState(59);

  useEffect(() => {
    const interval = setInterval(() => {
      if (seconds > 0) {
        setSeconds((s) => s - 1);
      } else if (minutes > 0) {
        setMinutes((m) => m - 1);
        setSeconds(59);
      } else {
        clearInterval(interval);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [minutes, seconds]);

  return (
    <div className={styles["content"]}>
      <div className={styles["content__top"]}>
        <div
          className={styles["content__back"]}
          onClick={() => setStep("leaderboard")}
          role="button"
        >
          <span>{chevronLeft}</span>
        </div>
        <h4>Burn</h4>
      </div>
      <div className={styles["content__row"]}>
        <div className={styles["summary"]}>
          <div className={styles["summary__title"]}>
            <h4>Order summary</h4>
          </div>
          <div className={styles["summary__info"]}>
            <div className={styles["summary__image"]}>
              <img src={image} alt="image" />
            </div>
            <h5>Wade Warren</h5>
            <p>Best meme coin in the space</p>
          </div>
          <div className={styles["summary__social"]}>
            <a href="#">
              {twitterNew}
              <p>@wade_warren</p>
            </a>
            <a href="#">
              {telegramNew}
              <p>@wade_warren</p>
            </a>
            <a href="#">
              {eagleNew}
              <p>@wade_warren</p>
            </a>
          </div>
          <div className={styles["summaryFoot"]}>
            <div className={styles["summaryFoot__title"]}>
              <h5>Subtotal</h5>
            </div>
            <div className={styles["summaryFoot__row"]}>
              <div className={styles["summaryItem"]}>
                <p>D!ck slices #</p>
                <p>100, 101, 102</p>
              </div>
              <div className={styles["summaryItem"]}>
                <p>
                  30,045 <span>$Cabali</span>
                </p>
                <p>($300.45 USD)</p>
              </div>
            </div>
            <div
              className={classNames(styles["summaryFoot__row"], styles["lead"])}
            >
              <div className={styles["summaryItem"]}>
                <p>Leaderboard</p>
              </div>
              <div className={styles["summaryItem"]}>
                <p>
                  10,000 <span>$Cabali</span>
                </p>
                <p>($100 USD)</p>
              </div>
            </div>
            <div className={styles["summaryFoot__total"]}>
              <div className={styles["summaryItem"]}>
                <h6>Total</h6>
              </div>
              <div className={styles["summaryItem"]}>
                <h6>
                  40,045 <span>$cabali</span>
                </h6>
                <p>($400 USD)</p>
              </div>
            </div>
          </div>
        </div>

        <div className={styles["burn"]}>
          <div className={styles["burn__content"]}>
            <h4>
              Send <b>40,045</b>{" "}
              <b>
                <span>$Cabali</span>
              </b>
            </h4>
            <h4>to your unique burning address</h4>
            <p>
              Don’t have enough $cabali? Buy <a href="#">here</a>
            </p>
            <div className={styles["burn__address"]}>
              <div className={styles["burn__address-value"]}>
                1nc1nerator11111111111111111111111111111111
              </div>
              <button
                type="button"
                aria-label="Copy"
                onClick={() => setModal("completed")}
              >
                <span>{copyIcon}</span>
              </button>
            </div>
          </div>

          <div className={styles["burn__qr"]}>
            <img src={qr} alt="qr" />
          </div>

          <div className={styles["burn__foot"]}>
            <h5>Awaiting payment</h5>
            <div className={styles["burnTime"]}>
              <h3>
                <b>{String(minutes).padStart(2, "0")}</b>
                <small>m</small>
              </h3>
              <span>:</span>
              <h3>
                <b>{String(seconds).padStart(2, "0")}</b>
                <small>s</small>
              </h3>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Burn;
