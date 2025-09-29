export const STATE_SWITCH = ".jss177";

export const HAMBURGER_BUTTON = ".jss261 > .jss216";

export const HAMBURGER_MENU = {
  MASTER_TABLE: '[href="/index.html"]',
  ADD: '[href="/legacy/AddFund"]',
  AUDIT: '[href="/audit/funds"]',
  ADMIN: '[href="/admin"]',
  FUND_ARCHIVE: '[href="/archived/funds"]'
};

// mandatory fields only for now
export const CORE = {
  TEXT_FIELDS: ["#rebrandedRetailSubAccountName", "#underlyingInvestment"],
  NUMERIC_FIELDS: [
    "#threeAlphaCodeInvestmentIdUsa",
    "#threeAlphaCodeInvestmentIdNy"
  ]
};
export const ADMIN = {
  TEXT_FIELDS: ["#tenCharacterCodeUsaNy", "#thirtyCharacterWebNameUsaNy"],
  NUMERIC_FIELDS: ["#threeDigitNumericCodeUsa", "#threeDigitNumericCodeNy"],
  DATES: ["#subAccountDateUsa", "#subAccountDateNy", "#underlyingDate"]
};

export const NEXT_BUTTON =
  '[style="display: flex; justify-content: center;"] > [tabindex="0"]';

export const CAT_AND_SPANISH = {
  NUMERIC_FIELDS: [
    "#chadsRisk",
    "#withdrawalSortOrder",
    "#figBookSortOrder",
    "#assetClassRiskOrder"
  ]
};
