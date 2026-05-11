import { searchIcon, tipIcon } from "@/constants/SVG";
import React from "react";
import styles from "../projects.module.scss";
import { shilledSlider } from "@/constants/modul";
import Slider from "react-slick";

const Shilled = () => {
  const settings = {
    dots: false,
    infinite: true,
    arrows: true,
    speed: 600,
    variableWidth: true,
    responsive: [
      {
        breakpoint: 650,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };
  return (
    <div className={styles["shilled"]}>
      <div className={styles["shilled__title"]}>
        <h5>Most shilled (24H)</h5>
      </div>
      <Slider {...settings} className={styles["shilled__slider"]}>
        {shilledSlider.map((item, index) => {
          return <ShilledItem itemData={item} key={index} />;
        })}
      </Slider>
      <div className={styles["input"]}>
        {searchIcon}
        <input type="search" placeholder="Enter CA, X handle or project name" />
      </div>
    </div>
  );
};
const ShilledItem = ({ itemData }) => {
  return (
    <div className={styles["shilledItem"]}>
      <div className={styles["shilledItem__icon"]}>
        <img src={itemData.token} alt="token" />
      </div>
      <div className={styles["shilledItem__name"]}>
        <h6>{itemData.name}</h6>
        <span>
          <img src={itemData.chain} alt="chain" />
        </span>
      </div>
      <div className={styles["shilledItem__price"]}>
        <p>MC</p>
        <p>
          <span>{itemData.price}</span>
        </p>
      </div>
      <div className={styles["shilledItem__foot"]}>
        <p>NM</p>
        <div className={styles["shilledItem__info"]}>
          {tipIcon}
          <span>Number of mentions</span>
        </div>
        <p>
          <b>{itemData.mentions}</b>
        </p>
      </div>
    </div>
  );
};
export default Shilled;
