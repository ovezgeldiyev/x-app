import React, { useState } from "react";
import styles from "../upload.module.scss";
import {
  chevronLeft,
  eagleNew,
  skipIcon,
  telegramNew,
  twitterNew,
  uploadImage,
} from "@/constants/SVG";
import { CustomButton } from "@/components/custom-button/custom-button";
import classNames from "classnames";
import slices3 from "@/assets/images/upload/3x1.webp";
import slices6 from "@/assets/images/upload/3x2.webp";
import slices9 from "@/assets/images/upload/3x3.webp";
import { useNavigate } from "react-router-dom";

const UploadArt = ({ setStep }) => {
  const [projectName, setProjectName] = useState("");
  const [shillIt, setShillIt] = useState("");
  const [twitterLink, setTwitterLink] = useState("");
  const [telegramLink, setTelegramLink] = useState("");
  const [eagleLink, setEagleLink] = useState("");
  const [errors, setErrors] = useState({});
  const [hasArtError, setHasArtError] = useState(false);
  const MAX_LENGTH = 180;
  const navigate = useNavigate();

  const removeError = (key) => {
    setErrors((prev) => {
      if (!prev || !prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  const validate = () => {
    
    let newErrors = {};
    if (!projectName.trim()) newErrors.projectName = "This field is required";
    if (!shillIt.trim()) newErrors.shillIt = "This field is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleProceed = () => {
    if (!validate()) return;
    if (typeof setStep === "function") {
      setStep("leaderboard");
    }
  };

  return (
    <div className={styles["content"]}>
      <div className={styles["content__top"]}>
        <div className={styles["content__back"]}   onClick={() => navigate("/")}>
          <span>{chevronLeft}</span>
        </div>
        <h4>Upload your art</h4>
      </div>
      <div className={styles["art"]}>
        <div className={styles["art__col"]}>
          <div className={styles["art__title"]}>
            <h4>Upload a 3:1 image</h4>
            <p>(Up to 1MB)</p>
          </div>
          <CustomButton
            title={"Upload"}
            styleType="primary"
            icon={uploadImage}
            iconPos={"right"}
            onClick={() => {
              setHasArtError(!hasArtError);
            }}
          />
        </div>
        <div className={styles["art__row"]}>
          {hasArtError ? (
            <div className={styles["artError"]}>
              <div className={styles["artError__text"]}>
                <p>The image you uploaded does not match the aspect ratio.</p>
              </div>

              <div className={classNames(styles["artItem"], styles["error"]) }>
                <div className={styles["artItem__title"]}>
                  <h6>Your pick </h6>
                  <p>3 slices</p>
                </div>
                <div className={styles["artItem__image"]}>
                  <img src={slices9} alt="slices" />
                </div>
              </div>

              <div className={styles["artItem"]}>
                <div className={styles["artItem__title"]}>
                  <h6>Correct size </h6>
                  <p>6 slices</p>
                </div>
                <div className={styles["artItem__image"]}>
                  <img src={slices6} alt="slices" />
                </div>
                <CustomButton
                  title={"Select"}
                  styleType="primary"
                  onClick={() => setHasArtError(false)}
                />
              </div>
            </div>
          ) : (
            <>
              <div className={styles["artVisibility"]}>
                <div className={styles["artVisibility__title"]}>
                  <h3>Size does matter 🍆</h3>
                  <p>Upgrade for maximum visibility</p>
                </div>
                <div className={styles["artVisibility__row"]}>
                  <div className={styles["artItem"]}>
                    <div className={styles["artItem__title"]}>
                      <h6>Go bigger</h6>
                      <p>6 slices</p>
                    </div>
                    <div className={styles["artItem__image"]}>
                      <img src={slices6} alt="slices" />
                    </div>
                    <CustomButton
                      title={"Select"}
                      styleType="primary"
                      onClick={() => {}}
                    />
                  </div>
                  <div className={styles["artItem"]}>
                    <div className={styles["artItem__title"]}>
                      <h6>Go biggerrrr</h6>
                      <p>9 slices</p>
                    </div>
                    <div className={styles["artItem__image"]}>
                      <img src={slices9} alt="slices" />
                    </div>
                    <CustomButton
                      title={"Select"}
                      styleType="primary"
                      onClick={() => {}}
                    />
                  </div>
                </div>
              </div>

              <div className={styles["artPreview"]}>
                <div className={styles["artItem"]}>
                  <div className={styles["artItem__title"]}>
                    <h6>Preview</h6>
                    <p>3 slices</p>
                  </div>
                  <div className={styles["artItem__image"]}>
                    <img src={slices3} alt="slices" />
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      <div className={styles["content__foot"]}>
        <div className={styles["form"]}>
          <div className={styles["form__row"]}>
            <div className={styles["input__outer"]}>
              <p>Project’s name</p>
              <div
                className={classNames(styles["input"], {
                  [styles["error"]]: errors.projectName,
                })}
              >
                <input
                  type="text"
                  placeholder="Enter text"
                  value={projectName}
                  onChange={(e) => {
                    setProjectName(e.target.value);
                    removeError("projectName");
                  }}
                  maxLength={MAX_LENGTH}
                  required
                />
                <span>{MAX_LENGTH - projectName.length}</span>
              </div>
              {errors.projectName && (
                <div className={styles["errorMessage"]}>
                  {errors.projectName}
                </div>
              )}
            </div>

            <div className={styles["input__outer"]}>
              <p>Shill it</p>
              <div
                className={classNames(styles["input"], {
                  [styles["error"]]: errors.shillIt,
                })}
              >
                <input
                  type="text"
                  placeholder="Enter text"
                  value={shillIt}
                  onChange={(e) => {
                    setShillIt(e.target.value);
                    removeError("shillIt");
                  }}
                  maxLength={MAX_LENGTH}
                  required
                />
                <span>{MAX_LENGTH - shillIt.length}</span>
              </div>
              {errors.shillIt && (
                <div className={styles["errorMessage"]}>{errors.shillIt}</div>
              )}
            </div>
          </div>

          <div className={styles["form__col"]}>
            <h5>Links</h5>

            <div className={styles["formItem"]}>
              <button type="button">{twitterNew}</button>
              <div className={styles["input"]}>
                <input
                  type="text"
                  placeholder="Enter link"
                  value={twitterLink}
                  onChange={(e) => setTwitterLink(e.target.value)}
                  maxLength={MAX_LENGTH}
                />
                <span>{MAX_LENGTH - twitterLink.length}</span>
              </div>
            </div>

            <div className={styles["formItem"]}>
              <button type="button">{telegramNew}</button>
              <div className={styles["input"]}>
                <input
                  type="text"
                  placeholder="Enter link"
                  value={telegramLink}
                  onChange={(e) => setTelegramLink(e.target.value)}
                  maxLength={MAX_LENGTH}
                />
                <span>{MAX_LENGTH - telegramLink.length}</span>
              </div>
            </div>

            <div className={styles["formItem"]}>
              <button type="button">{eagleNew}</button>
              <div className={styles["input"]}>
                <input
                  type="text"
                  placeholder="Enter link"
                  value={eagleLink}
                  onChange={(e) => setEagleLink(e.target.value)}
                  maxLength={MAX_LENGTH}
                />
                <span>{MAX_LENGTH - eagleLink.length}</span>
              </div>
            </div>
          </div>
        </div>

        <div className={styles["contentTotal"]}>
          <div className={styles["contentTotal__text"]}>
            <h5>
              Total <span>$cabali</span>{" "}
            </h5>
            <h3>
              <b>30,045</b>
              <small>($300.45 USD)</small>
            </h3>
          </div>
          <CustomButton
            title={"Proceed"}
            styleType="primary"
            icon={skipIcon}
            iconPos={"right"}
            onClick={handleProceed}
          />
        </div>
      </div>
    </div>
  );
};

export default UploadArt;
