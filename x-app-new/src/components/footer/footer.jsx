import React, { useEffect, useState } from "react";
import styles from "./footer.module.scss";
import image1 from "@/assets/images/footer/cabali.avif";
import image2 from "@/assets/images/footer/elon.avif";
import classNames from "classnames";
import side from "@/assets/images/footer/side.avif";
import bg from "@/assets/images/footer/bg.avif";
import border from "@/assets/images/footer/border.avif";
import { copyIcon, eagleIcon, telegram, twitter } from "@/constants/SVG";
import { AnimatePresence } from "framer-motion";

const Footer = () => {
  const [copied, setCopied] = useState(false);
  const address = "8CrskYSHXrSiPAwud3X1CVLD8spG8og3VCk5UX8Ypump";
  useEffect(() => {
    setTimeout(() => {
      setCopied(false);
    }, 2000);
  }, [copied]);
  return (
    <>
      <div className={styles["join"]}>
        <div className="auto__container big">
          <div className={styles["join__inner"]}>
            <div className={styles["joinImage"]}>
              <img src={image1} alt="image" />
            </div>
            <div className={styles["joinContent"]}>
              <h5>
                Do you want X <br /> to build this version? ☝️
              </h5>
              <div className={styles["joinContent__row"]}>
                <div className={styles["joinContent__col"]}>
                  <button type="button" aria-label="No">
                    <span>🙅‍♂️ No</span>
                  </button>
                  <p>This better be good.</p>
                </div>
                <div className={styles["joinContent__col"]}>
                  <button type="button" aria-label="Yes">
                    <span>🔥 Yes</span>
                  </button>
                  <p>Burn for proof of demand</p>
                </div>
              </div>
            </div>
            <div className={classNames(styles["joinImage"], styles["big"])}>
              <img src={image2} alt="image" />
            </div>
          </div>
        </div>
      </div>
      <footer className={styles["footer"]}>
        <div className={styles["footer__bg"]}>
          <div className={styles["footer__bg-side"]}>
            <img src={side} alt="illusion" />
          </div>
          <div className={styles["footer__bg-side"]}>
            <img src={side} alt="illusion" />
          </div>
        </div>
        <div className="auto__container">
          <div className={styles["footer__inner"]}>
            <div className={styles["input"]}>
              <div className={styles["input__semi"]}>CA:</div>
              <p>{address}</p>
              <button
                type="button"
                aria-label="Button"
                onClick={() => {
                  navigator.clipboard.writeText(address);
                  setCopied(true);
                }}
              >
                <img src={border} alt="border" />
                {copyIcon}
                <AnimatePresence>
                  {copied && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.4 }}
                      exit={{ opacity: 0 }}
                      className={styles["tooltip"]}
                    >
                      Copied
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>
            </div>
            <div className={styles["social"]}>
              <a href="#" aria-label="Twitter">
                <span>
                  <img src={bg} alt="bg" />
                  {twitter}
                </span>
              </a>
              <a href="#" aria-label="Telegram">
                <span>
                  <img src={bg} alt="bg" />
                  {telegram}
                </span>
              </a>
              <a href="#" aria-label="Eagle">
                <span>
                  <img src={bg} alt="bg" />
                  {eagleIcon}
                </span>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
