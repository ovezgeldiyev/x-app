import React, { useState } from "react";
import styles from "../../kols.module.scss";
import { checkIcon, chevronBottom, crossIcon } from "@/constants/SVG";
import { postingFilter } from "@/constants/modul";
import classNames from "classnames";

const PostingFilter = ({ isOpen, onClose }) => {
  const [minValue, setMinValue] = useState(700000);
  const [maxValue, setMaxValue] = useState(1300000);

  const handleMinChange = (e) => {
    const value = Math.min(Number(e.target.value), maxValue - 100000);
    setMinValue(value);
  };

  const handleMaxChange = (e) => {
    const value = Math.max(Number(e.target.value), minValue + 100000);
    setMaxValue(value);
  };

  const formatNumber = (num) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(0)}K`;
    return num.toString();
  };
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
              <div className={styles["filterItem__check"]}>
                <p>First calls</p>
                <div className={styles["toggle"]}>
                  <input type="checkbox" />
                  <span></span>
                </div>
              </div>
              <div className={styles["filterFollow"]}>
                <h6>Followers</h6>
                <div className={styles["filterFollow__row"]}>
                  <div className={styles["filterFollow__input"]}>
                    <input
                      type="text"
                      value={formatNumber(minValue)}
                      onChange={(e) => {
                        const num =
                          parseInt(e.target.value.replace(/[^0-9]/g, "")) || 0;
                        setMinValue(Math.min(num, maxValue - 1));
                      }}
                    />
                  </div>
                  <div className={styles["filterFollow__input"]}>
                    <input
                      type="text"
                      value={formatNumber(maxValue)}
                      onChange={(e) => {
                        const num =
                          parseInt(e.target.value.replace(/[^0-9]/g, "")) || 0;
                        setMaxValue(Math.max(num, minValue + 1));
                      }}
                    />
                  </div>
                  <button type="button" aria-label="Ok">OK</button>
                </div>
                <div className={styles["range-slider"]}>
                  <div className={styles["slider"]}>
                    <div className={styles["slider__track"]}></div>
                    <div
                      className={styles["slider__range"]}
                      style={{
                        left: `${(minValue / 2000000) * 100}%`,
                        right: `${100 - (maxValue / 2000000) * 100}%`,
                      }}
                    ></div>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="2000000"
                    value={minValue}
                    onChange={(e) => {
                      const value = parseInt(e.target.value);
                      setMinValue(Math.min(value, maxValue - 1));
                    }}
                    className={styles["thumb thumb--left"]}
                  />
                  <input
                    type="range"
                    min="0"
                    max="2000000"
                    value={maxValue}
                    onChange={(e) => {
                      const value = parseInt(e.target.value);
                      setMaxValue(Math.max(value, minValue + 1));
                    }}
                    className={styles["thumb thumb--right"]}
                  />
                </div>
              </div>
              {postingFilter.map((item, index) => {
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
export default PostingFilter;
