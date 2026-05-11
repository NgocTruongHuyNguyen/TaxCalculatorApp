import { Country } from "../types";

export const countries: Country[] = [
  {
    code: "NZ", name: "New Zealand", currency: "NZD",
    brackets: [
      { min: 0,      max: 14000,   rate: 0.105 },
      { min: 14000,  max: 48000,   rate: 0.175 },
      { min: 48000,  max: 70000,   rate: 0.30  },
      { min: 70000,  max: 180000,  rate: 0.33  },
      { min: 180000, max: Infinity,rate: 0.39  },
    ],
  },
  {
    code: "AU", name: "Australia", currency: "AUD",
    brackets: [
      { min: 0,      max: 18200,   rate: 0.00  },
      { min: 18200,  max: 45000,   rate: 0.19  },
      { min: 45000,  max: 120000,  rate: 0.325 },
      { min: 120000, max: 180000,  rate: 0.37  },
      { min: 180000, max: Infinity,rate: 0.45  },
    ],
  },
  {
    code: "US", name: "United States", currency: "USD",
    brackets: [
      { min: 0,      max: 11600,   rate: 0.10 },
      { min: 11600,  max: 47150,   rate: 0.12 },
      { min: 47150,  max: 100525,  rate: 0.22 },
      { min: 100525, max: 191950,  rate: 0.24 },
      { min: 191950, max: 243725,  rate: 0.32 },
      { min: 243725, max: 609350,  rate: 0.35 },
      { min: 609350, max: Infinity,rate: 0.37 },
    ],
  },
  {
    code: "GB", name: "United Kingdom", currency: "GBP",
    brackets: [
      { min: 0,      max: 12570,   rate: 0.00 },
      { min: 12570,  max: 50270,   rate: 0.20 },
      { min: 50270,  max: 125140,  rate: 0.40 },
      { min: 125140, max: Infinity,rate: 0.45 },
    ],
  },
  {
    code: "DE", name: "Germany", currency: "EUR",
    brackets: [
      { min: 0,      max: 11604,   rate: 0.00 },
      { min: 11604,  max: 66760,   rate: 0.14 },
      { min: 66760,  max: 277825,  rate: 0.42 },
      { min: 277825, max: Infinity,rate: 0.45 },
    ],
  },
  {
    code: "CA", name: "Canada", currency: "CAD",
    brackets: [
      { min: 0,      max: 55867,   rate: 0.15  },
      { min: 55867,  max: 111733,  rate: 0.205 },
      { min: 111733, max: 154906,  rate: 0.26  },
      { min: 154906, max: 220000,  rate: 0.29  },
      { min: 220000, max: Infinity,rate: 0.33  },
    ],
  },
];