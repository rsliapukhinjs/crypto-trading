import { useState } from "react";
import type { CryptoAsset } from "../types/crypto";
import { formatCurrency } from "../utils/formatters";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "../components/Dropdown";
import QuickTradeModal from "./QuickTradeModal";
import styles from "./AssetsTable.module.css";

type Props = {
  assets: CryptoAsset[];
  sortBy: "name" | "price";
  isAsc: boolean;
  onSort: (field: "name" | "price") => void;
};

const AssetsTable = ({ assets, sortBy, isAsc, onSort }: Props) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedAsset, setSelectedAsset] = useState<CryptoAsset | null>(null);
  const [tradeType, setTradeType] = useState<"buy" | "sell">("buy");

  const handleTradeAction = (asset: CryptoAsset, type: "buy" | "sell") => {
    setSelectedAsset(asset);
    setTradeType(type);
    setModalOpen(true);
  };

  return (
    <>
      <div className={styles.table}>
        {/* Table Header */}
        <div className={styles.header}>
          <button onClick={() => onSort("name")} className={styles.sortButton}>
            Asset {sortBy === "name" && (isAsc ? "↑" : "↓")}
          </button>
          <button onClick={() => onSort("price")} className={styles.sortButton}>
            Price {sortBy === "price" && (isAsc ? "↑" : "↓")}
          </button>
          <div>Actions</div>
        </div>

        {/* Table Rows */}
        {assets.map((asset) => (
          <div key={asset.id} className={styles.row}>
            <div className={styles.cell}>
              <img
                src={asset.image}
                alt={asset.name}
                className={styles.icon}
                width={24}
                height={24}
                loading="lazy"
              />
              <span>
                {asset.name} ({asset.symbol.toUpperCase()})
              </span>
            </div>
            <div className={styles.cell}>
              {formatCurrency(asset.current_price)}
            </div>
            <div className={styles.cell}>
              <DropdownMenu>
                <DropdownMenuTrigger className={styles.actionButton}>
                  Quick Trade
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuItem
                    onClick={() => handleTradeAction(asset, "buy")}
                  >
                    Buy
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => handleTradeAction(asset, "sell")}
                  >
                    Sell
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Trade Modal */}
      <QuickTradeModal
        asset={selectedAsset}
        open={modalOpen}
        onOpenChange={setModalOpen}
        type={tradeType}
      />
    </>
  );
};

export default AssetsTable;
