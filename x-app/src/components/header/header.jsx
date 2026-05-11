import styles from "./header.module.scss";
import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import classNames from "classnames";
import avatar from "@/assets/images/avatars/avatar.avif";
import avatarBg from "@/assets/images/avatars/avatar-bg.avif";
import { CustomButton } from "../custom-button/custom-button";

export default function Header({ logged }) {
  const [menu, setMenu] = useState(false);
  const location = useLocation();
  const [isSticky, setIsSticky] = useState(false);
  const [activeLink, setActiveLink] = useState("home");
  const navigate = useNavigate();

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
    window.addEventListener("scroll", function () {
      scrollFunc();
    });
    return () => {
      window.removeEventListener("scroll", function () {
        scrollFunc();
      });
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll(".anchor");
      const scrollPosition = window.scrollY + 100;

      sections.forEach((section) => {
        const sectionTop = section.offsetTop;
        const sectionId = section.getAttribute("id");

        if (scrollPosition >= sectionTop) {
          setActiveLink(sectionId);
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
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
          <div className={styles["avatar"]}>
            <img className={styles["bg"]} src={avatarBg} alt="avatar-bg" />
            <img src={avatar} alt="avatar" />
          </div>
          <nav
            className={classNames(styles["nav"], menu && styles["active"])}
            onClick={close}
          >
            <div className={styles["nav__inner"]}>
              <div className={styles["nav__inner-top"]}>
                <div className={styles["avatar"]}>
                  <img
                    className={styles["bg"]}
                    src={avatarBg}
                    alt="avatar-bg"
                  />
                  <img src={avatar} alt="avatar" />
                </div>
                <div
                  className={classNames(
                    styles["burger"],
                    menu && styles["active"]
                  )}
                  id="menuBtn"
                  onClick={() => {
                    setMenu(!menu);
                  }}
                >
                  <div className={styles["burger__inner"]}>
                    <span></span>
                  </div>
                </div>
              </div>
              <Link to="/" className={styles["nav__inner-link"]}>
                For Nikita
              </Link>
              <div className={styles["nav__inner-buttons"]}>
                <CustomButton
                  title="Let’s talk"
                  styleType="primary"
                  onClick={() => {}}
                />
              </div>
            </div>
          </nav>
          <div
            className={classNames(styles["burger"], menu && styles["active"])}
            id="menuBtn"
            onClick={() => {
              setMenu(!menu);
            }}
          >
            <div className={styles["burger__inner"]}>
              <span></span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
