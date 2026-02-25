export const getColor = (gameId, winningHand) => {
  return {
    Andar: "#ce1822",
    Bahar: "#1a5dc6",
  }[winningHand];
};
