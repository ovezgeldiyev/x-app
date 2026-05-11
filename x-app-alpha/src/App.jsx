import { Route, Routes, useLocation } from "react-router-dom";
import "@/assets/css/main.scss";
import { useEffect, useState } from "react";
import Header from "./components/header/header";
import Footer from "./components/footer/footer";
import Home from "./home/home";
import Faq from "./components/faq/faq";
import Goal from "./goal/goal";
import { AnimatePresence } from "framer-motion";
import Upload from "./upload/upload";
import Status from "./components/status/status";
import Tile from "./components/tile/tile";
import { Modal } from "./components/modal/modal";

function App() {
  const location = useLocation();
  const [modal, setModal] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

  return (
    <>
      <Header setModal={setModal} />
      <main className="main">
        <Routes>
          <Route path="" element={<Home setModal={setModal} />} />
          <Route path="/goal" element={<Goal />} />
          <Route path="/upload" element={<Upload setModal={setModal} />} />
        </Routes>
        <Footer />
      </main>

      {/* ✅ Single AnimatePresence controlling all modals */}
      <AnimatePresence>
        {modal && (
          <Modal
            setModal={setModal}
            size={modal === "status" || modal === "tile" ? "sm" : undefined}
            share={modal === "tile"}
            title={
              modal === "faq"
                ? "FAQ"
                : modal === "status"
                ? "Status: Temporary"
                : modal === "tile"
                ? "Get seen 👉"
                : ""
            }
          >
            {modal === "faq" && <Faq />}
            {modal === "status" && <Status />}
            {modal === "tile" && <Tile />}
          </Modal>
        )}
      </AnimatePresence>
    </>
  );
}

export default App;
