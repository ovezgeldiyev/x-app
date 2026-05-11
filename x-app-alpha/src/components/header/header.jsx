import styles from "./header.module.scss";
import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import classNames from "classnames";
import logo from "@/assets/images/logo.webp";
import Cart from "../cart/cart";

export default function Header({ setModal }) {
  const [menu, setMenu] = useState(false);
  const location = useLocation();
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    if (menu) {
      document.body.classList.add("active");
    } else {
      document.body.classList.remove("active");
    }
  }, [menu]);

  useEffect(() => {
    window.scrollTo(0, 0);
    setMenu(false);
    document.body.classList.remove("active");
  }, [location]);

  const close = (e) => {
    if (e.target === e.currentTarget) setMenu(false);
  };

  useEffect(() => {
    function scrollFunc() {
      if (window.scrollY >= 60) {
        setIsSticky(true);
      } else setIsSticky(false);
    }
    window.addEventListener("scroll", scrollFunc);
    return () => {
      window.removeEventListener("scroll", scrollFunc);
    };
  }, []);

  return (
    <header
      className={classNames(
        styles["header"],
        isSticky && styles["sticky"],
        menu && styles["active"]
      )}
    >
      <div className="auto__container ex">
        <div className={styles["header__inner"]}>
          <Link to="/" className={styles["header__inner-logo"]}>
            <img src={logo} alt="logo" width={293} height={75} />
          </Link>

          <div className={styles["header__inner-text"]}>
            <h4>1,000,000 inches</h4>
            <span></span>
            <h4>$1 per inch</h4>
            <span></span>
            <h4>Own a slice of d!ck </h4>
          </div>
          <div
            className={classNames(styles["burger"], menu && styles["active"])}
            id="menuBtn"
            onClick={() => setMenu(!menu)}
          >
            <div className={styles["burger__inner"]}>
              <span></span>
            </div>
          </div>
        </div>
      </div>
      <nav
        className={classNames(styles["nav"], menu && styles["active"])}
        onClick={close}
      >
        <div className="auto__container uniq">
          <div className={styles["nav__inner"]}>
            <div className={styles["nav__inner-top"]}>
              <Link to="/" className={styles["nav__inner-logo"]}>
                <img width={293} height={75} src={logo} alt="logo" />
              </Link>
              <div
                className={classNames(
                  styles["burger"],
                  menu && styles["active"]
                )}
                id="menuBtn"
                onClick={() => setMenu(!menu)}
              >
                <div className={styles["burger__inner"]}>
                  <span></span>
                </div>
              </div>
            </div>
            <ul className={styles["nav__inner-links"]}>
              <li>
                <NavLink to="/goal">Goal</NavLink>
              </li>
              <li>
                <button type="button" onClick={() => setModal("faq")}>
                  FAQ
                </button>
              </li>
              <li>
                <NavLink to="/">Cabali.org</NavLink>
              </li>
            </ul>
            <div className={styles["nav__inner-cart"]}>
              <Cart />
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
