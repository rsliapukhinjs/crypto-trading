import { useState } from "react";
import type { CryptoAsset } from "../types/crypto";
import Input from "../components/Input";
import Button from "../components/Button";
import { formatCurrency } from "../utils/formatters";
import useToast from "../hooks/useToast";
import styles from "./TradeForm.module.css";
import { UpdateIcon } from "@radix-ui/react-icons";

type Props = {
  assets: CryptoAsset[];
  selectedCryptoId: string;
  onSelectCrypto: (id: string) => void;
  currentPrice: number;
  isLoadingPrice: boolean;
};

const TradeForm = ({
  assets,
  selectedCryptoId,
  onSelectCrypto,
  currentPrice,
  isLoadingPrice,
}: Props) => {
  const [cryptoAmount, setCryptoAmount] = useState("");
  const [usdAmount, setUsdAmount] = useState("");
  const [isSwapped, setIsSwapped] = useState(false);
  const { success } = useToast();

  const selectedAsset = assets.find((a) => a.id === selectedCryptoId);

  // When NOT swapped (default): Crypto is primary, USD shows calculation
  const handleCryptoChange = (value: string) => {
    setCryptoAmount(value);

    if (value && currentPrice > 0) {
      const num = parseFloat(value);
      if (!isNaN(num)) {
        setUsdAmount((num * currentPrice).toFixed(2));
      }
    } else {
      setUsdAmount("");
    }
  };

  // When SWAPPED: USD is primary, Crypto shows calculation
  const handleUsdChange = (value: string) => {
    setUsdAmount(value);

    if (value && currentPrice > 0) {
      const num = parseFloat(value);
      if (!isNaN(num)) {
        setCryptoAmount((num / currentPrice).toFixed(8));
      }
    } else {
      setCryptoAmount("");
    }
  };

  const handleSwap = () => {
    setIsSwapped(!isSwapped);
    // Clear both fields when swapping
    setCryptoAmount("");
    setUsdAmount("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Determine which amount is primary based on swap state
    const primaryAmount = isSwapped ? usdAmount : cryptoAmount;
    const num = parseFloat(primaryAmount);

    // Simple validation: silently prevent if invalid
    if (isNaN(num) || num <= 0 || !selectedAsset) {
      return; // Don't show toast, don't submit
    }

    // Only show success message if amount is valid
    success(
      `Trade submitted: ${cryptoAmount} ${selectedAsset.symbol.toUpperCase()} for ${usdAmount} USD`,
    );

    // Reset form after successful submission
    setCryptoAmount("");
    setUsdAmount("");
  };

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      {/* Field 1: Either Crypto or USD based on swap state */}
      <div className={styles.field}>
        <label className={styles.label}>
          {isSwapped ? "USD Amount" : "Crypto Amount"}
        </label>

        {isSwapped ? (
          // SWAPPED: USD is first field (primary)
          <Input
            type="number"
            value={usdAmount}
            onChange={(e) => handleUsdChange(e.target.value)}
            placeholder="0.00"
            step="0.01"
          />
        ) : (
          // NOT SWAPPED: Crypto is first field (primary)
          <div className={styles.inputGroup}>
            <Input
              type="number"
              value={cryptoAmount}
              onChange={(e) => handleCryptoChange(e.target.value)}
              placeholder="0.0"
              step="any"
            />
            <select
              value={selectedCryptoId}
              onChange={(e) => onSelectCrypto(e.target.value)}
              className={styles.select}
            >
              {assets.map((asset) => (
                <option key={asset.id} value={asset.id}>
                  {asset.symbol.toUpperCase()}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {/* Swap Button - Between the two fields */}
      <Button
        type="button"
        onClick={handleSwap}
        className={styles.swapButton}
        title={isSwapped ? "Swap to Crypto First" : "Swap to USD First"}
      >
        <UpdateIcon /> Swap
      </Button>

      {/* Field 2: The other field (shows calculation) */}
      <div className={styles.field}>
        <label className={styles.label}>
          {isSwapped ? "Crypto Amount" : "USD Amount"}
        </label>

        {isSwapped ? (
          // SWAPPED: Crypto is second field (calculated from USD)
          <div className={styles.inputGroup}>
            <Input
              type="number"
              value={cryptoAmount}
              onChange={(e) => handleCryptoChange(e.target.value)}
              placeholder="0.0"
              step="any"
              readOnly // Calculated field should be read-only
            />
            <select
              value={selectedCryptoId}
              onChange={(e) => onSelectCrypto(e.target.value)}
              className={styles.select}
            >
              {assets.map((asset) => (
                <option key={asset.id} value={asset.id}>
                  {asset.symbol.toUpperCase()}
                </option>
              ))}
            </select>
          </div>
        ) : (
          // NOT SWAPPED: USD is second field (calculated from Crypto)
          <Input
            type="number"
            value={usdAmount}
            onChange={(e) => handleUsdChange(e.target.value)}
            placeholder="0.00"
            step="0.01"
            readOnly // Calculated field should be read-only
          />
        )}
      </div>

      {/* Price Info */}
      <div className={styles.priceInfo}>
        {isLoadingPrice ? (
          "Loading price..."
        ) : (
          <>
            1 {selectedAsset?.symbol?.toUpperCase()} ={" "}
            {formatCurrency(currentPrice)}
          </>
        )}
      </div>

      {/* Submit Button */}
      <Button type="submit" className={styles.submitButton}>
        Execute Trade
      </Button>
    </form>
  );
};

export default TradeForm;
