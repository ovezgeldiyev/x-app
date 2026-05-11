import React, { useEffect, useState } from "react";
import styles from "./status.module.scss";
import image from "@/assets/images/status/1.webp";
import { CustomButton } from "../custom-button/custom-button";
import { cartIcon, eagleNew, telegramNew, twitterNew } from "@/constants/SVG";
import { useNavigate } from "react-router-dom";

const Status = () => {
  const navigate = useNavigate();

  // ⏳ Initial countdown: 3 days 23 hours 59 minutes 59 seconds
  const [timeLeft, setTimeLeft] = useState({
    days: 3,
    hours: 23,
    minutes: 59,
    seconds: 59,
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        let { days, hours, minutes, seconds } = prev;

        if (seconds > 0) {
          seconds -= 1;
        } else {
          seconds = 59;
          if (minutes > 0) {
            minutes -= 1;
          } else {
            minutes = 59;
            if (hours > 0) {
              hours -= 1;
            } else {
              hours = 23;
              if (days > 0) {
                days -= 1;
              } else {
                clearInterval(interval); // ⛔ stop when timer hits zero
              }
            }
          }
        }

        return { days, hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className={styles["status"]}>
      <div className={styles["statusInfo"]}>
        <div className={styles["statusInfo__top"]}>
          <div className={styles["statusInfo__image"]}>
            <img src={image} alt="image" />
          </div>
          <div className={styles["statusInfo__social"]}>
            <a href="#">{eagleNew}</a>
            <a href="#">{telegramNew}</a>
            <a href="#">{twitterNew}</a>
          </div>
        </div>
        <div className={styles["statusInfo__title"]}>
          <h3>Pepe</h3>
          <p>The OG meme</p>
        </div>
      </div>

      <div className={styles["statusTime__wrapper"]}>
        <h4>Spot lost in</h4>
        <div className={styles["statusTime"]}>
          <h3>
            <b>{String(timeLeft.days).padStart(2, "0")}</b>
            <small>d</small>
          </h3>
          <span>:</span>
          <h3>
            <b>{String(timeLeft.hours).padStart(2, "0")}</b>
            <small>h</small>
          </h3>
          <span>:</span>
          <h3>
            <b>{String(timeLeft.minutes).padStart(2, "0")}</b>
            <small>m</small>
          </h3>
          <span>:</span>
          <h3>
            <b>{String(timeLeft.seconds).padStart(2, "0")}</b>
            <small>s</small>
          </h3>
        </div>
      </div>

      <div className={styles["statusFoot"]}>
        <p>Make it yours</p>
        <CustomButton
          title={"Buy now"}
          styleType="primary"
          icon={cartIcon}
          iconPos={"right"}
          onClick={() => navigate("/upload")}
        />
      </div>
    </div>
  );
};

export default Status;
