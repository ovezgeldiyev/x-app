import React from "react";
import Calls from "./pages/calls/calls";
import Projects from "./pages/projects/projects";
import Kols from "./pages/kols/kols";
import { Link, Route, Routes, useLocation } from "react-router-dom";
import { arrowLeft } from "@/constants/SVG";
import styles from "./crypto.module.scss";

const Crypto = () => {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;
  return (
    <div className={styles["crypto"]}>
      <Link to="/home" className={styles["crypto__back"]}>
        <span>{arrowLeft}</span>
        Crypto
      </Link>
      <div className={styles["tabs"]}>
        <Link
          to="/crypto"
          className={isActive("/crypto") ? styles["active"] : ""}
        >
          <span>Calls</span>
        </Link>
        <Link
          to="/crypto/projects"
          className={isActive("/crypto/projects") ? styles["active"] : ""}
        >
          <span>Projects</span>
        </Link>
        <Link
          to="/crypto/kols"
          className={isActive("/crypto/kols") ? styles["active"] : ""}
        >
          <span>KOLs</span>
        </Link>
      </div>
      <Routes>
        <Route path="/" element={<Calls />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="kols" element={<Kols />} />
      </Routes>
    </div>
  );
};

export default Crypto;
