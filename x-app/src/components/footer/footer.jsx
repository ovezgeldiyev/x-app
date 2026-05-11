import React from "react";
import styles from "./footer.module.scss";
import logo from "@/assets/images/logo.webp";
import image1 from "@/assets/images/footer/1.avif";
import image2 from "@/assets/images/footer/2.avif";
import { CustomButton } from "../custom-button/custom-button";
import classNames from "classnames";

const Footer = () => {
  return (
    <footer className={styles["footer"]}>
      <div className="auto__container big">
        <div className={styles["footer__inner"]}>
          <div className={styles["footer__inner-row"]}>
            <div className={styles["footer__inner-image"]}>
              <img src={image1} alt="image" />
            </div>
            <div className={styles["footer__inner-content"]}>
              <h6>Nikita</h6>
              <p>
                This is the X version crypto wants.
                <br /> You’re building the everything app. <br /> We’re the ones
                using it. <br /> <br />
                Hear us out, <br /> skip the guesswork.
                <br /> <br />
                DMs are open.
              </p>
              <CustomButton
                title="Let’s talk"
                styleType="primary"
                onClick={() => {}}
              />
            </div>
            <div
              className={classNames(
                styles["footer__inner-image"],
                styles["big"]
              )}
            >
              <img src={image2} alt="image" />
            </div>
          </div>
          <div className={styles["footer__inner-info"]}>
            <div className={styles["footer__inner-logo"]}>
              <img src={logo} alt="logo" />
            </div>
            <p>Helping shape the everything app for crypto</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
