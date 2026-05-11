import {
  homeIcon,
  messageIconSm,
  moreIcon,
  notifIcon,
  searchIcon,
  twitterIcon,
} from "@/constants/SVG";
import React from "react";
import { Link, NavLink } from "react-router-dom";
import styles from "./sidebar.module.scss";
import classNames from "classnames";
import avatar from "@/assets/images/avatars/avatar-2.avif";

const Sidebar = () => {
  return (
    <aside className={styles["sidebar"]}>
      <a href="#" aria-label="Twitter" className={styles["sidebar__twitter"]}>
        <span>{twitterIcon}</span>
      </a>
      <div className={styles["sidebar__links"]}>
        <NavLink
          to=""
          aria-label="Home page"
          className={styles["sidebar__link"]}
        >
          {homeIcon}
          <b>Home</b>
        </NavLink>
        <Link
          to="/crypto"
          aria-label="Crypto page"
          className={classNames(styles["sidebar__crypto"], styles["notif"])}
        >
          <span>
            <img src={avatar} alt="avatar" />
          </span>
          <b>Crypto</b>
        </Link>
        <Link
          to="/"
          aria-label="Explore page"
          className={styles["sidebar__link"]}
        >
          {searchIcon}
          <b>Explore</b>
        </Link>
        <Link
          to="/"
          aria-label="Notification page"
          className={styles["sidebar__link"]}
        >
          {notifIcon}
          <b>Notification</b>
        </Link>
        <Link
          to="/"
          aria-label="Messages page"
          className={styles["sidebar__link"]}
        >
          {messageIconSm}
          <b>Messages</b>
        </Link>
        <Link to="/" aria-label="More page" className={styles["sidebar__link"]}>
          {moreIcon}
          <b>More</b>
        </Link>
      </div>
    </aside>
  );
};

export default Sidebar;
