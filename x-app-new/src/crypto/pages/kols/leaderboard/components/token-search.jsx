import React, { useState } from "react";
import styles from "../../kols.module.scss";
import classNames from "classnames";
import {
  checkIcon,
  chevronBottom,
  clearIcon,
  crossIcon,
  searchIcon,
} from "@/constants/SVG";

const TokenSearch = ({
  tokens,
  selectedTokens,
  onSelect,
  onRemove,
  onSearch,
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };

  const handleClearSearch = () => {
    setSearchQuery("");
  };

  const handleTokenSelect = (token) => {
    onSelect(token);
    setSearchQuery("");
  };

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  const handleSearchClick = () => {
    setIsDropdownOpen(false);
    if (typeof onSearch === "function") {
      onSearch();
    }
  };

  const filteredTokens = tokens.filter(
    (token) =>
      token.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      token.symbol.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className={styles["search"]}>
      <div className={styles["search__row"]}>
        <div className={styles["search__input"]}>
          {searchIcon}
          <input
            type="search"
            placeholder="Enter token name or CA"
            value={searchQuery}
            onChange={handleSearchChange}
          />
          <span
            className={classNames({
              [styles["active"]]: isDropdownOpen,
            })}
            onClick={toggleDropdown}
          >
            {chevronBottom}
          </span>
          {searchQuery && (
            <button
              type="button"
              aria-label="Button"
              onClick={handleClearSearch}
              className={styles["clearButton"]}
            >
              {clearIcon}
            </button>
          )}
        </div>
        {selectedTokens.length > 0 && (
          <button
            type="button"
            aria-label="Button"
            className={styles["search__button"]}
            onClick={handleSearchClick}
          >
            Search
          </button>
        )}
      </div>

      {isDropdownOpen && filteredTokens.length > 0 && (
        <div className={styles["search__col"]}>
          {filteredTokens.map((token, index) => (
            <div
              key={index}
              className={classNames(styles["searchItem"], {
                [styles["selected"]]: selectedTokens.some(
                  (t) => t.name === token.name
                ),
              })}
              onClick={() => handleTokenSelect(token)}
            >
              <div className={styles["searchItem__check"]}>{checkIcon}</div>
              <div className={styles["searchProfile"]}>
                <div className={styles["searchProfile__icon"]}>
                  <img src={token.icon} alt="token" />
                </div>
                <div className={styles["searchProfile__name"]}>
                  <h6>
                    {token.name}{" "}
                    <span>
                      <img src={token.chain} alt="chain" />
                    </span>
                  </h6>
                  <p>{token.symbol}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {selectedTokens.length > 0 && (
        <div className={styles["searchSelected__wrapper"]}>
          {selectedTokens.map((token, index) => (
            <div key={index} className={styles["searchSelected"]}>
              <span className={styles["searchSelected__check"]}>
                {checkIcon}
              </span>
              {token.verified ? <h6>{token.name}</h6> : <h6>{token.symbol}</h6>}

              {token.verified ? (
                ""
              ) : (
                <span className={styles["searchSelected__chain"]}>
                  <img src={token.chain} alt="chain" />
                </span>
              )}
              <button onClick={() => onRemove(token.name)}>{crossIcon}</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

TokenSearch.defaultProps = {
  onSearch: () => {},
};

export default TokenSearch;
