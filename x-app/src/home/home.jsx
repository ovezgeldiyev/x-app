import React, { useState } from "react";
import styles from "./home.module.scss";
import avatar from "@/assets/images/avatars/avatar-3.avif";
import arrows from "@/assets/images/home/arrows.avif";
import arrowsMob from "@/assets/images/home/arrows-mob.avif";

import {
  postIcon1,
  postIcon2,
  postIcon3,
  postIcon4,
  postIcon5,
  postIcon6,
  postIcon7,
  twitterIcon,
} from "@/constants/SVG";
import Tweet from "./components/tweet";
import Modal from "@/components/modal/modal";
import Overlay from "@/components/overlay/overlay";
import { overlayList } from "@/constants/modul";
import Menu from "@/components/menu/menu";
import { OptimizedImage } from "@/components/optimized-image";

const Home = () => {
  const [selectedItem, setSelectedItem] = useState(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(true);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);
  const closeModal = () => setIsModalOpen(false);

  return (
    <>
      <div className={styles["home"]}>
        <div className={styles["head"]}>
          <div className={styles["headBtn"]} onClick={toggleMenu}>
            <img src={avatar} alt="avatar" />
          </div>
          <div className={styles["headSocial"]}>{twitterIcon}</div>
        </div>
        <div className={styles["home__content"]}>
          <div className={styles["home__tabs"]}>
            <button
              type="button"
              aria-label="Button"
              className={styles["active"]}
            >
              <span>For you</span>
            </button>
            <button type="button" aria-label="Button">
              <span>Following</span>
            </button>
          </div>
          <div className={styles["homeInfo"]}>
            <div className={styles["homeInfo__profile"]}>
              <span>
                <img src={avatar} alt="avatar" />
              </span>
              <p>What's happening?</p>
            </div>
            <div className={styles["homeInfo__row"]}>
              <div className={styles["homeInfo__links"]}>
                <a href="#" aria-label="Post icon">
                  {postIcon1}
                </a>
                <a href="#" aria-label="Post icon">
                  {postIcon2}
                </a>
                <a href="#" aria-label="Post icon">
                  {postIcon3}
                </a>
                <a href="#" aria-label="Post icon">
                  {postIcon4}
                </a>
                <a href="#" aria-label="Post icon">
                  {postIcon5}
                </a>
                <a href="#" aria-label="Post icon">
                  {postIcon6}
                </a>
                <a href="#" aria-label="Post icon">
                  {postIcon7}
                </a>
              </div>
              <button
                type="button"
                aria-label="Button"
                className={styles["homeInfo__post"]}
              >
                Post
              </button>
            </div>
          </div>
          <div className={styles["tweet"]}>
            <Tweet onItemClick={setSelectedItem} />
          </div>
          <div className={styles["home__arrows"]}>
            <OptimizedImage
              src={arrows}
              mobileSrc={arrowsMob}
              alt="arrows"
              width={560}
              height={480}
              mobileWidth={418}
              mobileHeight={300}
              breakpoint="750px"
              priority={true}
            />
          </div>
        </div>
        <Modal isOpen={isModalOpen} onClose={closeModal} />
        {selectedItem && (
          <Overlay
            itemData={overlayList[0]}
            onClose={() => setSelectedItem(null)}
          />
        )}
      </div>
      <Menu isOpen={isMenuOpen} onClose={closeMenu} />
    </>
  );
};

export default Home;
