import classNames from "classnames";
import styles from "./custom-button.module.scss";

const CustomButton = ({
  styleType,
  title,
  type,
  onClick,
  disabled,
  iconPos,
  icon,
  size,
}) => {
  return (
    <button
      onClick={onClick}
      className={classNames(styles["button"], {
        [styles.primary]: styleType === "primary",
        [styles.secondary]: styleType === "secondary",
        [styles.left]: iconPos === "left",
        [styles.disabled]: disabled,
      })}
      type={type}
    >
      <span>
        {iconPos === "left" && icon} {title} {iconPos === "right" && icon}
      </span>
    </button>
  );
};

export { CustomButton };
