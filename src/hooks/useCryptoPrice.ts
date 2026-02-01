import { useQuery } from "@tanstack/react-query";
import { fetchCryptoPrice } from "../services/fetchCrypto";

const useCryptoPrice = (cryptoId: string | null) => {
  return useQuery({
    queryKey: ["price", cryptoId],
    queryFn: () => fetchCryptoPrice(cryptoId!),
    enabled: !!cryptoId,
  });
};

export default useCryptoPrice;
