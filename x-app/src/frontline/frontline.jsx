import { CustomButton } from "@/components/custom-button/custom-button";
import React, { useState } from "react";
import styles from "./frontline.module.scss";
import placeholder from "@/assets/images/placeholder.avif";
import avatar from "@/assets/images/avatars/avatar-3.avif";
import { twitterIcon } from "@/constants/SVG";
import Menu from "@/components/menu/menu";

const Frontline = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };
  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <>
      <div className={styles["head"]}>
        <div className={styles["headBtn"]} onClick={toggleMenu}>
          <img src={avatar} alt="avatar" />
        </div>
        <div className={styles["headSocial"]}>{twitterIcon}</div>
      </div>
      <div className={styles["frontline"]}>
        <div className={styles["frontline__content"]}>
          <div className={styles["frontline__title"]}>
            <h3>Straight From the Frontline</h3>
          </div>
          <div className={styles["frontline__image"]}>
            <img src={placeholder} alt="placeholder" />
          </div>
          <CustomButton
            title="Let's talk"
            styleType="primary"
            onClick={() => {}}
          />
        </div>
      </div>
      <Menu isOpen={isMenuOpen} onClose={closeMenu} />
    </>
  );
};

export default Frontline;