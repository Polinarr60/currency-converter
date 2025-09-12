import { useRef, useCallback } from 'react';

export const useThrottle = <T extends (...args: unknown[]) => unknown>(
  callback: T,
  delay: number,
  onThrottled?: () => void
): T => {
  const lastCall = useRef<number>(0);

  return useCallback(
    (...args: Parameters<T>) => {
      const now = Date.now();

      if (now - lastCall.current >= delay) {
        lastCall.current = now;
        callback(...args);
      } else {
        onThrottled?.();
      }
    },
    [callback, delay, onThrottled]
  ) as T;
};
