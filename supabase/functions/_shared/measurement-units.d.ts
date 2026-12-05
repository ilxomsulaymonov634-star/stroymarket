type MeasurementUnitDefinition = {
  key: string;
  label: string;
  shortLabel: string;
  suffix: string;
  allowManualQty: boolean;
};

type MeasurementUnitsApi = {
  UNITS: Record<string, MeasurementUnitDefinition>;
  calculateLineTotal(product: object, quantity: number, unitKey: string): {
    qty: number;
    unitKey: string;
    unitLabel: string;
    unitPrice: number;
    priceMode: "retail" | "wholesale";
    lineTotal: number;
  };
  convertQuantity(quantity: number, fromUnit: string, toUnit: string, product: object): number;
  formatUnitDisplay(quantity: number | string, unitKey: string): string;
  getMaxQuantity(product: object, unitKey: string): number;
  getPriceMode(product: object, quantity: number, unitKey: string): "retail" | "wholesale";
  getProductUnitConfig(product: object): {
    baseUnit: string;
    allowedUnits: string[];
    unitConversions: Record<string, number>;
  };
  getUnitDefinition(unitKey: string): MeasurementUnitDefinition;
  getUnitPrice(product: object, quantity: number, unitKey: string, priceMode?: "retail" | "wholesale"): {
    type: "retail" | "wholesale";
    amount: number;
  };
  getWholesaleThreshold(product: object, unitKey: string): number;
  isValidProductUnitConfig(product: object): boolean;
};

declare global {
  var StroyMarketUnits: MeasurementUnitsApi;
}

export {};
