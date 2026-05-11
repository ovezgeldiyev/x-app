import React, { useState } from "react";
import styles from "../../kols.module.scss";
import {
  filterIcon,
  sortIcon,
} from "@/constants/SVG";
import { bullpostingList } from "@/constants/modul";
import Poster from "../../kolsTab/components/poster";
import BullFilter from "./bullFilter";
import TokenSearch from "./token-search";
import chain1 from "@/assets/images/chain/1.svg";
import chain2 from "@/assets/images/chain/2.svg";
import token1 from "@/assets/images/tokens/token-9.avif";
import token2 from "@/assets/images/tokens/token-10.avif";

const Bullposting = () => {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedTokens, setSelectedTokens] = useState([]);
  
  const mockTokens = [
    { name: "Dogwifhat", symbol: "$WIF", chain: chain2, icon: token1 },
    { name: "Ethereum", symbol: "$ETH", chain: chain1, icon: token2 },
  ];

  const toggleFilter = () => {
    setIsFilterOpen(!isFilterOpen);
  };

  const handleTokenSelect = (token) => {
    if (!selectedTokens.some(t => t.name === token.name)) {
      setSelectedTokens([...selectedTokens, token]);
    }
  };

  const handleRemoveToken = (tokenName) => {
    setSelectedTokens(selectedTokens.filter(t => t.name !== tokenName));
  };

  return (
    <div className={styles["bullposting"]}>
      <BullFilter isOpen={isFilterOpen} onClose={toggleFilter} />
      <div className={styles["kols__col"]}>
        <div className={styles["bullposting__title"]}>
          <h6>Top Bullposters</h6>
        </div>
        <div className={styles["kols__content"]}>
          <TokenSearch
            tokens={mockTokens}
            selectedTokens={selectedTokens}
            onSelect={handleTokenSelect}
            onRemove={handleRemoveToken}
          />
          <div className={styles["kols__buttons"]}>
            <button
              type="button"
               aria-label="Button"
              className={styles["filterBtn"]}
              onClick={toggleFilter}
            >
              {filterIcon}
              Filters
            </button>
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
        {bullpostingList.map((item, index) => {
          return <Poster itemData={item} key={index} />;
        })}
      </div>
    </div>
  );
};

export default Bullposting;