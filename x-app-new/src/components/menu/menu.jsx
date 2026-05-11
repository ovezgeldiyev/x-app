import {
  addsIcon,
  energyIcon,
  flagIcon,
  jobsIcon,
  listsIcon,
  monetizationIcon,
  plusIcon,
  profileIcon,
  settingsIcon,
  teamIcon,
  twitterIcon,
} from "@/constants/SVG";
import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import styles from "./menu.module.scss";
import classNames from "classnames";
import avatar from "@/assets/images/avatars/avatar-3.avif";
import verified from "@/assets/images/home/verified.svg";
import avatar2 from "@/assets/images/avatars/avatar-2.avif";

const Menu = ({ isOpen, onClose }) => {
  useEffect(() => {
    if (isOpen) {
      document.body.classList.add("active");
    } else {
      document.body.classList.remove("active");
    }
  }, [isOpen]);
  return (
    <div
      className={classNames(styles["menu"], {
        [styles["active"]]: isOpen,
      })}
      onClick={onClose}
    >
      <div
        className={styles["menu__inner"]}
        onClick={(e) => e.stopPropagation()}
      >
        <div className={styles["menuTop"]}>
          <div className={styles["menuTop__row"]}>
            <div className={styles["menuTop__avatar"]}>
              <img src={avatar} alt="avatar" />
            </div>
            <div className={styles["menuTop__close"]} onClick={onClose}>
              {plusIcon}
            </div>
          </div>
          <div className={styles["menuTop__name"]}>
            <h6>
              Nikita Bier
              <span>
                <img src={verified} alt="avatar" />
              </span>
            </h6>
            <p>@nikitabier</p>
          </div>
          <div className={styles["menuTop__info"]}>
            <p>
              <b>1,945</b> Following
            </p>
            <p>
              <b>544.9K</b> Followers
            </p>
          </div>
        </div>
        <div className={styles["menu__links"]}>
          <Link to="/" className={styles["menu__link"]}>
            {profileIcon}
            <b>Profile</b>
          </Link>
          <Link
            to="/crypto"
            className={classNames(styles["menu__crypto"], styles["notif"])}
          >
            <span>
              <img src={avatar2} alt="avatar" />
            </span>
            <b>Crypto</b>
          </Link>
          <Link to="/" className={styles["menu__link"]}>
            {twitterIcon}
            <b>Premium</b>
          </Link>
          <Link to="/" className={styles["menu__link"]}>
            {teamIcon}
            <b>Communities</b>
          </Link>
          <Link to="/" className={styles["menu__link"]}>
            {listsIcon}
            <b>Lists</b>
          </Link>
          <Link to="/" className={styles["menu__link"]}>
            {flagIcon}
            <b>Bookmarks</b>
          </Link>
          <Link to="/" className={styles["menu__link"]}>
            {energyIcon}
            <b>Verified Orgs</b>
          </Link>
          <Link to="/" className={styles["menu__link"]}>
            {monetizationIcon}
            <b>Monetization</b>
          </Link>
          <Link to="/" className={styles["menu__link"]}>
            {addsIcon}
            <b>Ads</b>
          </Link>
          <Link to="/" className={styles["menu__link"]}>
            {jobsIcon}
            <b>Jobs</b>
          </Link>
          <Link to="/" className={styles["menu__link"]}>
            {settingsIcon}
            <b>Settings and privacy</b>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Menu;
