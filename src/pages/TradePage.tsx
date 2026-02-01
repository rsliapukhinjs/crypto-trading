import { useState } from "react";
import useAuthStore from "../stores/authStore";
import useCryptoAssets from "../hooks/useCryptoAssets";
import useCryptoPrice from "../hooks/useCryptoPrice";
import Spinner from "../components/Spinner";
import ErrorDisplay from "../components/ErrorDisplay";
import TradeForm from "../features/TradeForm";
import styles from "./TradePage.module.css";

const TradePage = () => {
  const { isLoggedIn } = useAuthStore();
  const {
    data: assets = [],
    isLoading,
    isError,
    error,
    refetch,
  } = useCryptoAssets();
  const [selectedCryptoId, setSelectedCryptoId] = useState<string>("bitcoin");

  const { data: price, isLoading: isLoadingPrice } =
    useCryptoPrice(selectedCryptoId);

  if (!isLoggedIn) {
    return (
      <div className={styles.notLoggedIn}>
        <p>Please log in to access the trade page.</p>
      </div>
    );
  }

  if (isLoading) return <Spinner />;
  if (isError)
    return (
      <ErrorDisplay message={error?.message || "Error"} onRetry={refetch} />
    );

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Trade</h1>
      <TradeForm
        assets={assets}
        selectedCryptoId={selectedCryptoId}
        onSelectCrypto={setSelectedCryptoId}
        currentPrice={price || 0}
        isLoadingPrice={isLoadingPrice}
      />
    </div>
  );
};

export default TradePage;
