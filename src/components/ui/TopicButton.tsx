import { AppLink } from "./AppLink";
import styles from "./TopicButton.module.css";

type TopicButtonProps = {
  label: string;
  to: string;
  variant?: "primary" | "secondary";
};

export function TopicButton({
  label,
  to,
  variant = "primary",
}: TopicButtonProps) {
  return (
    <AppLink
      className={`${styles.button} ${variant === "secondary" ? styles.secondary : ""}`}
      to={to}
    >
      {label}
    </AppLink>
  );
}
