Feature: Home page [Index.html] specific validations

   Generic validations on home page

   #TODO: following are the pending scenarios in index page
   #search for a fund
   #view fund
   #edit fund
   #availability of archive button for only productionized funds
   #"No changes were made to this fund" when a fund being saved without any new changes

   Scenario: Navigate to various cells in master table by scrolling horizontally and vertically
   # Given user visit index page
   # And the url should include "/index.html"
   # And switch release to "2020-12-30"
   # And verify the release "2020-12-30" is selected
   Given user select a release "2020-12-30"
   # #/* Move to various cells horizontally for fund ABV */
   #And verify value "AB Discovery Value Fund" under column "Rebranded Retail Sub-Account Name" for fund "ABV" is not highlighted
   # And verify value "AB Discovery Value Fund" under column "Underlying Investment" for fund "ABV" is not highlighted
   # And verify value "AllianceBernstein L.P." under column "Sub-Adviser/Fund Manager" for fund "ABV" is not highlighted
   # And verify value "Advisor" under column "Share Class" for fund "ABV" is not highlighted
   # And verify value "Small Cap Value" under column "Manulife House Category" for fund "ABV" is not highlighted
   # And verify value "Russell 2500 Value" under column "Primary Index" for fund "ABV" is not highlighted
   # And verify value "NA" under column "Secondary Index" for fund "ABV" is not highlighted
   # And verify value "Small Value" under column "Morningstar Category" for fund "ABV" is not highlighted
   # And verify value "Aggressive Growth" under column "Risk Category" for fund "ABV" is not highlighted
   # And verify value "ABV" under column "Investment ID USA" for fund "ABV" is not highlighted
   # And verify value "NFX" under column "Investment ID NY" for fund "ABV" is not highlighted
   # And verify value "ABYSX" under column "Ticker" for fund "ABV" is not highlighted
   # And verify value "FOUSA02TGF" under column "SECIDs" for fund "ABV" is not highlighted
   # And verify value "018914408" under column "CUSIP # (USA only)" for fund "ABV" is not highlighted
   # And verify value "2018-05-07" under column "US Sub Account Date" for fund "ABV" is not highlighted
   # And verify value "2018-05-07" under column "NY Sub Account Date" for fund "ABV" is not highlighted
   # And verify value "2001-03-29" under column "Underlying Date" for fund "ABV" is not highlighted
   # And verify value "AllianceBernstein" under column "Manager Short Name" for fund "ABV" is not highlighted
   # And verify value "129" under column "Fund Manager Code" for fund "ABV" is not highlighted
   # And verify value "AB DISVF" under column "10 Character Code (USA/NY)" for fund "ABV" is not highlighted
   # And verify value "AB Discovery Value Fund" under column "30 Character Name/Web Name (USA/NY)" for fund "ABV" is not highlighted
   # And verify value "667" under column "3 Digit Numeric Code USA" for fund "ABV" is not highlighted
   # And verify value "667" under column "3 Digit Numeric Code NY" for fund "ABV" is not highlighted
   # And verify value "null" under column "Min Date" for fund "ABV" is not highlighted
   # And verify value "null" under column "Max Date" for fund "ABV" is not highlighted
   # And verify value "Retail" under column "Retail/Sub-advised" for fund "ABV" is not highlighted
   # And verify value "11" under column "FSW" for fund "ABV" is not highlighted
   # And verify value "N" under column "QDIA" for fund "ABV" is not highlighted
   # And verify value "null" under column "Closed to New Business" for fund "ABV" is not highlighted
   # And verify value "null" under column "Closed to New Business Date" for fund "ABV" is not highlighted
   # And verify value "null" under column "Competing Fund" for fund "ABV" is not highlighted
   # And verify value "Hybrid" under column "NML Selector" for fund "ABV" is not highlighted
   # And verify value "Y" under column "Merrill Lynch Approved" for fund "ABV" is not highlighted
   # And verify value "Y" under column "Wilshire Approved" for fund "ABV" is not highlighted
   # And verify value "N" under column "ESG Fund" for fund "ABV" is not highlighted
   # And verify value "0.35" under column "AMC" for fund "ABV" is not highlighted
   # And verify value "0.25" under column "STA" for fund "ABV" is not highlighted
   # And verify value "0" under column "12b1" for fund "ABV" is not highlighted
   # And verify value "0" under column "Other & Other Revenue Combined" for fund "ABV" is not highlighted
   # And verify value "null" under column "Sub-advisory" for fund "ABV" is not highlighted
   # And verify value "B" under column "Retail/Venture Selector (USA)" for fund "ABV" is not highlighted
   # And verify value "B" under column "Retail/Venture Selector (NY)" for fund "ABV" is not highlighted
   # And verify value "null" under column "Passive Options" for fund "ABV" is not highlighted
   # And verify value "N" under column "JH Owned & Managed" for fund "ABV" is not highlighted
   # And verify value "N" under column "Affiliation" for fund "ABV" is not highlighted
   # And verify value "Fondo de Descubrimiento de Valor de AB" under column "Fund Name Spanish" for fund "ABV" is not highlighted
   # And verify value "Fondo de Descubrimiento de Valor de AB" under column "Underlying Investment Spanish" for fund "ABV" is not highlighted
   # And verify value "Domestic Equity" under column "English Asset Class" for fund "ABV" is not highlighted
   # And verify value "Valores Nacionales" under column "Spanish Asset Class" for fund "ABV" is not highlighted
   # And verify value "9 Matrix, Small - Value" under column "Asset Matrix" for fund "ABV" is not highlighted
   # And verify value "385" under column "Chad's Risk" for fund "ABV" is not highlighted
   # And verify value "340" under column "Withdrawal Sort Order" for fund "ABV" is not highlighted
   # And verify value "121" under column "Asset Class Risk Order" for fund "ABV" is not highlighted
   # And verify value "Small Cap Value" under column "ICWeb Category" for fund "ABV" is not highlighted
   # And verify value "RET" under column "Fredom Category" for fund "ABV" is not highlighted
   # And verify value "Y" under column "Raymond James" for fund "ABV" is not highlighted
   # And verify value "null" under column "Family Code" for fund "ABV" is not highlighted
   # And verify value "null" under column "JHI Fund Code" for fund "ABV" is not highlighted
   # And verify value "E667" under column "RPS Fund Code" for fund "ABV" is not highlighted
   # And verify value "D667" under column "RPS Fund Code NY" for fund "ABV" is not highlighted
   # And verify value "Y" under column "Merrill Lynch Covered" for fund "ABV" is not highlighted


   # #Move to various cells horizontally based on their category order for fund ABV
   # # /* CORE */
   # And verify value "AB Discovery Value Fund" under column "Rebranded Retail Sub-Account Name" for fund "ABV" is not highlighted
   # And verify value "AB Discovery Value Fund" under column "Underlying Investment" for fund "ABV" is not highlighted
   # And verify value "Advisor" under column "Share Class" for fund "ABV" is not highlighted
   # And verify value "Small Cap Value" under column "Manulife House Category" for fund "ABV" is not highlighted
   # And verify value "Russell 2500 Value" under column "Primary Index" for fund "ABV" is not highlighted
   # And verify value "NA" under column "Secondary Index" for fund "ABV" is not highlighted
   # And verify value "Small Value" under column "Morningstar Category" for fund "ABV" is not highlighted
   # And verify value "Aggressive Growth" under column "Risk Category" for fund "ABV" is not highlighted
   # And verify value "ABV" under column "Investment ID USA" for fund "ABV" is not highlighted
   # And verify value "NFX" under column "Investment ID NY" for fund "ABV" is not highlighted
   # And verify value "AllianceBernstein L.P." under column "Sub-Adviser/Fund Manager" for fund "ABV" is not highlighted
   # # /* ADMIN */
   # And verify value "ABYSX" under column "Ticker" for fund "ABV" is not highlighted
   # And verify value "FOUSA02TGF" under column "SECIDs" for fund "ABV" is not highlighted
   # And verify value "018914408" under column "CUSIP # (USA only)" for fund "ABV" is not highlighted
   # And verify value "2018-05-07" under column "US Sub Account Date" for fund "ABV" is not highlighted
   # And verify value "2018-05-07" under column "NY Sub Account Date" for fund "ABV" is not highlighted
   # And verify value "2001-03-29" under column "Underlying Date" for fund "ABV" is not highlighted
   # And verify value "129" under column "Fund Manager Code" for fund "ABV" is not highlighted
   # And verify value "AllianceBernstein" under column "Manager Short Name" for fund "ABV" is not highlighted
   # And verify value "AB DISVF" under column "10 Character Code (USA/NY)" for fund "ABV" is not highlighted
   # And verify value "AB Discovery Value Fund" under column "30 Character Name/Web Name (USA/NY)" for fund "ABV" is not highlighted
   # And verify value "667" under column "3 Digit Numeric Code NY" for fund "ABV" is not highlighted
   # And verify value "667" under column "3 Digit Numeric Code USA" for fund "ABV" is not highlighted
   # And verify value "null" under column "Max Date" for fund "ABV" is not highlighted
   # And verify value "null" under column "Min Date" for fund "ABV" is not highlighted
   # And verify value "null" under column "Family Code" for fund "ABV" is not highlighted
   # # /* APPROVAL AND DISTRIBUTION */
   # # And verify value "null" under column "Competing Fund" for fund "ABV" is not highlighted
   # And verify value "Hybrid" under column "NML Selector" for fund "ABV" is not highlighted
   # And verify value "11" under column "FSW" for fund "ABV" is not highlighted
   # And verify value "Retail" under column "Retail/Sub-advised" for fund "ABV" is not highlighted
   # And verify value "Y" under column "Raymond James" for fund "ABV" is not highlighted
   # And verify value "N" under column "ESG Fund" for fund "ABV" is not highlighted
   # And verify value "N" under column "QDIA" for fund "ABV" is not highlighted
   # And verify value "Y" under column "Merrill Lynch Approved" for fund "ABV" is not highlighted
   # And verify value "Y" under column "Wilshire Approved" for fund "ABV" is not highlighted
   # And verify value "null" under column "Closed to New Business" for fund "ABV" is not highlighted
   # And verify value "null" under column "Closed to New Business Date" for fund "ABV" is not highlighted
   # # /* FINANCE */
   # And verify value "0.35" under column "AMC" for fund "ABV" is not highlighted
   # And verify value "0.25" under column "STA" for fund "ABV" is not highlighted
   # And verify value "0" under column "12b1" for fund "ABV" is not highlighted
   # And verify value "0" under column "Other & Other Revenue Combined" for fund "ABV" is not highlighted
   # And verify value "null" under column "Sub-advisory" for fund "ABV" is not highlighted
   # And verify value "B" under column "Retail/Venture Selector (USA)" for fund "ABV" is not highlighted
   # And verify value "B" under column "Retail/Venture Selector (NY)" for fund "ABV" is not highlighted
   # And verify value "null" under column "Passive Options" for fund "ABV" is not highlighted
   # And verify value "N" under column "JH Owned & Managed" for fund "ABV" is not highlighted
   # And verify value "N" under column "Affiliation" for fund "ABV" is not highlighted
   # # /* CATEGORIZATION AND SPANISH */
   # And verify value "Fondo de Descubrimiento de Valor de AB" under column "Fund Name Spanish" for fund "ABV" is not highlighted
   # And verify value "Fondo de Descubrimiento de Valor de AB" under column "Underlying Investment Spanish" for fund "ABV" is not highlighted
   # And verify value "Domestic Equity" under column "English Asset Class" for fund "ABV" is not highlighted
   # And verify value "Valores Nacionales" under column "Spanish Asset Class" for fund "ABV" is not highlighted
   # And verify value "9 Matrix, Small - Value" under column "Asset Matrix" for fund "ABV" is not highlighted
   # And verify value "Small Cap Value" under column "ICWeb Category" for fund "ABV" is not highlighted
   # And verify value "RET" under column "Fredom Category" for fund "ABV" is not highlighted
   # And verify value "null" under column "JHI Fund Code" for fund "ABV" is not highlighted
   # And verify value "E667" under column "RPS Fund Code" for fund "ABV" is not highlighted
   # And verify value "D667" under column "RPS Fund Code NY" for fund "ABV" is not highlighted
   # And verify value "Y" under column "Merrill Lynch Covered" for fund "ABV" is not highlighted
   
   # #Move to various cells by moving vertically and horizontally.
   And in master table, search for the term "AB Discovery Value Fund" in top-right search bar
   And verify value "AB Discovery Value Fund" under column "Rebranded Retail Sub-Account Name" for fund "ABV" is not highlighted
   # And verify value "Advisor" under column "Share Class" for fund "ABV" is not highlighted
   # And in master table, search for the term "ClearBridge Mid Cap Fund" in top-right search bar
   # And verify value "ClearBridge Mid Cap Fund" under column "Underlying Investment" for fund "CBM" is not highlighted
   # And in master table, search for the term "EuroPacific Growth Fund" in top-right search bar
   # And verify value "American Funds Group" under column "Sub-Adviser/Fund Manager" for fund "EPG" is not highlighted
   # And in master table, search for the term "IRE" in top-right search bar
   # And verify value "R5" under column "Share Class" for fund "IRE" is not highlighted
   # And in master table, search for the term "JGL" in top-right search bar
   # And verify value "Sector" under column "Manulife House Category" for fund "JGL" is not highlighted
   # And in master table, search for the term "BLS" in top-right search bar
   # And verify value "S&P 500" under column "Primary Index" for fund "BLS" is not highlighted
   # And in master table, search for the term "LXH" in top-right search bar
   # And verify value "66% Russell 3000/ 28% MSCI ACWI ex-US/ 5% BarCap Agg Bond/ 1% ICE BofAML HY Master II" under column "Secondary Index" for fund "LXH" is not highlighted
   # And in master table, search for the term "BRS" in top-right search bar
   # And verify value "Allocation--50% to 70% Equity" under column "Morningstar Category" for fund "BRS" is not highlighted
   # And in master table, search for the term "500 Index Fund" in top-right search bar  
   # And verify value "Growth" under column "Risk Category" for fund "IND" is not highlighted
   # And in master table, search for the term "TCP" in top-right search bar
   # And verify value "TCP" under column "Investment ID USA" for fund "TCP" is not highlighted
   # And in master table, search for the term "JGB" in top-right search bar
   # And verify value "NGM" under column "Investment ID NY" for fund "JGB" is not highlighted
   # And in master table, search for the term "EQI" in top-right search bar
   # And verify value "null" under column "Ticker" for fund "EQI" is not highlighted
   # And in master table, search for the term "JSD" in top-right search bar
   # And verify value "F00000PUPC" under column "SECIDs" for fund "JSD" is not highlighted
   # And in master table, search for the term "DUL" in top-right search bar
   # And verify value "25434D823" under column "CUSIP # (USA only)" for fund "DUL" is not highlighted
   # And in master table, search for the term "IVY" in top-right search bar
   # And verify value "2017-05-08" under column "US Sub Account Date" for fund "IVY" is not highlighted
   # And in master table, search for the term "John Hancock Stable Value Guaranteed Income Fund" in top-right search bar
   # And verify value "null" under column "NY Sub Account Date" for fund "JH1" is not highlighted
   # And verify value "null" under column "Underlying Date" for fund "JH2" is not highlighted
   # And in master table, search for the term "RWL" in top-right search bar
   # And verify value "Virtus" under column "Manager Short Name" for fund "RWL" is not highlighted
   ## TODO: Change fund ABV to other random funds and update cheir corresponding values
   ## And verify value "129" under column "Fund Manager Code" for fund "ABV" is not highlighted
   ## And verify value "AB DISVF" under column "10 Character Code (USA/NY)" for fund "ABV" is not highlighted
   ## And verify value "AB Discovery Value Fund" under column "30 Character Name/Web Name (USA/NY)" for fund "ABV" is not highlighted
   ## And verify value "667" under column "3 Digit Numeric Code USA" for fund "ABV" is not highlighted
   ## And verify value "667" under column "3 Digit Numeric Code NY" for fund "ABV" is not highlighted
   ## And verify value "null" under column "Min Date" for fund "ABV" is not highlighted
   ## And verify value "null" under column "Max Date" for fund "ABV" is not highlighted
   ## And verify value "Retail" under column "Retail/Sub-advised" for fund "ABV" is not highlighted
   ## And verify value "11" under column "FSW" for fund "ABV" is not highlighted
   ## And verify value "N" under column "QDIA" for fund "ABV" is not highlighted
   ## And verify value "null" under column "Closed to New Business" for fund "ABV" is not highlighted
   ## And verify value "null" under column "Closed to New Business Date" for fund "ABV" is not highlighted
   ## And verify value "null" under column "Competing Fund" for fund "ABV" is not highlighted
   ## And verify value "Hybrid" under column "NML Selector" for fund "ABV" is not highlighted
   ## And verify value "Y" under column "Merrill Lynch Approved" for fund "ABV" is not highlighted
   ## And verify value "Y" under column "Wilshire Approved" for fund "ABV" is not highlighted
   ## And verify value "N" under column "ESG Fund" for fund "ABV" is not highlighted
   ## And verify value "0.35" under column "AMC" for fund "ABV" is not highlighted
   ## And verify value "0.25" under column "STA" for fund "ABV" is not highlighted
   ## And verify value "0" under column "12b1" for fund "ABV" is not highlighted
   ## And verify value "0" under column "Other & Other Revenue Combined" for fund "ABV" is not highlighted
   ## And verify value "null" under column "Sub-advisory" for fund "ABV" is not highlighted
   ## And verify value "B" under column "Retail/Venture Selector (USA)" for fund "ABV" is not highlighted
   ## And verify value "B" under column "Retail/Venture Selector (NY)" for fund "ABV" is not highlighted
   ## And verify value "null" under column "Passive Options" for fund "ABV" is not highlighted
   ## And verify value "N" under column "JH Owned & Managed" for fund "ABV" is not highlighted
   ## And verify value "N" under column "Affiliation" for fund "ABV" is not highlighted
   ## And verify value "Fondo de Descubrimiento de Valor de AB" under column "Fund Name Spanish" for fund "ABV" is not highlighted
   ## And verify value "Fondo de Descubrimiento de Valor de AB" under column "Underlying Investment Spanish" for fund "ABV" is not highlighted
   ## And verify value "Domestic Equity" under column "English Asset Class" for fund "ABV" is not highlighted
   ## And verify value "Valores Nacionales" under column "Spanish Asset Class" for fund "ABV" is not highlighted
   ## And verify value "9 Matrix, Small - Value" under column "Asset Matrix" for fund "ABV" is not highlighted
   ## And verify value "385" under column "Chad's Risk" for fund "ABV" is not highlighted
   ## And verify value "340" under column "Withdrawal Sort Order" for fund "ABV" is not highlighted
   ## And verify value "121" under column "Asset Class Risk Order" for fund "ABV" is not highlighted
   ## And verify value "Small Cap Value" under column "ICWeb Category" for fund "ABV" is not highlighted
   ## And verify value "RET" under column "Fredom Category" for fund "ABV" is not highlighted
   ## And verify value "Y" under column "Raymond James" for fund "ABV" is not highlighted
   ## And verify value "null" under column "Family Code" for fund "ABV" is not highlighted
   ## And verify value "null" under column "JHI Fund Code" for fund "ABV" is not highlighted
   ## And verify value "E667" under column "RPS Fund Code" for fund "ABV" is not highlighted
   ## And verify value "D667" under column "RPS Fund Code NY" for fund "ABV" is not highlighted
   ## And verify value "Y" under column "Merrill Lynch Covered" for fund "ABV" is not highlighted
