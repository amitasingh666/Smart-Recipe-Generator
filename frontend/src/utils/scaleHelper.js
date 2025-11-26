export const scaleQuantity = (quantityUnit, scaleFactor) => {
  if (scaleFactor === 1 || !quantityUnit) return quantityUnit;

  const parts = quantityUnit.trim().split(/\s+/);
  const rawQuantity = parts[0];

  if (!isNaN(parseFloat(rawQuantity))) {
    let quantity = 0;
    if (rawQuantity.includes("/")) {
      const [num, den] = rawQuantity.split("/").map((n) => parseFloat(n));
      quantity = num / den;
    } else {
      quantity = parseFloat(rawQuantity);
    }

    const unit = parts.slice(1).join(" ");

    const scaledQuantity = quantity * scaleFactor;

    const formattedQuantity = Math.round(scaledQuantity * 100) / 100;

    return unit ? `${formattedQuantity} ${unit}` : formattedQuantity.toString();
  }
  return quantityUnit;
};
