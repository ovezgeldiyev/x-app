import { chartIcon } from "@/constants/SVG";
import React from "react";
import styles from "../../kols.module.scss";
import Slider from "react-slick";
import verified from "@/assets/images/home/verified.svg";
import { performSlider } from "@/constants/modul";

const Perform = () => {
  const settings = {
    dots: false,
    infinite: false,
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
    <div className={styles["perform"]}>
      <div className={styles["perform__title"]}>
        <h5>Top Performing KOLs</h5>
      </div>
      <Slider {...settings} className={styles["perform__slider"]}>
        {performSlider.map((item, index) => {
          return <PerformItem itemData={item} key={index} />;
        })}
      </Slider>
    </div>
  );
};
const PerformItem = ({ itemData }) => {
  return (
    <div className={styles["performItem"]}>
      <div className={styles["performItem__icon"]}>
        <img src={itemData.token} alt="token" />
      </div>
      <div className={styles["performItem__name"]}>
        <h6>{itemData.name}</h6>
        <span>
          <img src={verified} alt="verified" />
        </span>
      </div>
      <div className={styles["performItem__foot"]}>
        {itemData.icon}
        <div className={styles["performItem__info"]}>
          <h6> <b>{itemData.number}</b>X</h6>
          <p>{itemData.roi}</p>
        </div>
      </div>
    </div>
  );
};
export default Perform;
