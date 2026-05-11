import React, { useState } from "react";
import styles from "../../kols.module.scss";
import chain1 from "@/assets/images/chain/1.svg";
import chain2 from "@/assets/images/chain/2.svg";
import token1 from "@/assets/images/tokens/token-9.avif";
import token2 from "@/assets/images/tokens/token-10.avif";
import token3 from "@/assets/images/tokens/token-17.avif";
import TokenSearch from "../../leaderboard/components/token-search";
import AlphaFilter from "../../alphaFinder/components/alphaFilter";
import { filterIcon } from "@/constants/SVG";
import Suspected from "./suspected";
import Promoted from "./promoted";

const Projects = () => {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedTokens, setSelectedTokens] = useState([]);
  const [hasSearched, setHasSearched] = useState(false);
  const [showPromoted, setShowPromoted] = useState(false);

  const toggleFilter = () => setIsFilterOpen(!isFilterOpen);

  const mockTokens = [
    { name: "Dogwifhat", symbol: "$WIF", chain: chain2, icon: token1 },
    { name: "Popcat", symbol: "$POPCAT", chain: chain2, icon: token2 },
    { name: "Dogecoin", symbol: "$DOGE", chain: chain1, icon: token3 },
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

  const togglePromoted = () => {
    setShowPromoted(!showPromoted);
  };

  return (
    <div className={styles["cabalMain"]}>
      <div className={styles["cabalMain__title"]}>
        <p>
          Pick 1+ tokens and set a timeframe. Enter a token and a timeframe.
          We'll show you which KOLs pushed it together exposing overlapping
          campaigns.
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
      {showPromoted ? (
        <Promoted />
      ) : (
        <>
          {hasSearched && (
            <>
              <Suspected />
              <div className={styles["suspected__foot"]}>
                <button type="button" aria-label="Button" onClick={togglePromoted}>
                  See what they are promoting now
                </button>
              </div>
            </>
          )}
        </>
      )}
    </div>
  );
};

export default Projects;
