import { useState } from "react";
import type { CryptoAsset } from "../types/crypto";
import Dialog from "../components/Dialog";
import Input from "../components/Input";
import Button from "../components/Button";
import { formatCurrency } from "../utils/formatters";
import useToast from "../hooks/useToast";
import styles from "./QuickTradeModal.module.css";

type QuickTradeModalProps = {
  asset: CryptoAsset | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  type: "buy" | "sell";
};

const QuickTradeModal = ({
  asset,
  open,
  onOpenChange,
  type,
}: QuickTradeModalProps) => {
  const [amount, setAmount] = useState("");
  const { success } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!asset || !amount) return;

    success(
      `You can ${type === "buy" ? "buy" : "sell"} ${amount} ${asset.symbol.toUpperCase()} for ${formatCurrency(parseFloat(amount) * asset.current_price)}`,
    );
    onOpenChange(false);
    setAmount("");
  };

  if (!asset) return null;

  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
      title={`${type === "buy" ? "Buy" : "Sell"} ${asset.symbol.toUpperCase()}`}
    >
      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.assetInfo}>
          <img src={asset.image} alt={asset.name} className={styles.icon} />
          <div>
            <p className={styles.name}>
              {asset.name} ({asset.symbol.toUpperCase()})
            </p>
            <p className={styles.price}>
              {formatCurrency(asset.current_price)}
            </p>
          </div>
        </div>

        <Input
          label="Amount"
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="0.0"
          step="any"
        />

        {amount && (
          <div className={styles.calculation}>
            <p>
              Total: {formatCurrency(parseFloat(amount) * asset.current_price)}
            </p>
          </div>
        )}

        <Button type="submit" className={styles.submitButton}>
          {type === "buy" ? "Buy" : "Sell"} {asset.symbol.toUpperCase()}
        </Button>
      </form>
    </Dialog>
  );
};

export default QuickTradeModal;
