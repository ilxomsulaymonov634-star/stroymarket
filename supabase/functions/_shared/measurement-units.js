(function (global) {
  const UNITS = Object.freeze({
    kg: Object.freeze({ key: "kg", label: "Kg", shortLabel: "kg", suffix: "kg", allowManualQty: true }),
    m2: Object.freeze({ key: "m2", label: "m²", shortLabel: "m²", suffix: "m²", allowManualQty: true }),
    qop: Object.freeze({ key: "qop", label: "Qop", shortLabel: "qop", suffix: "qop", allowManualQty: true }),
    metr: Object.freeze({ key: "metr", label: "Metr", shortLabel: "metr", suffix: "metr", allowManualQty: true }),
    banka: Object.freeze({ key: "banka", label: "Banka", shortLabel: "banka", suffix: "banka", allowManualQty: true }),
    dona: Object.freeze({ key: "dona", label: "Dona", shortLabel: "dona", suffix: "dona", allowManualQty: true }),
    poddon: Object.freeze({ key: "poddon", label: "Poddon", shortLabel: "poddon", suffix: "poddon", allowManualQty: true }),
    chelak: Object.freeze({ key: "chelak", label: "Chelak", shortLabel: "chelak", suffix: "chelak", allowManualQty: true }),
    litr: Object.freeze({ key: "litr", label: "Litr", shortLabel: "litr", suffix: "litr", allowManualQty: true }),
    komplekt: Object.freeze({ key: "komplekt", label: "Komplekt", shortLabel: "komplekt", suffix: "komplekt", allowManualQty: true }),
  });

  function hasUnit(unitKey) {
    return typeof unitKey === "string" && Object.prototype.hasOwnProperty.call(UNITS, unitKey);
  }

  function getUnitDefinition(unitKey) {
    return hasUnit(unitKey) ? UNITS[unitKey] : {
      key: String(unitKey || ""),
      label: String(unitKey || "Birlik"),
      shortLabel: String(unitKey || "birlik"),
      suffix: String(unitKey || "birlik"),
      allowManualQty: true,
    };
  }

  function getProductUnitConfig(product) {
    const baseUnit = String(product.baseUnit || product.base_unit || product.unit || "");
    const allowedUnitsInput = product.allowedUnits || product.allowed_units;
    const conversionsInput = product.unitConversions || product.unit_conversions;
    const sourceUnits = Array.isArray(allowedUnitsInput) && allowedUnitsInput.length
      ? allowedUnitsInput
      : [baseUnit];
    const sourceConversions = conversionsInput && typeof conversionsInput === "object"
      ? conversionsInput
      : {};
    const unitConversions = { [baseUnit]: 1 };
    const allowedUnits = [baseUnit];

    sourceUnits.forEach((unitKey) => {
      if (!hasUnit(unitKey) || allowedUnits.includes(unitKey)) return;
      const factor = Number(sourceConversions[unitKey]);
      if (!Number.isFinite(factor) || factor <= 0) return;
      allowedUnits.push(unitKey);
      unitConversions[unitKey] = factor;
    });

    return { baseUnit, allowedUnits, unitConversions };
  }

  function isValidProductUnitConfig(product) {
    const baseUnit = product.base_unit || product.baseUnit || product.unit;
    const allowedUnits = product.allowed_units || product.allowedUnits;
    const unitConversions = product.unit_conversions || product.unitConversions;
    if (!hasUnit(baseUnit)
      || !Array.isArray(allowedUnits) || allowedUnits.length < 1
      || !allowedUnits.includes(baseUnit) || new Set(allowedUnits).size !== allowedUnits.length
      || !unitConversions || typeof unitConversions !== "object" || Array.isArray(unitConversions)) return false;
    if (Object.keys(unitConversions).length !== allowedUnits.length) return false;
    return allowedUnits.every((unitKey) => hasUnit(unitKey)
      && Number.isFinite(Number(unitConversions[unitKey]))
      && Number(unitConversions[unitKey]) > 0)
      && Number(unitConversions[baseUnit]) === 1;
  }

  function convertQuantity(quantity, fromUnit, toUnit, product) {
    const config = getProductUnitConfig(product);
    const fromFactor = Number(config.unitConversions[fromUnit]);
    const toFactor = Number(config.unitConversions[toUnit]);
    if (!config.allowedUnits.includes(fromUnit) || !config.allowedUnits.includes(toUnit)
      || !Number.isFinite(fromFactor) || !Number.isFinite(toFactor) || toFactor <= 0) {
      throw new RangeError("Mahsulot uchun birlik konversiyasi sozlanmagan.");
    }
    const converted = Number(quantity) * fromFactor / toFactor;
    return Math.round(converted * 1_000_000_000) / 1_000_000_000;
  }

  function getPriceMode(product, quantity, unitKey) {
    const config = getProductUnitConfig(product);
    const baseQuantity = convertQuantity(quantity, unitKey, config.baseUnit, product);
    return baseQuantity >= Number(product.wholesaleThreshold ?? product.wholesale_threshold ?? Infinity)
      ? "wholesale"
      : "retail";
  }

  function getUnitPrice(product, quantity, unitKey, priceMode = getPriceMode(product, quantity, unitKey)) {
    const config = getProductUnitConfig(product);
    if (!config.allowedUnits.includes(unitKey)) throw new RangeError("Mahsulot uchun bu o‘lchov birligi ruxsat etilmagan.");
    return {
      type: priceMode,
      amount: Math.round(Number(product[priceMode]) * Number(config.unitConversions[unitKey]) * 100) / 100,
    };
  }

  function calculateLineTotal(product, quantity, unitKey) {
    const unitPrice = getUnitPrice(product, quantity, unitKey);
    return {
      qty: Number(quantity),
      unitKey,
      unitLabel: getUnitDefinition(unitKey).label,
      unitPrice: unitPrice.amount,
      priceMode: unitPrice.type,
      lineTotal: Math.round(unitPrice.amount * Number(quantity) * 100) / 100,
    };
  }

  function getMaxQuantity(product, unitKey) {
    const config = getProductUnitConfig(product);
    const factor = Number(config.unitConversions[unitKey]);
    if (!config.allowedUnits.includes(unitKey) || !Number.isFinite(factor) || factor <= 0) {
      throw new RangeError("Mahsulot uchun bu o‘lchov birligi ruxsat etilmagan.");
    }
    return Number(product.stock) / factor;
  }

  function getWholesaleThreshold(product, unitKey) {
    return convertQuantity(
      Number(product.wholesaleThreshold ?? product.wholesale_threshold ?? Infinity),
      getProductUnitConfig(product).baseUnit,
      unitKey,
      product,
    );
  }

  function formatUnitDisplay(quantity, unitKey) {
    return `${quantity} ${getUnitDefinition(unitKey).suffix}`;
  }

  global.StroyMarketUnits = Object.freeze({
    UNITS,
    calculateLineTotal,
    convertQuantity,
    formatUnitDisplay,
    getMaxQuantity,
    getPriceMode,
    getProductUnitConfig,
    getUnitDefinition,
    getUnitPrice,
    getWholesaleThreshold,
    isValidProductUnitConfig,
  });
})(globalThis);
