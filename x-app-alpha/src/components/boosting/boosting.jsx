import React from "react";
import styles from "./boosting.module.scss";
import check from "@/assets/images/cart/check-circle.svg";
import { CustomButton } from "../custom-button/custom-button";
import { chartIcon2 } from "@/constants/SVG";

const Boosting = () => {
  return (
    <div className={styles["boosting"]}>
      <div className={styles["boosting__icon"]}>
        <img src={check} alt="check" />
      </div>
      <h3>Boosting was applied successfully</h3>
      <CustomButton
        title={"boost again"}
        styleType="primary"
        onClick={() => {}}
        icon={chartIcon2}
        iconPos={"right"}
      />
    </div>
  );
};

export default Boosting;
