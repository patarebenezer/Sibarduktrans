import { useEffect, useState } from "react";

function useStateWithStorage<T>(
  key: string,
  defaultValue: T
): [T, React.Dispatch<React.SetStateAction<T>>] {
  // Initialize state dengan nilai dari localStorage atau defaultValue
  const [value, setValue] = useState<T>(() => {
    if (typeof window !== "undefined") {
      // Pastikan berjalan hanya di client side
      const storedValue = localStorage.getItem(key);
      return storedValue !== null ? JSON.parse(storedValue) : defaultValue;
    }
    return defaultValue;
  });

  // Update localStorage setiap kali state berubah
  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem(key, JSON.stringify(value));
    }
  }, [key, value]);

  return [value, setValue];
}

export default useStateWithStorage;
