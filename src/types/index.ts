// Tax bracket for a single income range
export interface TaxBracket {
  min: number;
  max: number;
  rate: number;
}

// A country with its tax brackets
export interface Country {
  code: string;
  name: string;
  currency: string;
  brackets: TaxBracket[];
}

// Result returned from calculateTax()
export interface TaxResult {
  totalTax: number;
  effectiveRate: number;
  netIncome: number;
  breakdown: TaxBreakdownItem[];
}

export interface TaxBreakdownItem {
  rate: number;
  taxable: number;
  tax: number;
}

// A saved calculation record from Firestore
export interface CalculationRecord {
  id: string;
  country: string;
  countryName: string;
  currency: string;
  income: number;
  totalTax: number;
  effectiveRate: number;
  netIncome: number;
  createdAt: { toDate: () => Date } | null;
}

// User profile stored in Firestore
export interface UserProfile {
  country?: string;
  income?: number;
}

// Navigation param types
export type RootStackParamList = {
  Login:   undefined;
  Home:    undefined;
  Result:  { result: TaxResult; income: number; country: Country };
  History: undefined;
};