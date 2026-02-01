import Button from "./Button";
import styles from "./ErrorDisplay.module.css";

type Props = {
  message: string;
  onRetry?: () => void;
};

const ErrorDisplay = ({ message, onRetry }: Props) => {
  return (
    <div className={styles.container}>
      <p className={styles.message}>Error: {message}</p>
      {onRetry && <Button onClick={onRetry}>Retry</Button>}
    </div>
  );
};

export default ErrorDisplay;
