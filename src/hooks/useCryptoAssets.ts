import { useQuery } from "@tanstack/react-query";
import { fetchCryptoAssets } from "../services/fetchCrypto";

const useCryptoAssets = () => {
  return useQuery({
    queryKey: ["assets"],
    queryFn: fetchCryptoAssets,
  });
};

export default useCryptoAssets;
