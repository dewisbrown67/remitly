/**
 * India bank list for recipient bank selection (Bank Deposit).
 * Popular banks have logos; more options may have optional logo.
 */
export interface BankOption {
  id: string
  name: string
  logoUrl?: string
}

export const POPULAR_BANKS_INDIA: BankOption[] = [
  {
    id: "sbi",
    name: "State Bank of India (SBI)",
    logoUrl:
      "https://media.remitly.io/sbi_logo_new_logo_sun_nov_07_202.JviuP97TqJnhjCAo.png",
  },
  {
    id: "hdfc",
    name: "HDFC Bank",
    logoUrl: "https://media.remitly.io/hdfc_mon_nov_07_2016.DP4WhfcvkMEA82Ys7Ryyf.png",
  },
  {
    id: "pnb",
    name: "Punjab National Bank (PNB)",
    logoUrl:
      "https://media.remitly.io/punjab_national_bank_mon_nov_07_.5oOEowHngkzeS5NrWT5ad.png",
  },
  {
    id: "icici",
    name: "ICICI Bank",
    logoUrl:
      "https://media.remitly.io/icici_rgb_mon_jan_22_2024.bD56TI2smTyVsGd5.jpg",
  },
  {
    id: "axis",
    name: "Axis Bank",
    logoUrl: "https://media.remitly.io/axis_thu_mar_14_2024.QJN9fspCTr9JJtP6.jpg",
  },
  {
    id: "canara",
    name: "Canara Bank",
    logoUrl:
      "https://media.remitly.io/canara_bank_logo_thu_feb_11_2021.ukTWTistCifoaxLC.png",
  },
]

export const MORE_BANKS_INDIA: BankOption[] = [
  {
    id: "federal",
    name: "Federal Bank",
    logoUrl:
      "https://cdn.remitly.com/images/v1/img/federal_bank_logo_svg_mon_jan_06.4qd3FdhOQI5f6cfA.png",
  },
  { id: "ap-mahesh", name: "A.P. Mahesh Cooperative Urban Bank" },
  { id: "au-sf", name: "AU Small Finance Bank" },
  { id: "abhyudaya", name: "Abhyudaya Cooperative Bank" },
  { id: "adcb", name: "Abu Dhabi Commercial Bank" },
  { id: "aditya-birla", name: "Aditya Birla Payments Bank" },
  { id: "ahmedabad-mercantile", name: "Ahmedabad Mercantile Cooperative Bank" },
  { id: "andhra", name: "Andhra Bank" },
  { id: "ap-grameena", name: "Andhra Pradesh Grameena Vikas Bank" },
  { id: "ap-state-coop", name: "Andhra Pradesh State Cooperative Bank" },
  { id: "apna-sahakari", name: "Apna Sahakari Bank" },
  { id: "arvind-sahakari", name: "Arvind Sahakari Bank" },
  { id: "bandhan", name: "Bandhan Bank Limited" },
  { id: "bank-of-baroda", name: "Bank of Baroda" },
  { id: "bank-of-india", name: "Bank of India" },
  { id: "bank-of-maharashtra", name: "Bank of Maharashtra" },
  { id: "central-bank", name: "Central Bank of India" },
  { id: "city-union", name: "City Union Bank" },
  { id: "dcb", name: "DCB Bank" },
  { id: "idfc-first", name: "IDFC First Bank" },
  { id: "indian-bank", name: "Indian Bank" },
  { id: "indian-overseas", name: "Indian Overseas Bank" },
  { id: "indusind", name: "Indusind Bank" },
  { id: "jammu-kashmir", name: "Jammu and Kashmir Bank" },
  { id: "karnataka", name: "Karnataka Bank" },
  { id: "karur-vysya", name: "Karur Vysya Bank" },
  { id: "kotak", name: "Kotak Mahindra Bank" },
  { id: "rbl", name: "RBL Bank" },
  { id: "south-indian", name: "South Indian Bank" },
  { id: "tamilnad-mercantile", name: "Tamilnad Mercantile Bank" },
  { id: "uco", name: "UCO Bank" },
  { id: "union", name: "Union Bank of India" },
  { id: "yes", name: "YES Bank" },
]

const ALL_BANKS_INDIA = [...POPULAR_BANKS_INDIA, ...MORE_BANKS_INDIA]

export function getBankNameById(bankId: string): string {
  const bank = ALL_BANKS_INDIA.find((b) => b.id === bankId)
  return bank?.name ?? "Bank"
}
