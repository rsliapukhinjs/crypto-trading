import useCryptoAssets from "../hooks/useCryptoAssets";
import useAssetSorting from "../hooks/useAssetSorting";
import useLoadMore from "../hooks/useLoadMore";
import Spinner from "../components/Spinner";
import ErrorDisplay from "../components/ErrorDisplay";
import AssetsTable from "../features/AssetsTable";
import styles from "./HomePage.module.css";

const HomePage = () => {
  const {
    data: assets = [],
    isLoading,
    isError,
    error,
    refetch,
  } = useCryptoAssets();
  const { sortedAssets, sortBy, isAsc, toggleSort } = useAssetSorting(assets);
  const { visible, loadMore, hasMore } = useLoadMore();

  const visibleAssets = sortedAssets.slice(0, visible);

  if (isLoading) return <Spinner />;
  if (isError)
    return (
      <ErrorDisplay message={error?.message || "Error"} onRetry={refetch} />
    );

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Crypto Assets</h1>

      <AssetsTable
        assets={visibleAssets}
        sortBy={sortBy}
        isAsc={isAsc}
        onSort={toggleSort}
      />

      {hasMore && (
        <button onClick={loadMore} className={styles.loadMore}>
          Load More
        </button>
      )}
    </div>
  );
};

export default HomePage;
