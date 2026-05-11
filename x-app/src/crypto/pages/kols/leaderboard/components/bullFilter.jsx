import React, { useState } from "react";
import styles from "../../kols.module.scss";
import { checkIcon, chevronBottom, crossIcon, sortIcon } from "@/constants/SVG";
import { bullFilter } from "@/constants/modul";
import classNames from "classnames";
import chain1 from "@/assets/images/chain/1.svg";
import chain2 from "@/assets/images/chain/2.svg";
import token1 from "@/assets/images/tokens/token-9.avif";
import token2 from "@/assets/images/tokens/token-10.avif";
import TokenSearch from "./token-search";

const BullFilter = ({ isOpen, onClose }) => {
  const [selectedTokens, setSelectedTokens] = useState([]);

  const mockTokens = [
    { name: "Dogwifhat", symbol: "$WIF", chain: chain2, icon: token1 },
    { name: "Ethereum", symbol: "$ETH", chain: chain1, icon: token2 },
  ];

  const handleTokenSelect = (token) => {
    if (!selectedTokens.some((t) => t.name === token.name)) {
      setSelectedTokens([...selectedTokens, token]);
    }
  };

  const handleRemoveToken = (tokenName) => {
    setSelectedTokens(selectedTokens.filter((t) => t.name !== tokenName));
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
          <button
            aria-label="Button"
            type="button"
            className={classNames({
              [styles["hidden"]]: selectedTokens.length === 0,
            })}
          >
            Search
          </button>
        </div>
        <div className={styles["filter__body"]}>
          <TokenSearch
            tokens={mockTokens}
            selectedTokens={selectedTokens}
            onSelect={handleTokenSelect}
            onRemove={handleRemoveToken}
          />
          <div className={styles["filterItem"]}>
            <div className={styles["filterItem__head"]}>
              <h5>Search Filters</h5>
              <span>{chevronBottom}</span>
            </div>
            <div className={styles["filterItem__body"]}>
              <div className={styles["filterSort"]}>
                <h6>Sort by</h6>
                <div className={styles["filterSort__row"]}>
                  <button type="button" aria-label="Button">
                    {sortIcon}
                    Shilled
                  </button>
                  <button type="button" aria-label="Button">
                    {sortIcon}
                    ROI
                  </button>
                  <button type="button" aria-label="Button">
                    {sortIcon}
                    Date
                  </button>
                </div>
              </div>
              {bullFilter.map((item, index) => {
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

export default BullFilter;
