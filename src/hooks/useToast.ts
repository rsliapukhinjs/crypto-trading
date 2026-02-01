import useToastStore from "../stores/toastStore";

const useToast = () => {
  const { addToast, removeToast, clearToasts } = useToastStore();

  return {
    toast: addToast,
    removeToast,
    clearToasts,
    // Convenience methods
    success: (message: string) => addToast(message, "success"),
    error: (message: string) => addToast(message, "error"),
    info: (message: string) => addToast(message, "info"),
  };
};

export default useToast;
