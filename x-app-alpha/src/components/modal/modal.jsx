import React, { useEffect } from "react";
import classNames from "classnames";
import styles from "./modal.module.scss";
import { closeIcon, copyIcon } from "@/constants/SVG";
import { motion } from "framer-motion";
import ReactDom from "react-dom";
import { CustomButton } from "../custom-button/custom-button";
import Tooltip from "../tooltip/tooltip";

const Modal = ({ title, setModal, children, size, share }) => {
  const [showTooltip, setShowTooltip] = React.useState(false);

  const closeFunc = (e) => {
    if (!e || e.currentTarget === e.target) {
      setModal(null);
    }
  };

  const handleShareClick = () => {
    setShowTooltip(true);
  };

  useEffect(() => {
    document.body.classList.add("active");
    return () => {
      document.body.classList.remove("active");
    };
  }, []);

  const portalTarget = document.getElementById("popups");
  if (!portalTarget) {
    console.error("No element with ID 'popups' found in the DOM.");
    return null;
  }

  return ReactDom.createPortal(
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      exit={{ opacity: 0 }}
      onClick={closeFunc}
      className={classNames(styles["modal"], {
        [styles.sm]: size === "sm",
        [styles.big]: size === "big",
      })}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        exit={{ opacity: 0, y: 20 }}
        className={styles["modal__inner"]}
      >
        {title && (
          <div className={styles["modal__head"]}>
            <div className={styles["modal__head-title"]}>
              <h4>{title}</h4>
            </div>
            <div className={styles["modal__head-buttons"]}>
              {share && (
                <div className={styles["modal__head-button"]}>
                  <CustomButton
                    title={"Share"}
                    styleType="primary"
                    icon={copyIcon}
                    iconPos={"right"}
                    onClick={handleShareClick}
                  />
                  <Tooltip
                    title="Link copied!"
                    show={showTooltip}
                    onComplete={() => setShowTooltip(false)}
                  />
                </div>
              )}
              <button
                onClick={closeFunc}
                className={styles["closeBtn"]}
                type="button"
              >
                <span>{closeIcon}</span>
              </button>
            </div>
          </div>
        )}

        <div className={styles["modal__body"]}>
          {children ?? "No content available"}
        </div>
      </motion.div>
    </motion.div>,
    portalTarget
  );
};

export { Modal };
