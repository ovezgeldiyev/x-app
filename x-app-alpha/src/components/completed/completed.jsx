import React from "react";
import styles from "./completed.module.scss";
import { CustomButton } from "../custom-button/custom-button";
import cell from "@/assets/images/cart/cell.webp";
import { useNavigate } from "react-router-dom";

const Completed = () => {
  const navigate = useNavigate();

  return (
    <div className={styles["completed"]}>
      <h3>Your slice of d!ck is live</h3>
      <div className={styles["completed__main"]}>
        <h4>Order ID #1111</h4>
        <div className={styles["completed__image"]}>
          <span>
            <img src={cell} alt="cell" />
          </span>
        </div>
        <p>D!ck slices # 100, 101, 102</p>
      </div>
      <div className={styles["completed__content"]}>
        <h4>24-Hour Boost Active</h4>
        <p className="sm">
          We've added a golden frame to your slice of dick for enhanced
          visibility over the next <b>24 hours</b>
        </p>
      </div>
      <CustomButton
        title={"See it here"}
        styleType="primary"
        onClick={() => navigate("/")}
      />
    </div>
  );
};

export default Completed;
