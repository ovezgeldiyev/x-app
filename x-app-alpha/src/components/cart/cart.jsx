import React, { useState, useEffect, useRef } from "react";
import styles from "./cart.module.scss";
import { cartList } from "@/constants/modul";
import { cartIcon, closeIcon, deleteIcon } from "@/constants/SVG";
import { CustomButton } from "../custom-button/custom-button";
import { useNavigate } from "react-router-dom";

const CartItem = ({ itemData }) => (
  <div className={styles["cartItem"]}>
    <button type="button" className={styles["cartItem__delete"]}>
      <span>{deleteIcon}</span>
    </button>
    <div className={styles["cartItem__cell"]}>
      {itemData.image && <img src={itemData.image} alt="image" />}
    </div>
    <div className={styles["cartItem__name"]}>
      <p>{itemData.name}</p>
      <h6>#{itemData.number}</h6>
    </div>
  </div>
);

const Cart = () => {
  const [isActive, setIsActive] = useState(false);
  const navigate = useNavigate();
  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsActive(false);
      }
    };

    if (isActive) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isActive]);

  useEffect(() => {
    if (isActive && window.innerWidth <= 1024) {
      document.body.classList.add("active");
    } else {
      document.body.classList.remove("active");
    }

    return () => document.body.classList.remove("active");
  }, [isActive]);

  return (
    <div
      className={styles["cartWrapper"]}
      onMouseEnter={() => window.innerWidth > 1024 && setIsActive(true)}
      onMouseLeave={() => window.innerWidth > 1024 && setIsActive(false)}
    >
      <div className={styles["cartBtn"]} onClick={() => setIsActive(true)}>
        <div className={styles["cartBtn__inner"]}>
          {cartIcon}
          <span>9+</span>
        </div>
      </div>

      <div
        ref={menuRef}
        className={`${styles["cartMenu"]} ${isActive ? styles["active"] : ""}`}
      >
        <div className={styles["cartMenu__inner"]}>
          <div className={styles["cartMenu__title"]}>
            <div
              className={styles["cartMenu__close"]}
              onClick={() => setIsActive(false)}
            >
              <span>{closeIcon}</span>
            </div>
            <h5>Cart</h5>
          </div>

          <div className={styles["cartMenu__sub"]}>
            <h6>Subtotal</h6>
            <h4>$300.45</h4>
          </div>

          <div className={styles["cartMenu__row"]}>
            {cartList.map((item, index) => (
              <CartItem itemData={item} key={index} />
            ))}
          </div>

          <div className={styles["cartMenu__foot"]}>
            <CustomButton
              title={"Buy"}
              styleType="primary"
              icon={cartIcon}
              iconPos={"right"}
              onClick={() => navigate("/upload")}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
