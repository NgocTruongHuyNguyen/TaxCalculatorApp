import { useState } from "react";
import { countries } from "../data/taxRules";
import { Country, TaxResult } from "../types";
import { calculateTax } from "../utils/taxCalculator";

type CalculateOutput = {
  result: TaxResult;
  income: number;
} | null;

export default function useTaxCalculator(defaultCountry?: Country) {
  const [selectedCountry, setSelectedCountry] = useState<Country>(
    defaultCountry ?? countries[0]
  );

  const [income, setIncome] = useState<string>("");

  const calculate = (): CalculateOutput => {
    const num = parseFloat(income.replace(/,/g, ""));
    if (!num || num < 0) return null;
    return { result: calculateTax(num, selectedCountry.brackets), income: num };
  };

  return { selectedCountry, setSelectedCountry, income, setIncome, calculate };
}