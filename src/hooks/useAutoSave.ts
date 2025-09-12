import { useEffect, useRef } from 'react';

export const useAutoSave = (
  data: any,
  saveFunction: (data: any) => void,
  time: number = 5 * 60 * 1000
) => {
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const lastSavedData = useRef<any>(null);

  useEffect(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    intervalRef.current = setInterval(() => {
      if (JSON.stringify(data) !== JSON.stringify(lastSavedData.current)) {
        saveFunction(data);
        lastSavedData.current = data;
      }
    }, time);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [data, saveFunction, time]);
};
