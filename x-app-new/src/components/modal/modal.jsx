import React from "react";
import styles from "./modal.module.scss";
import { CustomButton } from "../custom-button/custom-button";

const Modal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className={styles["modal"]} onClick={onClose}>
      <div 
        className={styles["modal__inner"]} 
        onClick={(e) => e.stopPropagation()}
      >
        <div className={styles["modal__inner-title"]}>
          <h4>
            This is a Mockup <br />
            of the Everything App <br />
            (for crypto)
          </h4>
          <p>*Demo data</p>
        </div>
        <CustomButton
          title="Let me see"
          styleType="primary"
          onClick={onClose}
        />
      </div>
    </div>
  );
};

export default Modal;