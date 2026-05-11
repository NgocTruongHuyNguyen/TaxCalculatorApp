import { TaxBracket, TaxResult } from "../types";

export function calculateTax (income: number, brackets: TaxBracket[]): TaxResult{
    let totalTax = 0
    const breakdown = []

    for (const bracket of brackets) {
        if (income <= bracket.min) break;
        const taxable = Math.min(income, bracket.max) - bracket.min;
        const tax = taxable * bracket.rate;
        if (tax > 0) breakdown.push({rate: bracket.rate, taxable,tax});
        totalTax += tax;
    }

    console.log (totalTax)

    return {
        totalTax, 
        effectiveRate: income > 0 ? (totalTax / income) * 100 : 0,
        netIncome: income - totalTax,
        breakdown,
    }
}