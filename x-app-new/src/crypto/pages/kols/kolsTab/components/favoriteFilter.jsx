import React from "react";
import styles from "../../kols.module.scss";
import { checkIcon, chevronBottom, crossIcon, sortIcon } from "@/constants/SVG";
import { favoriteFilter } from "@/constants/modul";
import classNames from "classnames";

const FavoriteFilter = ({ isOpen, onClose }) => {
  return (
    <div
      className={classNames(styles["filter"], { [styles["active"]]: isOpen })}
      onClick={onClose}
    >
      <div
        className={styles["filter__inner"]}
        onClick={(e) => e.stopPropagation()}
      >
        <div className={styles["filter__head"]}>
          <div className={styles["filter__title"]}>
            <button aria-label="Button" onClick={onClose}>
              {crossIcon}
            </button>
            <h5>Filters</h5>
          </div>
          <button aria-label="Button" type="button">
            Search
          </button>
        </div>
        <div className={styles["filter__body"]}>
          <div className={styles["filterItem"]}>
            <div className={styles["filterItem__head"]}>
              <h5>Search Filters</h5>
              <span>{chevronBottom}</span>
            </div>
            <div className={styles["filterItem__body"]}>
              <div className={styles["filterSort"]}>
                <h6>Sort by</h6>
                <div className={styles["filterSort__row"]}>
                  <button type="button" aria-label="Sort"> 
                    {sortIcon}
                    ROI
                  </button>
                </div>
              </div>
              {favoriteFilter.map((item, index) => {
                return <FilterCol itemData={item} key={index} />;
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
const FilterCol = ({ itemData }) => {
  return (
    <div className={styles["filterItem__col"]}>
      <h6>{itemData.title}</h6>
      {itemData.list.map((item, index) => {
        return (
          <label className={styles["filterItem__row"]} key={index}>
            <p>
              {item.chain ? (
                <span>
                  <img src={item.chain} alt="chain" />
                </span>
              ) : (
                ""
              )}
              {item.text}
            </p>
            <div className={styles["filterCheck"]}>
              <input type="checkbox" defaultChecked={item.checked} />
              <span>{checkIcon}</span>
            </div>
          </label>
        );
      })}
    </div>
  );
};
export default FavoriteFilter;
