import React, { useState } from "react";
import styles from "../projects.module.scss";
import {
  arrowTop,
  bearishIcon,
  bubbleIcon,
  bullishIcon,
  bundlesIcon,
  chartAnalysis,
  chevronBottom,
  copyIcon,
  diamondIcon,
  neutralIcon,
  projectOverview,
  starIcon,
  tipIcon,
  uploadMid,
} from "@/constants/SVG";
import Bundles from "@/components/bundles/bundles";
import Bubbles from "@/components/bubbles/bubbles";
import Holders from "@/components/holders/holders";
import { motion } from "framer-motion";

const Item = ({ itemData }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showBundles, setShowBundles] = useState(false);
  const [showBubbles, setShowBubbles] = useState(false);
  const [showHolders, setShowHolders] = useState(false);
  const toggleExpand = () => {
    setIsExpanded(!isExpanded);
  };
  return (
    <>
      <div className={styles["item"]}>
        <div className={styles["post"]}>
          <div className={styles["post__content"]}>
            <div className={styles["post__top"]}>
              <div className={styles["post__avatar"]}>
                <img src={itemData.avatar} alt="avatar" />
              </div>
              <div className={styles["post__title"]}>
                <div className={styles["post__name"]}>
                  <h6>{itemData.name}</h6>
                  <div className={styles["post__chain"]}>
                    <img src={itemData.chain} alt="verified" />
                  </div>
                </div>
                <p>{itemData.username}</p>
              </div>
            </div>
            <div className={styles["post__list"]}>
              {itemData.list.map((item, index) => {
                return (
                  <div className={styles["postInfo"]} key={index}>
                    <div className={styles["postInfo__text"]}>
                      <h6>
                        <b>{item.number}</b>
                        <sup
                          style={{ color: item.minus ? "#FF0000" : "#00FF11" }}
                        >
                          {item.change}
                        </sup>
                      </h6>
                      <p>{item.name}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          <div className={styles["post__side"]}>
            <button
              type="button"
              aria-label="Button"
              onClick={(e) =>
                e.currentTarget.classList.toggle(styles["active"])
              }
            >
              {starIcon} <span>Add to favorites</span>
            </button>
            <button type="button" aria-label="Button">
              {uploadMid} <span>Share</span>
            </button>
            <button
              type="button"
              aria-label="Button"
              onClick={toggleExpand}
              className={isExpanded ? styles["expanded"] : ""}
            >
              {chevronBottom}
            </button>
          </div>
        </div>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            exit={{ opacity: 0 }}
            className={styles["item__body"]}
          >
            <div className={styles["chart"]}>
              <div className={styles["chartTop"]}>
                <h6>Chart View</h6>
              </div>
              <div className={styles["chart__inner"]}>
                <div className={styles["chart__image"]}>
                  <img src={itemData.chart?.image} alt="chart" />
                </div>
                <div className={styles["chartContent"]}>
                  <div className={styles["chartContent__title"]}>
                    <h6>Degen Grok:</h6>
                    <p>{itemData.chart?.comment}</p>
                  </div>
                  <div className={styles["chartContent__row"]}>
                    <button type="button" aria-label="Button">
                      {chartAnalysis}
                      Chart analysis
                    </button>
                    <button type="button" aria-label="Button">
                      {projectOverview}
                      Grok’s analysis
                    </button>
                  </div>
                  <div className={styles["chartContent__input"]}>
                    <input type="text" placeholder="Ask anything" />
                    <button type="button" aria-label="Button">
                      {arrowTop}
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div className={styles["line"]}></div>
            <div className={styles["itemContent"]}>
              <div className={styles["itemContent__title"]}>
                <h6>Safety</h6>
              </div>
              <div className={styles["itemContent__inner"]}>
                <div className={styles["itemContent__row"]}>
                  <p>Top 20 holders</p>
                  <h6>{itemData.safety}</h6>
                </div>
                <div className={styles["itemContent__buttons"]}>
                  <button
                    type="button"
                    aria-label="Button"
                    onClick={() => setShowBundles(true)}
                  >
                    {bundlesIcon}
                    Bundles
                  </button>
                  <button
                    type="button"
                    aria-label="Button"
                    onClick={() => setShowBubbles(true)}
                  >
                    {bubbleIcon}
                    Bubble Map
                  </button>
                  <button
                    type="button"
                    aria-label="Button"
                    onClick={() => setShowHolders(true)}
                  >
                    {diamondIcon}
                    Holders <span>(1,892)</span>
                  </button>
                </div>
              </div>
            </div>
            <div className={styles["line"]}></div>
            <div className={styles["itemContent"]}>
              <div className={styles["itemContent__title"]}>
                <h6>Project Info</h6>
                <p>Report Wrong CA</p>
              </div>
              <div className={styles["itemContent__inner"]}>
                <div className={styles["itemContent__row"]}>
                  <p>Contract Address (CA):</p>
                  <button type="button" aria-label="Button">
                    {itemData.project.address} {copyIcon}
                  </button>
                </div>
                <div className={styles["itemContent__row"]}>
                  <p>Chain:</p>
                  <h6>
                    <span>
                      <img src={itemData.project.icon} alt="chain" />
                    </span>{" "}
                    {itemData.project.chain}
                  </h6>
                </div>
                <div className={styles["itemContent__row"]}>
                  <p>X profile:</p>
                  <a href="#" aria-label="Profile">
                    {itemData.project.profile}
                  </a>
                </div>
              </div>
            </div>
            <div className={styles["line"]}></div>
            <div className={styles["itemContent"]}>
              <div className={styles["itemContent__title"]}>
                <h6>KOLs</h6>
              </div>
              <div className={styles["itemContent__inner"]}>
                <div className={styles["itemContent__row"]}>
                  <p>Top KOLs</p>
                  <h6>{itemData.kols.number}</h6>
                </div>
                <div className={styles["itemContent__row"]}>
                  <p>Top Comments</p>
                  <h6>{itemData.kols.comments}</h6>
                </div>
              </div>
            </div>
            <div className={styles["line"]}></div>
            <div className={styles["itemContent"]}>
              <div className={styles["itemContent__title"]}>
                <h6>Community </h6>
              </div>
              <div className={styles["itemContent__inner"]}>
                <div className={styles["itemContent__row"]}>
                  <p>Tracked By:</p>
                  <h6>{itemData.community.tracked}</h6>
                </div>
                <div className={styles["itemContent__row"]}>
                  <div className={styles["itemContent__tip"]}>
                    <p>Average tracking Price:</p>
                    {tipIcon}
                    <span>
                      Displays the average price users started tracking
                    </span>
                  </div>
                  <h6>{itemData.community.price}</h6>
                </div>
                <div className={styles["itemContent__row"]}>
                  <div className={styles["itemContent__tip"]}>
                    <p>24H calls</p>
                  </div>
                  <h6>{itemData.community.calls}</h6>
                </div>
                <div className={styles["itemContent__row"]}>
                  <div className={styles["itemContent__tip"]}>
                    <p>Sentiment Meter:</p>
                    {tipIcon}
                    <span>
                      Shows overall community sentiment (Bullish, Bearish,
                      Neutral)
                    </span>
                  </div>
                  <div className={styles["itemContent__progress"]}>
                    <b>
                      {itemData.community.meter > 66
                        ? "Bullish"
                        : itemData.community.meter > 33
                        ? "Neutral"
                        : "Bearish"}
                    </b>
                    <div className={styles["itemContent__progress-bar"]}>
                      <span
                        style={{ width: `${itemData.community.meter}%` }}
                        className={
                          itemData.community.meter > 66
                            ? styles["progress-high"]
                            : itemData.community.meter > 33
                            ? styles["progress-medium"]
                            : styles["progress-low"]
                        }
                      ></span>
                    </div>
                    <h6>{itemData.community.meter}</h6>
                  </div>
                </div>
                <div className={styles["itemContent__row"]}>
                  <div className={styles["itemContent__tip"]}>
                    <p>Vote</p>
                    {tipIcon}
                    <span>Vote how you feel about the project</span>
                  </div>
                  <div className={styles["itemContent__vote"]}>
                    <button type="button" aria-label="Button">
                      Bullish
                      {bullishIcon}
                    </button>
                    <button type="button" aria-label="Button">
                      Neutral
                      {neutralIcon}
                    </button>
                    <button type="button" aria-label="Button">
                      Bearish
                      {bearishIcon}
                    </button>
                  </div>
                </div>
                <div className={styles["itemContent__row"]}>
                  <div className={styles["itemContent__tip"]}>
                    <p>Follower Surge:</p>
                    {tipIcon}
                    <span>
                      Tracks how many new followers the project’s X account
                      gained in the past 7 days
                    </span>
                  </div>
                  <h6>{itemData.community.follower}</h6>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>
      {showBundles && <Bundles onClose={() => setShowBundles(false)} />}
      {showBubbles && <Bubbles onClose={() => setShowBubbles(false)} />}
      {showHolders && <Holders onClose={() => setShowHolders(false)} />}
    </>
  );
};

export default Item;
