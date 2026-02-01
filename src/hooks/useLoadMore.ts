import { useState } from "react";

const useLoadMore = () => {
  const [visible, setVisible] = useState(10);

  const loadMore = () => setVisible((prev) => prev + 10);
  const showAll = () => setVisible(50);

  return { visible, loadMore, showAll, hasMore: visible < 50 };
};

export default useLoadMore;
