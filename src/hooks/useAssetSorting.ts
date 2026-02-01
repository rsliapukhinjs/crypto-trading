import { useState, useMemo } from "react";
import type { CryptoAsset } from "../types/crypto";

const useAssetSorting = (assets: CryptoAsset[] = []) => {
  const [sortBy, setSortBy] = useState<"name" | "price">("name");
  const [isAsc, setIsAsc] = useState(true);

  const sorted = useMemo(() => {
    return [...assets].sort((a, b) => {
      const aVal = sortBy === "name" ? a.name : a.current_price;
      const bVal = sortBy === "name" ? b.name : b.current_price;

      if (aVal < bVal) return isAsc ? -1 : 1;
      if (aVal > bVal) return isAsc ? 1 : -1;
      return 0;
    });
  }, [assets, sortBy, isAsc]);

  const toggleSort = (field: "name" | "price") => {
    if (sortBy === field) {
      setIsAsc(!isAsc);
    } else {
      setSortBy(field);
      setIsAsc(true);
    }
  };

  return { sortedAssets: sorted, sortBy, isAsc, toggleSort };
};

export default useAssetSorting;
