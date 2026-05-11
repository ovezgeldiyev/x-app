import React, { useState } from "react";
import styles from "../../kols.module.scss";
import TokenSearch from "../../leaderboard/components/token-search";
import AlphaFilter from "../../alphaFinder/components/alphaFilter";
import { filterIcon } from "@/constants/SVG";
import token1 from "@/assets/images/avatars/avatar-27.avif";
import token2 from "@/assets/images/avatars/avatar-28.avif";
import token3 from "@/assets/images/avatars/avatar-29.avif";
import Suspected from "./suspected";
import verified from "@/assets/images/home/verified.svg";

const Members = () => {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedTokens, setSelectedTokens] = useState([]);
  const [hasSearched, setHasSearched] = useState(false);

  const toggleFilter = () => setIsFilterOpen(!isFilterOpen);

  const mockTokens = [
    {
      name: "Alpha Scout",
      symbol: "@AlphaScout",
      chain: verified,
      icon: token1,
      verified: verified,
    },
    {
      name: "Alpha Fox",
      symbol: "@AlphaScout",
      chain: verified,
      icon: token2,
      verified: verified,
    },
    {
      name: "Alpha Watson",
      symbol: "@AlphaScout",
      chain: verified,
      icon: token3,
      verified: verified,
    },
  ];
  const handleTokenSelect = (token) => {
    if (!selectedTokens.some((t) => t.name === token.name)) {
      setSelectedTokens([...selectedTokens, token]);
    }
  };

  const handleRemoveToken = (tokenName) => {
    setSelectedTokens(selectedTokens.filter((t) => t.name !== tokenName));
  };

  const handleSearch = () => {
    setHasSearched(true);
  };
  return (
    <div className={styles["cabalMain"]}>
      <div className={styles["cabalMain__title"]}>
        <p>
          Pick 2+ KOLs and set a timeframe. We’ll show you the tokens they all
          pushed during that period exposing overlapping campaigns.
        </p>
      </div>
      <TokenSearch
        tokens={mockTokens}
        selectedTokens={selectedTokens}
        onSelect={handleTokenSelect}
        onRemove={handleRemoveToken}
        onSearch={handleSearch}
      />
      <AlphaFilter isOpen={isFilterOpen} onClose={toggleFilter} />
      <div className={styles["alpha__tools"]}>
        <button
          type="button"
          aria-label="Button"
          className={styles["filterBtn"]}
          onClick={toggleFilter}
        >
          {filterIcon}
          Filters
        </button>
      </div>
      {hasSearched && (
        <>
          <Suspected />
        </>
      )}
    </div>
  );
};

export default Members;
