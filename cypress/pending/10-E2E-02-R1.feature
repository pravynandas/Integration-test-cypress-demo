Feature: Application level End to End test - 02 - Release R1

   Following are the list of tasks performed in the data preparation
   01 - Add a net new fund "Test Fund 369" (CFI) for release R1
   02 - In Master table, for the selected release R1, validate the new fund row
   03 - In Release page for the Release R1, verify the new fund is scheduled

   Scenario: #01 - Add a net new fund "Test Fund 369" (CFI) for release R1
   Given user select a release "2020-06-30"
   And user click "Add Fund" from left-menu panel
   And verify page 1 is active
   When user type "Test Fund 369" in field "Rebranded Retail Sub-Account Name"
   And user type "Test Fund 369" in field "Underlying Investment"
#    And user type "S" in field "Share Class"
   And user type "Large Cap Growth" in field "Manulife House Category"
   And user type "S&P 500" in field "Primary Index"
#    And user type "S&P 500" in field "Secondary Index"
   And user type "Large Growth" in field "Morningstar Category"
   And user type "Growth" in field "Risk Category"
   #And user type "" in field "Rank"
   And user type "CFI" in field "Investment ID USA"
   And user type "NRL" in field "Investment ID NY"
   #And user type "American Century Investment Management, Inc." in field "Sub-Adviser/Fund Manager"
   And in add fund page, user click Next button

   Then verify page 2 is active
#    When user type "TXYS" in field "Ticker"
#    And user type "TXYS" in field "SECIDs"
#    And user type "36F87S4X" in field "CUSIP # (USA only)"
#    And user type "2020-06-30" in field "US Sub Account Date"
   And user type "2020-06-30" in field "NY Sub Account Date"
#    And user type "2020-06-30" in field "Underlying Date"
#    And user type "M57" in field "Fund Manager Code"
   #And user type "American Century" in field "Manager Short Name"
   And user type "TestFnd369" in field "10 Character Code (USA/NY)"
   And user type "Test Fund Access369" in field "30 Character Name/Web Name (USA/NY)"
   And user type "369" in field "3 Digit Numeric Code NY"
   And user type "369" in field "3 Digit Numeric Code USA"
   #And user type "" in field "Max Date"
   #And user type "" in field "Min Date"
   #And user type "" in field "Family Code"
   And in add fund page, user click Next button
   
   Then verify page 3 is active
   And user type "F&J" in field "Competing Fund"
   And user type "NA" in field "NML Selector"
   And user type "LC" in field "FSW"
   And user type "Retail" in field "Retail/Sub-advised"
#    And user type "N" in field "Raymond James"
   And user type "N" in field "ESG Fund"
   And user type "N" in field "QDIA"
#    And user type "N" in field "Merrill Lynch Approved"
#    And user type "N" in field "Wilshire Approved"
#    And user type "Y" in field "Closed to New Business"
#    And user type "2020-06-30" in field "Closed to New Business Date"
   And in add fund page, user click Next button
   
   Then verify page 4 is active
#    When user type "0.01" in field "AMC"
#    And user type "0.02" in field "STA"
#    And user type "0.03" in field "12b1"
#    And user type "0.04" in field "Other & Other Revenue Combined"
#    And user type "0.06" in field "Sub-advisory"
   And user type "B" in field "Retail/Venture Selector (USA)"
   #And user type "B" in field "Retail/Venture Selector (NY)"
#    And user type "N" in field "Passive Options"
   And user type "N" in field "JH Owned & Managed"
   And user type "N" in field "Affiliation"
   And in add fund page, user click Next button
   
   Then verify page 5 is active
#    When user type "Fondo de prueba 369" in field "Fund Name Spanish"
#    And user type "Fondo de prueba 369" in field "Underlying Investment Spanish"
   And user type "Balanced" in field "English Asset Class"
   #And user type "Equilibrada" in field "Spanish Asset Class"
   And user type "9 Matrix, High - Long" in field "Asset Matrix"
   And user type "Natural Resources" in field "ICWeb Category"
#    And user type "JHVEN" in field "Fredom Category"
#    And user type "JHF369" in field "JHI Fund Code"
#    And user type "ET369" in field "RPS Fund Code"
#    And user type "DT369" in field "RPS Fund Code NY"
   And user type "N" in field "Merrill Lynch Covered"
   And in add fund page, user click Next button
   
   Then verify page 6 is active
   When in add fund page, user click Save button
   Then no error pop-up is present and user receive fund save confirmation dialog
   And user chose Submit button on the fund save confirmation dialog

   Scenario: #02 - In Master table, for the selected release R1, validate the new fund row
   Given user select a release "2020-06-30"
   # Then in master table, scroll to bring the row with fund id "CFI" in to visible scope
   Then in master table, search for the term "CFI" in top-right search bar
   And verify value "Test Fund 369" under column "Rebranded Retail Sub-Account Name" for fund "CFI" is highlighted in green
#    And verify value "S&P 500" under column "Secondary Index" for fund "CFI" is highlighted in green
#    And verify value "TXYS" under column "SECIDs" for fund "CFI" is highlighted in green
   And verify value "TestFnd369" under column "10 Character Code (USA/NY)" for fund "CFI" is highlighted in green
#    And verify value "N" under column "QDIA" for fund "CFI" is highlighted in green
#    And verify value "N" under column "Passive Options" for fund "CFI" is highlighted in green
   And verify value "Natural Resources" under column "ICWeb Category" for fund "CFI" is highlighted in green
   And verify value "N" under column "Merrill Lynch Covered" for fund "CFI" is highlighted in green
   And verify value "359" under column "Chad's Risk" for fund "CFI" is highlighted in green
   And verify value "131" under column "Withdrawal Sort Order" for fund "CFI" is highlighted in green
   And verify value "65" under column "Asset Class Risk Order" for fund "CFI" is highlighted in green
   
   Then in master table, search for the term "LXD" in top-right search bar
   And verify value "39" under column "Chad's Risk" for fund "LXD" is highlighted in yellow
   And verify value "374" under column "Withdrawal Sort Order" for fund "LXD" is highlighted in yellow
   And verify value "284" under column "Asset Class Risk Order" for fund "LXD" is highlighted in yellow

   Scenario: #03 - In Release page for the Release R1, verify the new fund is scheduled
   Given user go to the releases page
   When user click view button on release "2020-06-30" card
   And in release view, verify only 1 no.of rows are populated
   And in release view, user click row item with following values and verify reject dialog appears
   | Investment ID USA  |  CFI                  |
   | Attribute          |  Investment ID USA    |
   | Old Value          |  *** origin ***       |
   | New Value          |  CFI                  |
   | Type               |  New                  |
   When click on action button with name "Cancel"
   And click on action button with name "Go Back"
