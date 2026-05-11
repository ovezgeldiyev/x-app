import {
  homeIcon,
  messageIconSm,
  moreIcon,
  notifIcon,
  searchIcon,
  teamIcon,
  teamIcon2,
  tweetIcon,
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
      <Link to="/"  aria-label="Twitter" className={styles["sidebar__twitter"]}>
        <span>{twitterIcon}</span>
      </Link>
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
          aria-label="More page"
          className={classNames(styles["sidebar__link"], styles["mob"])}
        >
          {tweetIcon}
        </Link>
        <Link
          to="/"
          aria-label="Notification page"
          className={styles["sidebar__link"]}
        >
          {notifIcon}
          <b>Notification</b>
        </Link>
        {/* message button */}
        <Link
          to="/"
          aria-label="Messages page"
          className={classNames(styles["sidebar__link"], styles["notif"])}
        >
          {messageIconSm}
          <b>Messages</b>
          <sup>1</sup>
        </Link>
        <Link
          to="/"
          aria-label="More page"
          className={classNames(styles["sidebar__link"], styles["desc"])}
        >
          {moreIcon}
          <b>More</b>
        </Link>
        <Link
          to="/"
          aria-label="team page"
          className={classNames(styles["sidebar__link"], styles["mob"])}
        >
          {teamIcon2}
        </Link>
      </div>
    </aside>
  );
};

export default Sidebar;
