import { Route, Routes, useLocation } from "react-router-dom";
import "@/assets/css/main.scss";
import { useEffect } from "react";
import Header from "./components/header/header";
import Footer from "./components/footer/footer";
import Crypto from "./crypto/crypto";
import Sidebar from "./components/sidebar/sidebar";
import Frontline from "./frontline/frontline";
import Home from "./home/home";

function App() {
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
              {/* <Route path="/" element={<Frontline />} /> */}
              <Route path="" element={<Home />} />
              <Route path="/crypto/*" element={<Crypto />} />
            </Routes>
          </div>
        </div>
        <Footer />
      </main>
    </>
  );
}

export default App;
