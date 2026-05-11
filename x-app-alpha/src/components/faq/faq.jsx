import React, { useState } from "react";
import styles from "./faq.module.scss";
import { faqList } from "@/constants/modul";
import FadeIn from "../fadeIn";
import classNames from "classnames";
const FaqItem = ({ itemData, setFaq, faq }) => {
  return (
    <div
      className={classNames(
        styles["faqItem"],
        faq === itemData.id && styles["active"]
      )}
    >
      <div
        className={styles["faqItem__head"]}
        onClick={() => {
          if (faq !== itemData.id) {
            setFaq(itemData.id);
          } else {
            setFaq(null);
          }
        }}
      >
        <h5>{itemData.question}</h5>
      </div>
      {faq === itemData.id ? (
        <FadeIn className={styles["faqItem__body"]}>
          <p>{itemData.answer}</p>
        </FadeIn>
      ) : null}
    </div>
  );
};
const Faq = () => {
  const [faq, setFaq] = useState(null);

  return (
    <div className={styles["faq"]}>
      {faqList.map((item, index) => {
        return (
          <FaqItem itemData={item} key={index} setFaq={setFaq} faq={faq} />
        );
      })}
    </div>
  );
};

export default Faq;
