export const formatCurrency = (
  value?: string | number
) => {

  return Number(value || 0)
    .toLocaleString(
      "es-CO",
      {
        style: "currency",
        currency: "COP",
        maximumFractionDigits: 0
      }
    );

};