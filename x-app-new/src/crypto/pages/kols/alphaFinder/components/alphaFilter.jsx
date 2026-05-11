import React, { useState } from "react";
import styles from "../../kols.module.scss";
import { checkIcon, chevronBottom, crossIcon } from "@/constants/SVG";
import { alphaFilter } from "@/constants/modul";
import classNames from "classnames";

const AlphaFilter = ({ isOpen, onClose }) => {
  const [followerMin, setFollowerMin] = useState(700000);
  const [followerMax, setFollowerMax] = useState(1300000);
  const [timeframeMin, setTimeframeMin] = useState(-5);
  const [timeframeMax, setTimeframeMax] = useState(30);

  const formatNumber = (num) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(0)}K`;
    return num.toString();
  };

  const formatTimeframe = (num) => {
    if (num === 0) return "Launch";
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
            <button onClick={onClose}>{crossIcon}</button>
            <h5>Filters</h5>
          </div>
          <button type="button" aria-label="Search">Search</button>
        </div>
        <div className={styles["filter__body"]}>
          <div className={styles["filterItem"]}>
            <div className={styles["filterItem__head"]}>
              <h5>Search Filters</h5>
              <span>{chevronBottom}</span>
            </div>
            <div className={styles["filterItem__body"]}>
              <div className={styles["filterFollow"]}>
                <h6>Timeframe</h6>
                <div className={styles["filterFollow__row"]}>
                  <div className={styles["filterFollow__input"]}>
                    <input
                      type="text"
                      value={formatTimeframe(timeframeMin)}
                      onChange={(e) => {
                        const num = parseInt(e.target.value.replace(/[^0-9-]/g, "")) || 0;
                        setTimeframeMin(Math.min(num, timeframeMax - 1));
                      }}
                    />
                  </div>
                  <p>to</p>
                  <div className={styles["filterFollow__input"]}>
                    <input
                      type="text"
                      value={formatTimeframe(timeframeMax)}
                      onChange={(e) => {
                        const num = parseInt(e.target.value.replace(/[^0-9-]/g, "")) || 0;
                        setTimeframeMax(Math.max(num, timeframeMin + 1));
                      }}
                    />
                  </div>
                  <p>days</p>
                </div>
                <div className={styles["filterFollow__frame"]}>
                  {[-5, 0, 5, 10, 15, 20, 25, 30].map((value) => (
                    <p key={value}>{value === 0 ? "Launch" : value}</p>
                  ))}
                </div>
                <div className={styles["range-slider"]}>
                  <div className={styles["slider"]}>
                    <div className={styles["slider__track"]}></div>
                    <div
                      className={styles["slider__range"]}
                      style={{
                        left: `${((timeframeMin + 5) / 35) * 100}%`,
                        right: `${100 - ((timeframeMax + 5) / 35) * 100}%`,
                      }}
                    ></div>
                  </div>
                  <input
                    type="range"
                    min="-5"
                    max="30"
                    value={timeframeMin}
                    onChange={(e) => {
                      const value = parseInt(e.target.value);
                      setTimeframeMin(Math.min(value, timeframeMax - 1));
                    }}
                    className={styles["thumb thumb--left"]}
                  />
                  <input
                    type="range"
                    min="-5"
                    max="30"
                    value={timeframeMax}
                    onChange={(e) => {
                      const value = parseInt(e.target.value);
                      setTimeframeMax(Math.max(value, timeframeMin + 1));
                    }}
                    className={styles["thumb thumb--right"]}
                  />
                </div>
              </div>
              <div className={styles["filterFollow"]}>
                <h6>Followers</h6>
                <div className={styles["filterFollow__row"]}>
                  <div className={styles["filterFollow__input"]}>
                    <input
                      type="text"
                      value={formatNumber(followerMin)}
                      onChange={(e) => {
                        const num = parseInt(e.target.value.replace(/[^0-9]/g, "")) || 0;
                        setFollowerMin(Math.min(num, followerMax - 1));
                      }}
                    />
                  </div>
                  <div className={styles["filterFollow__input"]}>
                    <input
                      type="text"
                      value={formatNumber(followerMax)}
                      onChange={(e) => {
                        const num = parseInt(e.target.value.replace(/[^0-9]/g, "")) || 0;
                        setFollowerMax(Math.max(num, followerMin + 1));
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
                        left: `${(followerMin / 2000000) * 100}%`,
                        right: `${100 - (followerMax / 2000000) * 100}%`,
                      }}
                    ></div>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="2000000"
                    value={followerMin}
                    onChange={(e) => {
                      const value = parseInt(e.target.value);
                      setFollowerMin(Math.min(value, followerMax - 1));
                    }}
                    className={styles["thumb thumb--left"]}
                  />
                  <input
                    type="range"
                    min="0"
                    max="2000000"
                    value={followerMax}
                    onChange={(e) => {
                      const value = parseInt(e.target.value);
                      setFollowerMax(Math.max(value, followerMin + 1));
                    }}
                    className={styles["thumb thumb--right"]}
                  />
                </div>
              </div>
              {alphaFilter.map((item, index) => {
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

export default AlphaFilter;