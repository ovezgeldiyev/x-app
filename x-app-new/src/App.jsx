import { Route, Routes, useLocation } from "react-router-dom";
import "@/assets/css/main.scss";
import { useEffect, useState } from "react";
import Header from "./components/header/header";
import Footer from "./components/footer/footer";
import Crypto from "./crypto/crypto";
import Sidebar from "./components/sidebar/sidebar";
import Home from "./home/home";
import Modal from "./components/modal/modal";

function App() {
  const [isModalOpen, setIsModalOpen] = useState(() => {
    const savedState = localStorage.getItem("modalClosed");
    return savedState !== "true";
  });

  const closeModal = () => {
    setIsModalOpen(false);
    localStorage.setItem("modalClosed", "true");
  };

  const location = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

  return (
    <>
      <Header />
      <main className="main">
        <div className="main__row">
          <Sidebar />
          <div className="main__layout">
            <Routes>
              <Route path="" element={<Home />} />
              <Route path="/crypto/*" element={<Crypto />} />
            </Routes>
          </div>
        </div>
        <Footer />
      </main>
      <Modal isOpen={isModalOpen} onClose={closeModal} />
    </>
  );
}

export default App;
