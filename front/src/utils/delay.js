const FIVE_SECOND = 5000;

export const sleep = (ms = FIVE_SECOND) =>
  new Promise((resolve) => setTimeout(resolve, ms));
