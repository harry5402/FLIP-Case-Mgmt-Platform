// "Plaintiff Profit per Unit" for one defendant (defendants.plaintiff_profit_per_unit).
// NULL means "use the case's figure" (cases.plaintiff_profit_per_unit).

const MAX_PROFIT = 1000000000;

// undefined = leave as is; null or "" = back to the case figure; otherwise an amount >= 0.
const parseProfitPerUnit = (value) => {
  if (value === undefined) return { change: false, amount: null };
  if (value === null || (typeof value === "string" && value.trim() === "")) {
    return { change: true, amount: null };
  }
  const amount = typeof value === "number" || typeof value === "string" ? Number(value) : NaN;
  if (!Number.isFinite(amount) || amount < 0 || amount > MAX_PROFIT) {
    return { error: "Plaintiff Profit per Unit must be a number, 0 or more." };
  }
  return { change: true, amount };
};

module.exports = { parseProfitPerUnit };
