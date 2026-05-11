import React, { useState } from "react";
import styles from "./upload.module.scss";
import LeaderboardUpgrade from "./components/leaderboard-upgrade";
import Burn from "./components/burn";
import { AnimatePresence } from "framer-motion";
import { Modal } from "@/components/modal/modal";
import Completed from "@/components/completed/completed";
import Boosting from "@/components/boosting/boosting";
import UploadArt from "./components/upload-art";

const Upload = ({ setModal }) => {
  const [modal2, setModal2] = useState(null);
  const [step, setStep] = useState("upload");

  return (
    <>
      <div className={styles["upload"]}>
        <div className="auto__container">
          <div className={styles["upload__inner"]}>
            {step === "upload" && <UploadArt setStep={setStep} />}
            {step === "leaderboard" && (
              <LeaderboardUpgrade
                setModal={setModal}
                setModal2={setModal2}
                setStep={setStep}
              />
            )}
            {step === "burn" && <Burn setModal={setModal2} setStep={setStep} />}
          </div>
        </div>
      </div>

      {/* internal modal for Burn */}
      <AnimatePresence>
        {modal2 && (
          <Modal setModal={setModal2} title={"Completed"}>
            {modal2 === "boosting" && <Boosting />}
            {modal2 === "completed" && <Completed />}
          </Modal>
        )}
      </AnimatePresence>
    </>
  );
};

export default Upload;
