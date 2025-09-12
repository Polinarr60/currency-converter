export const normalizeNumber = (value: string): number => {
  return +value.replace(',', '.');
};
