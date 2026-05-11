import React, { useState } from "react";
import styles from "../calls.module.scss";
import { checkIcon, chevronBottom, crossIcon } from "@/constants/SVG";
import { feedFilter, feedFilter2 } from "@/constants/modul";
import classNames from "classnames";

const Filter = ({ isOpen, onClose }) => {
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
          <FilterSection title="Search Filters" items={feedFilter} />
          <FilterSection title="Performance Filters" items={feedFilter2} />
        </div>
      </div>
    </div>
  );
};

const FilterSection = ({ title, items }) => {
  const [isOpen, setIsOpen] = useState(true);

  const toggleSection = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className={styles["filterItem"]}>
      <div className={styles["filterItem__head"]} onClick={toggleSection}>
        <h5>{title}</h5>
        <span className={classNames({ [styles["active"]]: !isOpen })}>
          {chevronBottom}
        </span>
      </div>
      <div
        className={classNames(styles["filterItem__body"], {
          [styles["hidden"]]: !isOpen,
        })}
      >
        {items.map((item, index) => {
          return <FilterCol itemData={item} key={index} />;
        })}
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

export default Filter;
